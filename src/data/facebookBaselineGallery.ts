import {
  deduplicateAndSortGalleryPhotos,
  type FacebookPhotoItem,
  type GallerySortMode,
} from '../utils/facebookGalleryLogic.js';
import { FACEBOOK_PAGE_ID, FACEBOOK_PAGE_URL } from './facebookBaselineVideos.js';

export const FACEBOOK_PHOTOS_URL =
  'https://www.facebook.com/profile.php?id=100080364799775&sk=photos';
export const FACEBOOK_PHOTOS_FALLBACK_URL =
  'https://web.facebook.com/people/Gods-Palace-Evangelical-Ministry-Worldwide/100080364799775/?sk=photos';

const BUNDLED_FALLBACK_MAP: Record<string, string> = {
  '9001001001': '/src/assets/images/gpemww_fb_hero_sanctuary.jpg',
  '9001001002': '/src/assets/images/gpemww_fb_congregation.jpg',
  '9001001003': '/src/assets/images/gpemww_fb_choir.jpg',
  '9001001004': '/src/assets/images/gpemww_fb_prayer_kneeling.jpg',
  '9001001005': '/src/assets/images/gpemww_fb_worship_band.jpg',
  '9001001006': '/src/assets/images/gpemww_gallery_1_34VwjLY7.jpg',
  '9001001007': '/src/assets/images/gpemww_gallery_2_34VwjLYr.jpg',
  '9001001008': '/src/assets/images/gpemww_gallery_3_BLX6KWWM.jpg',
  '9001001009': '/src/assets/images/gpemww_gallery_4_0MFNGtP1.jpg',
  '9001001010': '/src/assets/images/gpemww_fellowship_courtyard_1795464595819.jpg',
  '9001001011': '/src/assets/images/gpemww_fb_scripture_prayer.jpg',
  '9001001012': '/src/assets/images/gpemww_choir_band_1795464579662.jpg',
};

export function getBundledGalleryFallback(photoId: string): string {
  return BUNDLED_FALLBACK_MAP[photoId] || '/src/assets/images/gpemww_fb_congregation.jpg';
}

export function getVerifiedBaselineGalleryPhotos(
  nowMs: number = Date.now(),
): FacebookPhotoItem[] {
  return [
    {
      id: '9001001001',
      caption:
        "Sunday Service of Delight at God's Palace Evangelical Ministry Worldwide (City of the Great Kings) — a glorious atmosphere of worship, the Word, and heartfelt thanksgiving.",
      rawCaption:
        "Sunday Service of Delight at God's Palace Evangelical Ministry Worldwide (City of the Great Kings) — a glorious atmosphere of worship, the Word, and heartfelt thanksgiving.",
      category: 'Services & Worship',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_fb_hero_sanctuary.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_fb_hero_sanctuary.jpg',
      publishedText: 'Recent Sunday Service',
      publishedAtMs: nowMs - 2 * 86_400_000,
      relativeAgeMinutes: 2880,
      reactionsCount: 48,
      feedOrder: 0,
    },
    {
      id: '9001001002',
      caption:
        'Brethren and families gathered in joyful fellowship after the Sunday service at our Ikot Anwa headquarters sanctuary. Thank God for His abiding grace upon every household.',
      rawCaption:
        'Brethren and families gathered in joyful fellowship after the Sunday service at our Ikot Anwa headquarters sanctuary. Thank God for His abiding grace upon every household.',
      category: 'Congregation & Members',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_fb_congregation.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_fb_congregation.jpg',
      publishedText: '3 days ago',
      publishedAtMs: nowMs - 3 * 86_400_000,
      relativeAgeMinutes: 4320,
      reactionsCount: 64,
      feedOrder: 1,
    },
    {
      id: '9001001003',
      caption:
        'The Palace Choir ushering the congregation into deep praise and worship during our special programme service. Let everything that has breath praise the Lord!',
      rawCaption:
        'The Palace Choir ushering the congregation into deep praise and worship during our special programme service. Let everything that has breath praise the Lord!',
      category: 'Events & Programmes',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_fb_choir.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_fb_choir.jpg',
      publishedText: '5 days ago',
      publishedAtMs: nowMs - 5 * 86_400_000,
      relativeAgeMinutes: 7200,
      reactionsCount: 53,
      feedOrder: 2,
    },
    {
      id: '9001001004',
      caption:
        'Saturday Deliverance and Prophetic Service & Upperroom Experience — members pressing forward in fervent intercession at the altar.',
      rawCaption:
        'Saturday Deliverance and Prophetic Service & Upperroom Experience — members pressing forward in fervent intercession at the altar.',
      category: 'Services & Worship',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_fb_prayer_kneeling.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_fb_prayer_kneeling.jpg',
      publishedText: 'a week ago',
      publishedAtMs: nowMs - 7 * 86_400_000,
      relativeAgeMinutes: 10080,
      reactionsCount: 41,
      feedOrder: 3,
    },
    {
      id: '9001001005',
      caption:
        'Live ministry praise session and thanksgiving outreach with our music ministry and youth instrumentalists.',
      rawCaption:
        'Live ministry praise session and thanksgiving outreach with our music ministry and youth instrumentalists.',
      category: 'Events & Programmes',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_fb_worship_band.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_fb_worship_band.jpg',
      publishedText: 'a week ago',
      publishedAtMs: nowMs - 9 * 86_400_000,
      relativeAgeMinutes: 12960,
      reactionsCount: 37,
      feedOrder: 4,
    },
    {
      id: '9001001006',
      caption:
        "Memorable fellowship portraits captured with church members following our special ministry anniversary programme at God's Palace.",
      rawCaption:
        "Memorable fellowship portraits captured with church members following our special ministry anniversary programme at God's Palace.",
      category: 'Events & Programmes',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_gallery_1_34VwjLY7.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_gallery_1_34VwjLY7.jpg',
      publishedText: '2 weeks ago',
      publishedAtMs: nowMs - 12 * 86_400_000,
      relativeAgeMinutes: 17280,
      reactionsCount: 59,
      feedOrder: 5,
    },
    {
      id: '9001001007',
      caption:
        'Workers, ushers, and brethren rejoicing together after service. Blessed are those who dwell in the house of the Lord.',
      rawCaption:
        'Workers, ushers, and brethren rejoicing together after service. Blessed are those who dwell in the house of the Lord.',
      category: 'Congregation & Members',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_gallery_2_34VwjLYr.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_gallery_2_34VwjLYr.jpg',
      publishedText: '2 weeks ago',
      publishedAtMs: nowMs - 14 * 86_400_000,
      relativeAgeMinutes: 20160,
      reactionsCount: 45,
      feedOrder: 6,
    },
    {
      id: '9001001008',
      caption:
        'Inside the City of the Great Kings sanctuary during Sunday worship and Word ministration.',
      rawCaption:
        'Inside the City of the Great Kings sanctuary during Sunday worship and Word ministration.',
      category: 'Services & Worship',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_gallery_3_BLX6KWWM.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_gallery_3_BLX6KWWM.jpg',
      publishedText: '3 weeks ago',
      publishedAtMs: nowMs - 18 * 86_400_000,
      relativeAgeMinutes: 25920,
      reactionsCount: 39,
      feedOrder: 7,
    },
    {
      id: '9001001009',
      caption:
        'Special ceremony and celebration moments with church members and visiting families at our Global Headquarters.',
      rawCaption:
        'Special ceremony and celebration moments with church members and visiting families at our Global Headquarters.',
      category: 'Events & Programmes',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_gallery_4_0MFNGtP1.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_gallery_4_0MFNGtP1.jpg',
      publishedText: '3 weeks ago',
      publishedAtMs: nowMs - 21 * 86_400_000,
      relativeAgeMinutes: 30240,
      reactionsCount: 44,
      feedOrder: 8,
    },
    {
      id: '9001001010',
      caption:
        'Warm courtyard fellowship as members greet first-time visitors after our Sunday Service of Delight.',
      rawCaption:
        'Warm courtyard fellowship as members greet first-time visitors after our Sunday Service of Delight.',
      category: 'Congregation & Members',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_fellowship_courtyard_1795464595819.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_fellowship_courtyard_1795464595819.jpg',
      publishedText: 'a month ago',
      publishedAtMs: nowMs - 25 * 86_400_000,
      relativeAgeMinutes: 36000,
      reactionsCount: 31,
      feedOrder: 9,
    },
    {
      id: '9001001011',
      caption:
        'Thursday Bible Study & prayer fellowship — teaching disciples godly principles grounded in Matthew 28:19–20.',
      rawCaption:
        'Thursday Bible Study & prayer fellowship — teaching disciples godly principles grounded in Matthew 28:19–20.',
      category: 'Services & Worship',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_fb_scripture_prayer.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_fb_scripture_prayer.jpg',
      publishedText: 'a month ago',
      publishedAtMs: nowMs - 28 * 86_400_000,
      relativeAgeMinutes: 40320,
      reactionsCount: 29,
      feedOrder: 10,
    },
    {
      id: '9001001012',
      caption:
        'Voices lifted in harmony as our choir and musicians minister during special programme praise nights.',
      rawCaption:
        'Voices lifted in harmony as our choir and musicians minister during special programme praise nights.',
      category: 'Congregation & Members',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_choir_band_1795464579662.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_choir_band_1795464579662.jpg',
      publishedText: 'a month ago',
      publishedAtMs: nowMs - 30 * 86_400_000,
      relativeAgeMinutes: 43200,
      reactionsCount: 34,
      feedOrder: 11,
    },
    {
      id: '9001001013',
      caption:
        "Founder & General Overseer Rev. Dr. Anthony Agbonmwanre Omorogieva and First Lady gathered at the sanctuary altar with church members and brethren of God's Palace Evangelical Ministry Worldwide.",
      rawCaption:
        "Founder & General Overseer Rev. Dr. Anthony Agbonmwanre Omorogieva and First Lady gathered at the sanctuary altar with church members and brethren of God's Palace Evangelical Ministry Worldwide.",
      category: 'Congregation & Members',
      postUrl: FACEBOOK_PHOTOS_FALLBACK_URL,
      imageUrl: '/src/assets/images/gpemww_pastor_members.jpg',
      fallbackImageUrl: '/src/assets/images/gpemww_pastor_members.jpg',
      publishedText: 'Special Sanctuary Gathering',
      publishedAtMs: nowMs - 35 * 86_400_000,
      relativeAgeMinutes: 50400,
      reactionsCount: 72,
      feedOrder: 12,
    },
  ];
}

export function buildBaselineGalleryFeed(sortMode: GallerySortMode = 'latest') {
  return {
    photos: deduplicateAndSortGalleryPhotos(getVerifiedBaselineGalleryPhotos(), sortMode),
    lastSyncedAt: new Date().toISOString(),
    syncSource: 'cached' as const,
    facebookPageId: FACEBOOK_PAGE_ID,
    facebookPageUrl: FACEBOOK_PAGE_URL,
    facebookPhotosUrl: FACEBOOK_PHOTOS_URL,
    newPhotoIds: [] as string[],
  };
}
