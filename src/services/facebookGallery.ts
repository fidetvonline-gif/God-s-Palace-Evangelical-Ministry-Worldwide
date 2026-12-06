import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import {
  classifyGalleryCategory,
  cleanFacebookPhotoCaption,
  deduplicateAndSortGalleryPhotos,
  extractFacebookPhotosFromHtml,
  isSafeGalleryImageUrl,
  parseFacebookPhotoCard,
  type FacebookPhotoItem,
  type GallerySortMode,
  type RawFacebookPhotoCard,
} from '../utils/facebookGalleryLogic.ts';
import { isSafeFacebookUrl } from '../utils/facebookVideoLogic.ts';
import {
  FACEBOOK_PHOTOS_FALLBACK_URL,
  FACEBOOK_PHOTOS_URL,
  getBundledGalleryFallback,
  getVerifiedBaselineGalleryPhotos,
} from '../data/facebookBaselineGallery.ts';
import { FACEBOOK_PAGE_ID, FACEBOOK_PAGE_URL } from '../data/facebookBaselineVideos.ts';
import { enrichMissingPhotoCaptions } from './galleryCaptioner.ts';

export { FACEBOOK_PAGE_ID, FACEBOOK_PAGE_URL, FACEBOOK_PHOTOS_URL };

const execFileAsync = promisify(execFile);

const DATA_DIR = path.resolve(process.cwd(), 'data');
const CACHE_FILE = path.join(DATA_DIR, 'facebook-gallery-cache.json');
const THUMBS_DIR = path.join(DATA_DIR, 'gallery-thumbs');
const SYNC_SESSION = 'gpemww_gal_sync';
const CACHE_STALE_MS = 60_000;
const LISTENER_INTERVAL_MS = 60_000;

export interface GalleryFeedSnapshot {
  photos: FacebookPhotoItem[];
  lastSyncedAt: string;
  lastAttemptAt: string;
  syncSource: 'facebook-live' | 'facebook-graph' | 'cached';
  facebookPageUrl: string;
  facebookPhotosUrl: string;
  newPhotoIds?: string[];
  listenerIntervalSeconds?: number;
}

export type GalleryFeedListener = (snapshot: GalleryFeedSnapshot) => void;
const galleryListeners = new Set<GalleryFeedListener>();

export function subscribeToFacebookGalleryUpdates(listener: GalleryFeedListener): () => void {
  galleryListeners.add(listener);
  return () => {
    galleryListeners.delete(listener);
  };
}

function notifyGalleryListeners(snapshot: GalleryFeedSnapshot): void {
  for (const listener of galleryListeners) {
    try {
      listener(snapshot);
    } catch {
      // Ignore individual subscriber delivery errors
    }
  }
}

let inFlightSync: Promise<GalleryFeedSnapshot> | null = null;
let memorySnapshot: GalleryFeedSnapshot | null = null;

export function getSafeGalleryThumbFilePath(photoId: string): string | null {
  if (!/^[a-zA-Z0-9_-]{6,64}$/.test(photoId)) return null;
  const resolved = path.resolve(THUMBS_DIR, `${photoId}.jpg`);
  if (!resolved.startsWith(THUMBS_DIR + path.sep)) return null;
  return resolved;
}

async function cacheGalleryPhotoLocally(
  photoId: string,
  remoteUrl: string,
): Promise<string | null> {
  const targetPath = getSafeGalleryThumbFilePath(photoId);
  if (!targetPath) return null;

  try {
    const stat = await fs.stat(targetPath);
    if (stat.size >= 512) {
      return `/api/gallery-thumbs/${photoId}`;
    }
  } catch {
    // Not cached yet
  }

  if (!isSafeGalleryImageUrl(remoteUrl) || remoteUrl.startsWith('/')) {
    return remoteUrl.startsWith('/') ? remoteUrl : null;
  }

  try {
    await fs.mkdir(THUMBS_DIR, { recursive: true });
    const response = await fetch(remoteUrl, {
      signal: AbortSignal.timeout(9_000),
      headers: {
        Accept: 'image/*',
      },
    });
    if (!response.ok) return null;
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.startsWith('image/')) return null;

    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.length < 512 || buffer.length > 8_000_000) return null;

    await fs.writeFile(targetPath, buffer);
    return `/api/gallery-thumbs/${photoId}`;
  } catch {
    return null;
  }
}

async function readDiskCache(): Promise<GalleryFeedSnapshot | null> {
  try {
    const raw = await fs.readFile(CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as GalleryFeedSnapshot;
    if (parsed && Array.isArray(parsed.photos) && parsed.photos.length > 0) {
      return parsed;
    }
  } catch {
    // No cache yet
  }
  return null;
}

async function writeDiskCache(snapshot: GalleryFeedSnapshot): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(CACHE_FILE, JSON.stringify(snapshot, null, 2), 'utf8');
}

async function syncViaGraphApi(token: string): Promise<FacebookPhotoItem[] | null> {
  try {
    const postsUrl = new URL(`https://graph.facebook.com/v21.0/${FACEBOOK_PAGE_ID}/posts`);
    postsUrl.searchParams.set(
      'fields',
      'id,message,created_time,permalink_url,full_picture,attachments{media,title,description,subattachments}',
    );
    postsUrl.searchParams.set('limit', '20');

    const response = await fetch(postsUrl.toString(), {
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `Bearer ${token}`,
      },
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
            title?: string;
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
    const collected: FacebookPhotoItem[] = [];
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
      const baseMessage = post.message || post.attachments?.data?.[0]?.description || '';

      const subItems = post.attachments?.data?.[0]?.subattachments?.data;
      if (Array.isArray(subItems) && subItems.length > 0) {
        for (const sub of subItems) {
          const imgSrc = sub.media?.image?.src || '';
          const photoId = sub.target?.id || `${post.id.replace(/[^a-zA-Z0-9_-]/g, '')}_${order}`;
          if (!imgSrc || !isSafeGalleryImageUrl(imgSrc)) continue;
          const localThumb = await cacheGalleryPhotoLocally(photoId, imgSrc);
          const caption = cleanFacebookPhotoCaption(sub.description || baseMessage);
          collected.push({
            id: photoId,
            caption,
            rawCaption: sub.description || baseMessage || undefined,
            category: classifyGalleryCategory(caption),
            postUrl:
              sub.target?.url && isSafeFacebookUrl(sub.target.url) ? sub.target.url : postUrl,
            imageUrl: localThumb || imgSrc,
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

      const singleImg =
        post.attachments?.data?.[0]?.media?.image?.src || post.full_picture || '';
      if (!singleImg || !isSafeGalleryImageUrl(singleImg)) continue;

      const cleanId = post.id.replace(/[^a-zA-Z0-9_-]/g, '');
      const localThumb = await cacheGalleryPhotoLocally(cleanId, singleImg);
      const caption = cleanFacebookPhotoCaption(baseMessage);

      collected.push({
        id: cleanId,
        caption,
        rawCaption: baseMessage || undefined,
        category: classifyGalleryCategory(caption),
        postUrl,
        imageUrl: localThumb || singleImg,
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

    return collected.length > 0 ? collected : null;
  } catch {
    return null;
  }
}

async function fetchPublicPhotoHtml(targetUrl: string): Promise<FacebookPhotoItem[]> {
  try {
    const response = await fetch(targetUrl, {
      signal: AbortSignal.timeout(11_000),
      headers: {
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
      },
    });
    if (!response.ok) return [];
    const html = await response.text();
    return extractFacebookPhotosFromHtml(html, FACEBOOK_PAGE_ID, Date.now());
  } catch {
    return [];
  }
}

async function syncViaPublicHttpFetch(): Promise<FacebookPhotoItem[] | null> {
  const [fromTimeline, fromPhotos] = await Promise.all([
    fetchPublicPhotoHtml(FACEBOOK_PAGE_URL),
    fetchPublicPhotoHtml(FACEBOOK_PHOTOS_URL),
  ]);

  let combined = [...fromTimeline, ...fromPhotos];
  if (combined.length === 0) {
    combined = await fetchPublicPhotoHtml(FACEBOOK_PHOTOS_FALLBACK_URL);
  }
  if (combined.length === 0) return null;

  const deduped = deduplicateAndSortGalleryPhotos(combined, 'latest');
  await Promise.all(
    deduped.slice(0, 24).map(async (photo) => {
      const localUrl = await cacheGalleryPhotoLocally(photo.id, photo.imageUrl);
      if (localUrl) {
        photo.fallbackImageUrl = photo.imageUrl;
        photo.imageUrl = localUrl;
      }
    }),
  );

  return deduped;
}

function parsePlaywrightCliPhotoResult(stdout: string): RawFacebookPhotoCard[] {
  const marker = '### Result';
  const markerIndex = stdout.indexOf(marker);
  if (markerIndex === -1) return [];
  const after = stdout.slice(markerIndex + marker.length).trim();
  const firstLine = after
    .split(/\r?\n/)
    .find((line) => line.trim().startsWith('"') || line.trim().startsWith('['));
  if (!firstLine) return [];

  try {
    const firstParse = JSON.parse(firstLine.trim());
    const data = typeof firstParse === 'string' ? JSON.parse(firstParse) : firstParse;
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function syncViaPlaywrightCli(): Promise<FacebookPhotoItem[] | null> {
  const extractScript = `async (page) => {
    await page.waitForTimeout(3000);
    const closeBtn = page.locator('[aria-label="Close"]').first();
    if (await closeBtn.isVisible().catch(() => false)) {
      await closeBtn.click().catch(() => {});
      await page.waitForTimeout(600);
    }
    await page.evaluate(() => window.scrollBy(0, 1800));
    await page.waitForTimeout(1400);
    const cards = await page.evaluate(() => {
      const anchors = Array.from(document.querySelectorAll('a[href]')).filter(
        (a) => /\\/photo\\/|\\?fbid=|\\/photos\\//.test(a.href) && a.querySelector('img')
      );
      const seen = new Set();
      const out = [];
      for (const a of anchors) {
        const cleanHref = a.href.split('&__cft__')[0];
        if (seen.has(cleanHref)) continue;
        const img = a.querySelector('img');
        if (!img || !img.src || img.width < 120) continue;
        let box = a;
        for (let i = 0; i < 7 && box.parentElement; i++) {
          if (box.getAttribute('role') === 'article' || (box.innerText || '').trim().length > 40) {
            break;
          }
          box = box.parentElement;
        }
        const postLink = box.querySelector('a[href*="/posts/"], a[href*="story_fbid"]');
        seen.add(cleanHref);
        out.push({
          url: cleanHref,
          postUrl: postLink ? postLink.href.split('?')[0] : cleanHref,
          text: (box.innerText || '').trim(),
          alt: img.alt || '',
          img: img.src,
        });
      }
      return out.slice(0, 20);
    });
    return JSON.stringify(cards);
  }`;

  try {
    await execFileAsync('playwright-cli', [`-s=${SYNC_SESSION}`, 'open', FACEBOOK_PAGE_URL], {
      timeout: 25_000,
    });
    const { stdout } = await execFileAsync(
      'playwright-cli',
      [`-s=${SYNC_SESSION}`, 'run-code', extractScript],
      { timeout: 25_000, maxBuffer: 2 * 1024 * 1024 },
    );

    const rawCards = parsePlaywrightCliPhotoResult(stdout);
    if (rawCards.length === 0) return null;

    const nowMs = Date.now();
    const parsedItems: FacebookPhotoItem[] = [];
    for (let i = 0; i < rawCards.length; i++) {
      const parsed = parseFacebookPhotoCard(rawCards[i], i, nowMs);
      if (parsed) parsedItems.push(parsed);
    }

    const deduped = deduplicateAndSortGalleryPhotos(parsedItems, 'latest');
    if (deduped.length === 0) return null;

    await Promise.all(
      deduped.map(async (photo) => {
        const localUrl = await cacheGalleryPhotoLocally(photo.id, photo.imageUrl);
        if (localUrl) {
          photo.fallbackImageUrl = getBundledGalleryFallback(photo.id);
          photo.imageUrl = localUrl;
        }
      }),
    );

    return deduped;
  } catch {
    return null;
  } finally {
    await execFileAsync('playwright-cli', [`-s=${SYNC_SESSION}`, 'close'], {
      timeout: 10_000,
    }).catch(() => {});
  }
}

async function finalizeSnapshot(
  rawPhotos: FacebookPhotoItem[],
  syncSource: 'facebook-live' | 'facebook-graph',
  attemptIso: string,
): Promise<GalleryFeedSnapshot> {
  const captionedPhotos = await enrichMissingPhotoCaptions(
    rawPhotos,
    getSafeGalleryThumbFilePath,
  );
  // Always retain verified baseline church photography beneath synced Facebook event/member posts
  const merged = deduplicateAndSortGalleryPhotos(
    [...captionedPhotos, ...getVerifiedBaselineGalleryPhotos()],
    'latest',
  );

  const previous = memorySnapshot ?? (await readDiskCache());
  const prevIds = new Set((previous?.photos || []).map((p) => p.id));
  const newPhotoIds =
    previous && previous.photos.length > 0
      ? merged.filter((p) => !prevIds.has(p.id)).map((p) => p.id)
      : [];

  const snapshot: GalleryFeedSnapshot = {
    photos: merged,
    lastSyncedAt: attemptIso,
    lastAttemptAt: attemptIso,
    syncSource,
    facebookPageUrl: FACEBOOK_PAGE_URL,
    facebookPhotosUrl: FACEBOOK_PHOTOS_URL,
    newPhotoIds,
    listenerIntervalSeconds: Math.round(LISTENER_INTERVAL_MS / 1000),
  };

  const hasChanged =
    newPhotoIds.length > 0 ||
    !previous ||
    previous.photos.length !== merged.length ||
    previous.photos[0]?.id !== merged[0]?.id;

  memorySnapshot = snapshot;
  await writeDiskCache(snapshot);

  if (hasChanged) {
    notifyGalleryListeners(snapshot);
  }

  return snapshot;
}

export async function syncFacebookGalleryNow(): Promise<GalleryFeedSnapshot> {
  if (inFlightSync) {
    return inFlightSync;
  }

  inFlightSync = (async () => {
    const attemptIso = new Date().toISOString();
    const graphToken = (process.env.FACEBOOK_PAGE_ACCESS_TOKEN || '').trim();

    if (graphToken) {
      const graphPhotos = await syncViaGraphApi(graphToken);
      if (graphPhotos && graphPhotos.length > 0) {
        return finalizeSnapshot(graphPhotos, 'facebook-graph', attemptIso);
      }
    }

    const httpPhotos = await syncViaPublicHttpFetch();
    if (httpPhotos && httpPhotos.length > 0) {
      return finalizeSnapshot(httpPhotos, 'facebook-live', attemptIso);
    }

    const livePhotos = await syncViaPlaywrightCli();
    if (livePhotos && livePhotos.length > 0) {
      return finalizeSnapshot(livePhotos, 'facebook-live', attemptIso);
    }

    const existing = memorySnapshot ?? (await readDiskCache());
    if (existing) {
      const updated: GalleryFeedSnapshot = {
        ...existing,
        lastAttemptAt: attemptIso,
        syncSource: 'cached',
        listenerIntervalSeconds: Math.round(LISTENER_INTERVAL_MS / 1000),
      };
      memorySnapshot = updated;
      return updated;
    }

    const fallback: GalleryFeedSnapshot = {
      photos: deduplicateAndSortGalleryPhotos(getVerifiedBaselineGalleryPhotos(), 'latest'),
      lastSyncedAt: attemptIso,
      lastAttemptAt: attemptIso,
      syncSource: 'cached',
      facebookPageUrl: FACEBOOK_PAGE_URL,
      facebookPhotosUrl: FACEBOOK_PHOTOS_URL,
      listenerIntervalSeconds: Math.round(LISTENER_INTERVAL_MS / 1000),
    };
    memorySnapshot = fallback;
    return fallback;
  })();

  try {
    return await inFlightSync;
  } finally {
    inFlightSync = null;
  }
}

export async function getRankedFacebookGallery(sortMode: GallerySortMode = 'latest'): Promise<{
  photos: FacebookPhotoItem[];
  lastSyncedAt: string;
  syncSource: 'facebook-live' | 'facebook-graph' | 'cached';
  isSyncing: boolean;
  facebookPageUrl: string;
  facebookPhotosUrl: string;
  listenerIntervalSeconds: number;
}> {
  if (!memorySnapshot) {
    const fromDisk = await readDiskCache();
    if (fromDisk) {
      memorySnapshot = fromDisk;
    } else {
      memorySnapshot = {
        photos: deduplicateAndSortGalleryPhotos(getVerifiedBaselineGalleryPhotos(), 'latest'),
        lastSyncedAt: new Date().toISOString(),
        lastAttemptAt: new Date().toISOString(),
        syncSource: 'cached',
        facebookPageUrl: FACEBOOK_PAGE_URL,
        facebookPhotosUrl: FACEBOOK_PHOTOS_URL,
        listenerIntervalSeconds: Math.round(LISTENER_INTERVAL_MS / 1000),
      };
    }
  }

  const lastAttemptMs = Date.parse(memorySnapshot.lastAttemptAt) || 0;
  if (Date.now() - lastAttemptMs > CACHE_STALE_MS && !inFlightSync) {
    void syncFacebookGalleryNow().catch(() => {});
  }

  return {
    photos: deduplicateAndSortGalleryPhotos(memorySnapshot.photos, sortMode),
    lastSyncedAt: memorySnapshot.lastSyncedAt,
    syncSource: memorySnapshot.syncSource,
    isSyncing: Boolean(inFlightSync),
    facebookPageUrl: memorySnapshot.facebookPageUrl,
    facebookPhotosUrl: memorySnapshot.facebookPhotosUrl,
    listenerIntervalSeconds: memorySnapshot.listenerIntervalSeconds ?? 60,
  };
}

export function startAutomaticFacebookGallerySync(): void {
  setTimeout(() => {
    void syncFacebookGalleryNow().catch(() => {});
  }, 2_500).unref();

  setInterval(() => {
    void syncFacebookGalleryNow().catch(() => {});
  }, LISTENER_INTERVAL_MS).unref();
}
