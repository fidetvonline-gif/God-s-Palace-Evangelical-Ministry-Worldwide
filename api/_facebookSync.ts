import {
  buildBaselineVideoFeed,
  FACEBOOK_PAGE_ID,
  FACEBOOK_PAGE_URL,
  FACEBOOK_VIDEOS_FALLBACK_URL,
  FACEBOOK_VIDEOS_URL,
  getBundledVideoThumbnail,
} from '../src/data/facebookBaselineVideos.js';
import {
  buildFacebookVideoEmbedUrl,
  extractFacebookVideosFromHtml,
  filterGoodFacebookVideos,
  generateCleanVideoTitle,
  isSafeFacebookUrl,
  isSafeThumbnailUrl,
  normalizeFacebookText,
  rankFacebookVideos,
  type FacebookVideoItem,
  type VideoSortMode,
} from '../src/utils/facebookVideoLogic.js';
import { resolveFacebookPlayableStream } from '../src/utils/facebookStreamExtractor.js';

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

function formatDurationFromSeconds(totalSeconds: number): string {
  const sec = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

async function fetchViaPublicHtmlUrl(targetUrl: string): Promise<FacebookVideoItem[] | null> {
  try {
    const response = await fetch(targetUrl, {
      signal: AbortSignal.timeout(11_500),
      headers: PUBLIC_FETCH_HEADERS,
    });
    if (!response.ok) return null;
    const html = await response.text();
    const extracted = extractFacebookVideosFromHtml(html, FACEBOOK_PAGE_ID, Date.now());
    if (extracted.length === 0) return null;

    return extracted.map((v) => ({
      ...v,
      originalTitle: v.originalTitle || v.title,
      title: generateCleanVideoTitle(v.title, v.durationSeconds),
      titleSource: 'auto' as const,
      thumbnailUrl:
        v.thumbnailUrl && isSafeThumbnailUrl(v.thumbnailUrl)
          ? v.thumbnailUrl
          : getBundledVideoThumbnail(v.id),
    }));
  } catch {
    return null;
  }
}

async function fetchViaPublicHtml(): Promise<FacebookVideoItem[] | null> {
  const primary = await fetchViaPublicHtmlUrl(FACEBOOK_VIDEOS_URL);
  if (primary && primary.length > 0) {
    return primary;
  }
  return fetchViaPublicHtmlUrl(FACEBOOK_VIDEOS_FALLBACK_URL);
}

async function fetchViaOptionalGraphApi(token: string): Promise<FacebookVideoItem[] | null> {
  try {
    const url = new URL(`https://graph.facebook.com/v21.0/${FACEBOOK_PAGE_ID}/videos`);
    url.searchParams.set(
      'fields',
      'id,title,description,created_time,length,permalink_url,picture,views',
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
        title?: string;
        description?: string;
        created_time?: string;
        length?: number;
        permalink_url?: string;
        picture?: string;
        views?: number;
      }>;
    };

    if (!Array.isArray(json.data) || json.data.length === 0) return null;

    const nowMs = Date.now();
    const mapped: FacebookVideoItem[] = [];
    for (let idx = 0; idx < json.data.length; idx++) {
      const row = json.data[idx];
      const videoUrl = row.permalink_url
        ? row.permalink_url.startsWith('http')
          ? row.permalink_url
          : `https://www.facebook.com${row.permalink_url}`
        : `https://www.facebook.com/${FACEBOOK_PAGE_ID}/videos/${row.id}/`;

      if (!isSafeFacebookUrl(videoUrl) || !/^\d{6,30}$/.test(row.id)) continue;

      const createdAtMs = row.created_time
        ? Date.parse(row.created_time)
        : nowMs - idx * 86_400_000;
      const lengthSec = typeof row.length === 'number' ? Math.round(row.length) : 0;
      const rawTitle =
        normalizeFacebookText(row.title || row.description || '') ||
        "God's Palace Evangelical Ministry Worldwide Video";

      mapped.push({
        id: row.id,
        originalTitle: rawTitle,
        title: generateCleanVideoTitle(rawTitle, lengthSec),
        titleSource: 'auto',
        url: videoUrl,
        embedUrl: buildFacebookVideoEmbedUrl(videoUrl),
        thumbnailUrl:
          row.picture && isSafeThumbnailUrl(row.picture)
            ? row.picture
            : getBundledVideoThumbnail(row.id),
        durationText: lengthSec > 0 ? formatDurationFromSeconds(lengthSec) : 'Video',
        durationSeconds: lengthSec,
        publishedText: row.created_time
          ? new Date(createdAtMs).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : 'Recent Facebook Video',
        publishedAtMs: createdAtMs,
        relativeAgeMinutes: Math.max(0, Math.round((nowMs - createdAtMs) / 60_000)),
        viewsCount: typeof row.views === 'number' ? row.views : 0,
        reactionsCount: 0,
        feedOrder: idx,
      });
    }

    return mapped.length > 0 ? mapped : null;
  } catch {
    return null;
  }
}

async function attachPlayableStreams(videos: FacebookVideoItem[]): Promise<FacebookVideoItem[]> {
  return Promise.all(
    videos.map(async (video, index) => {
      if (index >= 9) return video;
      try {
        const resolved = await resolveFacebookPlayableStream(video.url, 3_500);
        if (!resolved.streamUrl) return video;
        return {
          ...video,
          streamUrl: resolved.streamUrl,
          sdStreamUrl: resolved.sdUrl,
          mediaWidth: resolved.width,
          mediaHeight: resolved.height,
        };
      } catch {
        return video;
      }
    }),
  );
}

export async function getServerlessFacebookFeed(sortMode: VideoSortMode) {
  const attemptIso = new Date().toISOString();

  // Primary zero-key public Facebook video page synchronization
  const publicVideos = await fetchViaPublicHtml();
  if (publicVideos && publicVideos.length > 0) {
    const screened = filterGoodFacebookVideos(publicVideos);
    const list = await attachPlayableStreams(screened.length > 0 ? screened : publicVideos);
    return {
      ok: true,
      sortMode,
      supportsStream: false,
      videos: rankFacebookVideos(list, sortMode),
      lastSyncedAt: attemptIso,
      syncSource: 'facebook-live' as const,
      facebookPageUrl: FACEBOOK_PAGE_URL,
      facebookVideosUrl: FACEBOOK_VIDEOS_URL,
      newVideoIds: [] as string[],
    };
  }

  // Optional token path only if manually configured
  const token = (process.env.FACEBOOK_PAGE_ACCESS_TOKEN || '').trim();
  if (token) {
    const graphVideos = await fetchViaOptionalGraphApi(token);
    if (graphVideos && graphVideos.length > 0) {
      const screened = filterGoodFacebookVideos(graphVideos);
      const list = await attachPlayableStreams(screened.length > 0 ? screened : graphVideos);
      return {
        ok: true,
        sortMode,
        supportsStream: false,
        videos: rankFacebookVideos(list, sortMode),
        lastSyncedAt: attemptIso,
        syncSource: 'facebook-graph' as const,
        facebookPageUrl: FACEBOOK_PAGE_URL,
        facebookVideosUrl: FACEBOOK_VIDEOS_URL,
        newVideoIds: [] as string[],
      };
    }
  }

  const baseline = buildBaselineVideoFeed(sortMode);
  const enrichedBaseline = await attachPlayableStreams(baseline.videos);
  return {
    ok: true,
    sortMode,
    supportsStream: false,
    ...baseline,
    videos: rankFacebookVideos(enrichedBaseline, sortMode),
  };
}
