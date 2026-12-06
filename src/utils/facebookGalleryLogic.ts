import {
  isSafeFacebookUrl,
  isSafeThumbnailUrl,
  normalizeFacebookText,
  parseMetricCount,
  parseRelativeAgeMinutes,
} from './facebookVideoLogic.ts';

export type GalleryCategory =
  | 'Services & Worship'
  | 'Events & Programmes'
  | 'Congregation & Members';

export type GalleryFilterCategory = 'All' | GalleryCategory;
export type GallerySortMode = 'latest' | 'popular';

export interface FacebookPhotoItem {
  id: string;
  caption: string;
  rawCaption?: string;
  category: GalleryCategory;
  postUrl: string;
  imageUrl: string;
  fallbackImageUrl?: string;
  publishedText: string;
  publishedAtMs: number;
  relativeAgeMinutes: number;
  reactionsCount: number;
  feedOrder: number;
}

export interface RawFacebookPhotoCard {
  url: string;
  postUrl?: string;
  text: string;
  alt?: string;
  img?: string | null;
}

export function isSafeGalleryImageUrl(rawUrl: string): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('/src/assets/images/') && !trimmed.includes('..')) {
    return true;
  }
  if (trimmed.startsWith('/api/gallery-thumbs/') && !trimmed.includes('..')) {
    return true;
  }
  if (trimmed.startsWith('/api/video-thumbs/') && !trimmed.includes('..')) {
    return true;
  }
  return isSafeThumbnailUrl(trimmed);
}

export function extractFacebookPhotoId(rawUrl: string): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const fbidMatch = rawUrl.match(/[?&]fbid=(\d{6,30})/);
  if (fbidMatch) return fbidMatch[1];

  const photosMatch = rawUrl.match(/\/photos\/(?:[^/?#]+\/)?(\d{6,30})/);
  if (photosMatch) return photosMatch[1];

  const pcbMatch = rawUrl.match(/pcb\.\d+\/(\d{6,30})/);
  if (pcbMatch) return pcbMatch[1];

  const storyMatch = rawUrl.match(/[?&]story_fbid=(\d{6,30}|pfbid[A-Za-z0-9]{10,60})/);
  if (storyMatch) return storyMatch[1];

  const postMatch = rawUrl.match(/\/posts\/(?:[^/?#]+\/)?(\d{6,30}|pfbid[A-Za-z0-9]{10,60})/);
  if (postMatch) return postMatch[1];

  return null;
}

export function cleanFacebookPhotoCaption(rawText: string, altText = ''): string {
  let candidate = normalizeFacebookText(rawText);

  if (!candidate && altText) {
    const cleanedAlt = normalizeFacebookText(altText);
    if (!/^may be an image of/i.test(cleanedAlt) && !/^no photo description available/i.test(cleanedAlt)) {
      candidate = cleanedAlt;
    }
  }

  if (!candidate) {
    return "Fellowship and ministry highlight from God's Palace Evangelical Ministry Worldwide (GPEMWW).";
  }

  // Remove noisy boilerplate Facebook header strings if they lead the post
  candidate = candidate
    .replace(/^god'?s palace evangelical ministry worldwide\s*[·|:\-–—]*\s*/i, '')
    .replace(/\b(?:see more|see less|view all \d+ comments?|most relevant)\b/gi, '')
    .replace(/^(?:updated (?:their|its) (?:cover photo|profile picture)|added a new photo)\s*[·:\-–—]*\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!candidate || candidate.length < 4) {
    return "Ministry moment captured at God's Palace Evangelical Ministry Worldwide (GPEMWW).";
  }

  // Capitalize opening character cleanly without overriding intentional mixed/sentence case
  return candidate.charAt(0).toUpperCase() + candidate.slice(1);
}

export function classifyGalleryCategory(caption: string): GalleryCategory {
  const lower = caption.toLowerCase();

  if (
    /\b(conference|crusade|convention|program|programme|anniversary|wedding|ceremony|dedication|revival|seminar|workshop|outreach|christmas|easter|harvest|vigil|celebration|thanksgiving|special\s+service)\b/.test(
      lower,
    )
  ) {
    return 'Events & Programmes';
  }

  if (
    /\b(member|members|congregation|family|first family|brethren|fellowship|brothers?|sisters?|youth|women|men|children|teens|ushers?|choir|workers|ministers|ordination|birthday|welcome|visitors?|courtyard)\b/.test(
      lower,
    )
  ) {
    return 'Congregation & Members';
  }

  return 'Services & Worship';
}

export function parseFacebookPhotoCard(
  raw: RawFacebookPhotoCard,
  feedOrder: number,
  nowMs: number,
): FacebookPhotoItem | null {
  const primaryUrl = raw.postUrl && isSafeFacebookUrl(raw.postUrl) ? raw.postUrl : raw.url;
  if (!isSafeFacebookUrl(primaryUrl)) return null;

  const id = extractFacebookPhotoId(raw.url) || extractFacebookPhotoId(primaryUrl);
  if (!id) return null;

  const img = raw.img?.trim() || '';
  if (!img || !isSafeGalleryImageUrl(img)) return null;
  // Filter Facebook static emojis/UI sprites if accidentally picked up
  if (/emoji\.php|rsrc\.php|static\.xx\.fbcdn\.net\/images\/emoji/i.test(img)) {
    return null;
  }

  const lines = (raw.text || '')
    .split(/\r?\n/)
    .map((line) => normalizeFacebookText(line))
    .filter((line) => line.length > 0 && line !== '·');

  let publishedText = '';
  let reactionsCount = 0;
  const captionLines: string[] = [];

  for (const line of lines) {
    if (
      /^(just now|\d+\s*(mins?|minutes?|hrs?|hours?|days?|weeks?|months?|years?)\s+ago|an?\s+(hour|day|week|month|year)\s+ago)$/i.test(
        line,
      )
    ) {
      if (!publishedText) publishedText = line;
      continue;
    }
    if (/^\d[\d.,]*[KMB]?\s*(likes?|reactions?|comments?|shares?)?$/i.test(line)) {
      const count = parseMetricCount(line);
      if (count > reactionsCount) reactionsCount = count;
      continue;
    }
    if (/^(like|comment|share|send|photo|all reactions:)$/i.test(line)) {
      continue;
    }
    captionLines.push(line);
  }

  const rawCaption = captionLines.join(' ').trim();
  const caption = cleanFacebookPhotoCaption(rawCaption, raw.alt || '');
  const relativeAgeMinutes = parseRelativeAgeMinutes(publishedText);
  const publishedAtMs =
    relativeAgeMinutes < 999_999
      ? nowMs - relativeAgeMinutes * 60_000
      : nowMs - (feedOrder + 1) * 86_400_000;

  return {
    id,
    caption,
    rawCaption: rawCaption || undefined,
    category: classifyGalleryCategory(caption),
    postUrl: primaryUrl,
    imageUrl: img,
    publishedText: publishedText || 'Church Photo',
    publishedAtMs,
    relativeAgeMinutes,
    reactionsCount,
    feedOrder,
  };
}

function unescapeJsonStringField(value: string): string {
  try {
    return JSON.parse(`"${value.replace(/"/g, '\\"')}"`) as string;
  } catch {
    return value
      .replace(/\\u0025/g, '%')
      .replace(/\\\//g, '/')
      .replace(/\\n/g, ' ')
      .replace(/\\"/g, '"');
  }
}

export function extractFacebookPhotosFromHtml(
  html: string,
  pageId: string,
  nowMs: number,
): FacebookPhotoItem[] {
  if (!html || typeof html !== 'string') return [];
  const items: FacebookPhotoItem[] = [];

  // Pattern 1: Structured photo nodes inside Facebook Relay/Graph JSON scripts
  // Prefer full-resolution viewer_image / photo_image over small 206x206 square grid thumbnails
  const photoRegex =
    /"__typename":"Photo"[\s\S]{0,2400}?"id":"(\d{6,30})"[\s\S]{0,2400}?"(?:viewer_image|photo_image|image)":\{"uri":"(https:[^"]+)"/g;

  let match: RegExpExecArray | null;
  let order = 0;
  while ((match = photoRegex.exec(html)) !== null && items.length < 36) {
    const id = match[1];
    const windowStart = Math.max(0, match.index - 2200);
    const windowEnd = Math.min(html.length, match.index + 3400);
    const context = html.slice(windowStart, windowEnd);

    // Check explicitly for higher-res viewer_image / photo_image in the local node context
    const viewerMatch = context.match(/"viewer_image":\{"uri":"(https:[^"]+)"/);
    const photoImgMatch = context.match(/"photo_image":\{"uri":"(https:[^"]+)"/);
    const bestRawUri = viewerMatch?.[1] || photoImgMatch?.[1] || match[2];
    const rawImageUrl = unescapeJsonStringField(bestRawUri).replace(/\\\//g, '/');
    if (!isSafeGalleryImageUrl(rawImageUrl)) continue;
    if (/emoji\.php|rsrc\.php|p50x50|s50x50|p32x32/i.test(rawImageUrl)) continue;

    const messageMatch = context.match(/"message":\{"text":"((?:\\.|[^"\\]){4,1200})"/);
    const altMatch = context.match(/"accessibility_caption":"((?:\\.|[^"\\]){4,600})"/);
    const publishMatch = context.match(/"publish_time":(\d{9,12})/);
    const reactionMatch = context.match(/"reaction_count":\{"count":(\d+)\}/);
    const urlMatch = context.match(/"permalink_url":"(https:[^"]+)"/);

    const rawMessage = messageMatch ? unescapeJsonStringField(messageMatch[1]) : '';
    const rawAlt = altMatch ? unescapeJsonStringField(altMatch[1]) : '';
    const caption = cleanFacebookPhotoCaption(rawMessage, rawAlt);

    const publishSeconds = publishMatch ? Number.parseInt(publishMatch[1], 10) : 0;
    const hasPublish = Number.isFinite(publishSeconds) && publishSeconds > 1_500_000_000;
    const publishedAtMs = hasPublish ? publishSeconds * 1000 : nowMs - (order + 1) * 86_400_000;
    const relativeAgeMinutes = hasPublish
      ? Math.max(0, Math.round((nowMs - publishedAtMs) / 60_000))
      : 10_080 + (order + 1) * 1440;

    const candidateUrl = urlMatch
      ? unescapeJsonStringField(urlMatch[1]).replace(/\\\//g, '/')
      : `https://www.facebook.com/photo/?fbid=${id}&set=a.${pageId}`;

    const postUrl = isSafeFacebookUrl(candidateUrl)
      ? candidateUrl
      : `https://www.facebook.com/photo/?fbid=${id}`;

    items.push({
      id,
      caption,
      rawCaption: rawMessage || undefined,
      category: classifyGalleryCategory(caption),
      postUrl,
      imageUrl: rawImageUrl,
      publishedText: hasPublish
        ? new Date(publishedAtMs).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })
        : 'Church Photo',
      publishedAtMs,
      relativeAgeMinutes,
      reactionsCount: reactionMatch ? Number.parseInt(reactionMatch[1], 10) || 0 : 0,
      feedOrder: order++,
    });
  }

  return deduplicateAndSortGalleryPhotos(items, 'latest');
}

export function deduplicateAndSortGalleryPhotos(
  items: FacebookPhotoItem[],
  sortMode: GallerySortMode = 'latest',
): FacebookPhotoItem[] {
  const byId = new Map<string, FacebookPhotoItem>();

  for (const item of items) {
    if (!item || !item.id || !isSafeGalleryImageUrl(item.imageUrl)) continue;
    const existing = byId.get(item.id);
    if (!existing) {
      byId.set(item.id, item);
      continue;
    }

    const existingScore =
      (existing.rawCaption ? 3 : 0) +
      (existing.caption.length > 30 ? 2 : 0) +
      (existing.reactionsCount > 0 ? 1 : 0);
    const nextScore =
      (item.rawCaption ? 3 : 0) +
      (item.caption.length > 30 ? 2 : 0) +
      (item.reactionsCount > 0 ? 1 : 0);

    const winner = nextScore > existingScore ? item : existing;
    byId.set(item.id, {
      ...winner,
      reactionsCount: Math.max(existing.reactionsCount, item.reactionsCount),
      publishedAtMs: Math.max(existing.publishedAtMs, item.publishedAtMs),
      relativeAgeMinutes: Math.min(existing.relativeAgeMinutes, item.relativeAgeMinutes),
    });
  }

  const list = [...byId.values()];

  if (sortMode === 'popular') {
    return list.sort((a, b) => {
      if (b.reactionsCount !== a.reactionsCount) return b.reactionsCount - a.reactionsCount;
      return a.relativeAgeMinutes - b.relativeAgeMinutes;
    });
  }

  return list.sort((a, b) => {
    if (a.relativeAgeMinutes !== b.relativeAgeMinutes) {
      return a.relativeAgeMinutes - b.relativeAgeMinutes;
    }
    if (b.publishedAtMs !== a.publishedAtMs) {
      return b.publishedAtMs - a.publishedAtMs;
    }
    return a.feedOrder - b.feedOrder;
  });
}

export function filterGalleryPhotosByCategory(
  items: FacebookPhotoItem[],
  category: GalleryFilterCategory,
): FacebookPhotoItem[] {
  if (category === 'All') return items;
  return items.filter((item) => item.category === category);
}
