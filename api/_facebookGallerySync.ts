import {
  buildBaselineGalleryFeed,
  FACEBOOK_PHOTOS_FALLBACK_URL,
  FACEBOOK_PHOTOS_URL,
} from '../src/data/facebookBaselineGallery.js';
import { FACEBOOK_PAGE_ID, FACEBOOK_PAGE_URL } from '../src/data/facebookBaselineVideos.js';
import {
  classifyGalleryCategory,
  cleanFacebookPhotoCaption,
  deduplicateAndSortGalleryPhotos,
  extractFacebookPhotosFromHtml,
  isSafeGalleryImageUrl,
  type FacebookPhotoItem,
  type GallerySortMode,
} from '../src/utils/facebookGalleryLogic.js';
import { isSafeFacebookUrl } from '../src/utils/facebookVideoLogic.js';

const PUBLIC_FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept:
    'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
  'Sec-Fetch-Dest': 'document',
  'Sec-Fetch-Mode': 'navigate',
  'Sec-Fetch-Site': 'none',
  'Sec-Fetch-User': '?1',
  'Upgrade-Insecure-Requests': '1',
};

async function fetchPhotosFromUrl(targetUrl: string): Promise<FacebookPhotoItem[]> {
  try {
    const response = await fetch(targetUrl, {
      signal: AbortSignal.timeout(10_500),
      headers: PUBLIC_FETCH_HEADERS,
    });
    if (!response.ok) return [];
    const html = await response.text();
    return extractFacebookPhotosFromHtml(html, FACEBOOK_PAGE_ID, Date.now());
  } catch {
    return [];
  }
}

async function fetchViaPublicHtml(): Promise<FacebookPhotoItem[] | null> {
  const [fromTimeline, fromPhotos] = await Promise.all([
    fetchPhotosFromUrl(FACEBOOK_PAGE_URL),
    fetchPhotosFromUrl(FACEBOOK_PHOTOS_URL),
  ]);

  let combined = [...fromTimeline, ...fromPhotos];
  if (combined.length === 0) {
    combined = await fetchPhotosFromUrl(FACEBOOK_PHOTOS_FALLBACK_URL);
  }
  return combined.length > 0 ? combined : null;
}

async function fetchViaOptionalGraphApi(token: string): Promise<FacebookPhotoItem[] | null> {
  try {
    const url = new URL(`https://graph.facebook.com/v21.0/${FACEBOOK_PAGE_ID}/posts`);
    url.searchParams.set(
      'fields',
      'id,message,created_time,permalink_url,full_picture,attachments{media,title,description,subattachments}',
    );
    url.searchParams.set('limit', '20');

    const response = await fetch(url.toString(), {
      signal: AbortSignal.timeout(7_500),
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) return null;

    const json = (await response.json()) as {
      data?: Array<{
        id: string;
        message?: string;
        created_time?: string;
        permalink_url?: string;
        full_picture?: string;
        attachments?: {
          data?: Array<{
            description?: string;
            media?: { image?: { src?: string } };
            subattachments?: {
              data?: Array<{
                description?: string;
                media?: { image?: { src?: string } };
                target?: { id?: string; url?: string };
              }>;
            };
          }>;
        };
      }>;
    };

    if (!Array.isArray(json.data) || json.data.length === 0) return null;

    const nowMs = Date.now();
    const out: FacebookPhotoItem[] = [];
    let order = 0;

    for (const post of json.data) {
      const createdAtMs = post.created_time
        ? Date.parse(post.created_time)
        : nowMs - (order + 1) * 86_400_000;
      const ageMinutes = Math.max(0, Math.round((nowMs - createdAtMs) / 60_000));
      const postUrl =
        post.permalink_url && isSafeFacebookUrl(post.permalink_url)
          ? post.permalink_url
          : `https://www.facebook.com/${post.id.replace('_', '/posts/')}`;
      const baseMsg = post.message || post.attachments?.data?.[0]?.description || '';

      const subs = post.attachments?.data?.[0]?.subattachments?.data;
      if (Array.isArray(subs) && subs.length > 0) {
        for (const sub of subs) {
          const img = sub.media?.image?.src || '';
          if (!img || !isSafeGalleryImageUrl(img)) continue;
          const caption = cleanFacebookPhotoCaption(sub.description || baseMsg);
          out.push({
            id: sub.target?.id || `${post.id.replace(/[^a-zA-Z0-9_-]/g, '')}_${order}`,
            caption,
            rawCaption: sub.description || baseMsg || undefined,
            category: classifyGalleryCategory(caption),
            postUrl: sub.target?.url && isSafeFacebookUrl(sub.target.url) ? sub.target.url : postUrl,
            imageUrl: img,
            publishedText: post.created_time
              ? new Date(createdAtMs).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })
              : 'Recent Facebook Photo',
            publishedAtMs: createdAtMs,
            relativeAgeMinutes: ageMinutes,
            reactionsCount: 0,
            feedOrder: order++,
          });
        }
        continue;
      }

      const singleImg = post.attachments?.data?.[0]?.media?.image?.src || post.full_picture || '';
      if (!singleImg || !isSafeGalleryImageUrl(singleImg)) continue;
      const caption = cleanFacebookPhotoCaption(baseMsg);
      out.push({
        id: post.id.replace(/[^a-zA-Z0-9_-]/g, ''),
        caption,
        rawCaption: baseMsg || undefined,
        category: classifyGalleryCategory(caption),
        postUrl,
        imageUrl: singleImg,
        publishedText: post.created_time
          ? new Date(createdAtMs).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : 'Recent Facebook Photo',
        publishedAtMs: createdAtMs,
        relativeAgeMinutes: ageMinutes,
        reactionsCount: 0,
        feedOrder: order++,
      });
    }

    return out.length > 0 ? out : null;
  } catch {
    return null;
  }
}

export async function getServerlessFacebookGalleryFeed(sortMode: GallerySortMode) {
  const attemptIso = new Date().toISOString();
  const baseline = buildBaselineGalleryFeed(sortMode);

  const token = (process.env.FACEBOOK_PAGE_ACCESS_TOKEN || '').trim();
  if (token) {
    const graphPhotos = await fetchViaOptionalGraphApi(token);
    if (graphPhotos && graphPhotos.length > 0) {
      return {
        ok: true,
        sortMode,
        supportsStream: false,
        photos: deduplicateAndSortGalleryPhotos([...graphPhotos, ...baseline.photos], sortMode),
        lastSyncedAt: attemptIso,
        syncSource: 'facebook-graph' as const,
        facebookPageUrl: FACEBOOK_PAGE_URL,
        facebookPhotosUrl: FACEBOOK_PHOTOS_URL,
        newPhotoIds: [] as string[],
      };
    }
  }

  const publicPhotos = await fetchViaPublicHtml();
  if (publicPhotos && publicPhotos.length > 0) {
    return {
      ok: true,
      sortMode,
      supportsStream: false,
      photos: deduplicateAndSortGalleryPhotos([...publicPhotos, ...baseline.photos], sortMode),
      lastSyncedAt: attemptIso,
      syncSource: 'facebook-live' as const,
      facebookPageUrl: FACEBOOK_PAGE_URL,
      facebookPhotosUrl: FACEBOOK_PHOTOS_URL,
      newPhotoIds: [] as string[],
    };
  }

  return {
    ok: true,
    sortMode,
    supportsStream: false,
    ...baseline,
  };
}
