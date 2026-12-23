import type { FacebookPhotoItem } from './facebookGalleryLogic';
import type { FacebookVideoItem } from './facebookVideoLogic';

/**
 * Charity auto-pull: any church Facebook post whose caption mentions
 * charity work is surfaced on the Charity page automatically.
 * Matching is case-insensitive and includes hashtags (e.g. #Charity,
 * #WidowsCare) because the keyword check runs on the raw caption text.
 */
const CHARITY_KEYWORDS = [
  'charity',
  'widow',
  'widows',
  'orphan',
  'orphans',
  'outreach',
  'welfare',
  'benevolence',
] as const;

export function isCharityCaption(caption: string | null | undefined): boolean {
  if (!caption) return false;
  const text = caption.toLowerCase();
  return CHARITY_KEYWORDS.some((keyword) => text.includes(keyword));
}

export interface CharityFeedItem {
  id: string;
  kind: 'video' | 'photo';
  caption: string;
  url: string;
  imageUrl: string;
  publishedText: string;
  publishedAtMs: number;
  durationText?: string;
}

/**
 * Merge charity-matching videos and photos from the Facebook feeds,
 * newest first, deduped by post/video id (a video post can also appear
 * in the photo feed with the same id — the video wins).
 */
export function selectCharityFeedItems(
  videos: FacebookVideoItem[],
  photos: FacebookPhotoItem[],
  limit = 6,
): CharityFeedItem[] {
  const byId = new Map<string, CharityFeedItem>();

  for (const video of videos) {
    const caption = video.originalTitle || video.title;
    if (!isCharityCaption(caption) && !isCharityCaption(video.title)) continue;
    byId.set(video.id, {
      id: video.id,
      kind: 'video',
      caption,
      url: video.url,
      imageUrl: video.thumbnailUrl,
      publishedText: video.publishedText,
      publishedAtMs: video.publishedAtMs,
      durationText: video.durationText,
    });
  }

  for (const photo of photos) {
    if (byId.has(photo.id)) continue;
    const caption = photo.rawCaption || photo.caption;
    if (!isCharityCaption(caption) && !isCharityCaption(photo.caption)) continue;
    byId.set(photo.id, {
      id: photo.id,
      kind: 'photo',
      caption,
      url: photo.postUrl,
      imageUrl: photo.imageUrl,
      publishedText: photo.publishedText,
      publishedAtMs: photo.publishedAtMs,
    });
  }

  return [...byId.values()]
    .sort((a, b) => b.publishedAtMs - a.publishedAtMs)
    .slice(0, limit);
}
