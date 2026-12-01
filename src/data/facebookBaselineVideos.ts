import {
  buildFacebookVideoEmbedUrl,
  generateCleanVideoTitle,
  rankFacebookVideos,
  type FacebookVideoItem,
  type VideoSortMode,
} from '../utils/facebookVideoLogic';

export const FACEBOOK_PAGE_ID = '100080364799775';
export const FACEBOOK_PAGE_URL =
  'https://web.facebook.com/people/Gods-Palace-Evangelical-Ministry-Worldwide/100080364799775/';
export const FACEBOOK_VIDEOS_URL =
  'https://www.facebook.com/profile.php?id=100080364799775&sk=videos';
export const FACEBOOK_VIDEOS_FALLBACK_URL =
  'https://web.facebook.com/people/Gods-Palace-Evangelical-Ministry-Worldwide/100080364799775/?sk=videos';

const BUNDLED_THUMB_IDS = new Set([
  '1658017122449347',
  '2342673233249775',
  '1180169531364889',
  '2385541262216066',
  '1507625324804658',
  '1419297407070155',
  '1626817355327228',
  '1448918506760884',
  '1163942933300568',
]);

export function getBundledVideoThumbnail(videoId: string): string {
  return BUNDLED_THUMB_IDS.has(videoId)
    ? `/src/assets/images/video-thumbs/${videoId}.jpg`
    : '/src/assets/images/gpemww_ministry_worship.jpg';
}

export function getVerifiedBaselineVideos(nowMs: number = Date.now()): FacebookVideoItem[] {
  return [
    {
      id: '1658017122449347',
      title: 'A reminder of our Morning Dew Service tomorrow 1st of December.',
      url: 'https://www.facebook.com/100080364799775/videos/a-reminder-of-our-morning-dew-service-tomorrow-1st-of-december/1658017122449347/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/a-reminder-of-our-morning-dew-service-tomorrow-1st-of-december/1658017122449347/',
      ),
      thumbnailUrl: '/src/assets/images/video-thumbs/1658017122449347.jpg',
      durationText: '0:33',
      durationSeconds: 33,
      publishedText: 'a day ago',
      publishedAtMs: nowMs - 24 * 3600_000,
      relativeAgeMinutes: 1440,
      viewsCount: 32,
      reactionsCount: 2,
      feedOrder: 0,
    },
    {
      id: '2342673233249775',
      title:
        "In the multitude of counsellors there is safety Prov. 11:14. Watch and listen to the Advice from our Father Rev. Dr. Omorogieva Agbonmwanre Anthony on marriage Titled: Don't Destroy Your Home. Listen and be Blessed.",
      url: 'https://www.facebook.com/100080364799775/videos/in-the-multitude-of-counsellors-there-is-safety-prov-1114-watch-and-listen-to-th/2342673233249775/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/in-the-multitude-of-counsellors-there-is-safety-prov-1114-watch-and-listen-to-th/2342673233249775/',
      ),
      thumbnailUrl: '/src/assets/images/video-thumbs/2342673233249775.jpg',
      durationText: '15:16',
      durationSeconds: 916,
      publishedText: '2 days ago',
      publishedAtMs: nowMs - 2 * 86400_000,
      relativeAgeMinutes: 2880,
      viewsCount: 370,
      reactionsCount: 6,
      feedOrder: 1,
    },
    {
      id: '1180169531364889',
      title: '🔴 Live Now | Wedding Ceremony',
      url: 'https://www.facebook.com/100080364799775/videos/-live-now-wedding-ceremony/1180169531364889/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/-live-now-wedding-ceremony/1180169531364889/',
      ),
      thumbnailUrl: '/src/assets/images/video-thumbs/1180169531364889.jpg',
      durationText: '1:06:26',
      durationSeconds: 3986,
      publishedText: '4 days ago',
      publishedAtMs: nowMs - 4 * 86400_000,
      relativeAgeMinutes: 5760,
      viewsCount: 202,
      reactionsCount: 18,
      feedOrder: 2,
    },
    {
      id: '2385541262216066',
      title: 'Watch out for the Part 2 of the message Titled IN THE JOURNEY OF LIFE GO WITH COURAGE.',
      url: 'https://www.facebook.com/100080364799775/videos/watch-out-for-the-part-2-of-the-message-titled-in-the-journey-of-life-go-with-co/2385541262216066/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/watch-out-for-the-part-2-of-the-message-titled-in-the-journey-of-life-go-with-co/2385541262216066/',
      ),
      thumbnailUrl: '/src/assets/images/video-thumbs/2385541262216066.jpg',
      durationText: '14:29',
      durationSeconds: 869,
      publishedText: 'a week ago',
      publishedAtMs: nowMs - 7 * 86400_000,
      relativeAgeMinutes: 10080,
      viewsCount: 183,
      reactionsCount: 17,
      feedOrder: 3,
    },
    {
      id: '1507625324804658',
      title:
        "This is a Timely Purposeful Message Titled In the Journey of Life Don't go without a Purpose listen that Be Blessed.",
      url: 'https://www.facebook.com/100080364799775/videos/1507625324804658/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/1507625324804658/',
      ),
      thumbnailUrl: '/src/assets/images/video-thumbs/1507625324804658.jpg',
      durationText: '13:44',
      durationSeconds: 824,
      publishedText: 'a week ago',
      publishedAtMs: nowMs - 8 * 86400_000,
      relativeAgeMinutes: 11520,
      viewsCount: 150,
      reactionsCount: 9,
      feedOrder: 4,
    },
    {
      id: '1419297407070155',
      title:
        'THIS MESSAGE WILL CERTAINLY INCREASE YOUR COURAGE IN THE JOURNEY OF LIFE. WHAT A POWERFUL MESSAGE TITLED IN THIS JOURNEY OF LIFE GO WITH COURAGE. STAY BLESS AS YOU LISTEN',
      url: 'https://www.facebook.com/100080364799775/videos/1419297407070155/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/1419297407070155/',
      ),
      thumbnailUrl: '/src/assets/images/video-thumbs/1419297407070155.jpg',
      durationText: '12:42',
      durationSeconds: 762,
      publishedText: 'a week ago',
      publishedAtMs: nowMs - 9 * 86400_000,
      relativeAgeMinutes: 12960,
      viewsCount: 121,
      reactionsCount: 8,
      feedOrder: 5,
    },
    {
      id: '1626817355327228',
      title: 'GOD TALK TO ME',
      url: 'https://www.facebook.com/100080364799775/videos/1626817355327228/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/1626817355327228/',
      ),
      thumbnailUrl: '/src/assets/images/video-thumbs/1626817355327228.jpg',
      durationText: '4:56',
      durationSeconds: 296,
      publishedText: 'a week ago',
      publishedAtMs: nowMs - 10 * 86400_000,
      relativeAgeMinutes: 13500,
      viewsCount: 111,
      reactionsCount: 15,
      feedOrder: 6,
    },
    {
      id: '1448918506760884',
      title: 'Divine Favour as Shield.... What a Powerful message. Listen and be Blessed.',
      url: 'https://www.facebook.com/100080364799775/videos/divine-favour-as-shield-what-a-powerful-message-listen-and-be-blessed/1448918506760884/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/divine-favour-as-shield-what-a-powerful-message-listen-and-be-blessed/1448918506760884/',
      ),
      thumbnailUrl: '/src/assets/images/video-thumbs/1448918506760884.jpg',
      durationText: '6:34',
      durationSeconds: 394,
      publishedText: '2 weeks ago',
      publishedAtMs: nowMs - 14 * 86400_000,
      relativeAgeMinutes: 20160,
      viewsCount: 147,
      reactionsCount: 6,
      feedOrder: 7,
    },
    {
      id: '1163942933300568',
      title: 'The Hour is now ... Jesus Glorify your Name.',
      url: 'https://www.facebook.com/100080364799775/videos/the-hour-is-now-jesus-glorify-your-name/1163942933300568/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/the-hour-is-now-jesus-glorify-your-name/1163942933300568/',
      ),
      thumbnailUrl: '/src/assets/images/video-thumbs/1163942933300568.jpg',
      durationText: '2:14',
      durationSeconds: 134,
      publishedText: '2 weeks ago',
      publishedAtMs: nowMs - 16 * 86400_000,
      relativeAgeMinutes: 23040,
      viewsCount: 185,
      reactionsCount: 11,
      feedOrder: 8,
    },
  ];
}

export function buildBaselineVideoFeed(sortMode: VideoSortMode = 'latest') {
  const cleaned = getVerifiedBaselineVideos().map((v) => ({
    ...v,
    originalTitle: v.originalTitle || v.title,
    title: generateCleanVideoTitle(v.title, v.durationSeconds),
    titleSource: 'auto' as const,
  }));

  return {
    videos: rankFacebookVideos(cleaned, sortMode),
    lastSyncedAt: new Date().toISOString(),
    syncSource: 'cached' as const,
    facebookPageUrl: FACEBOOK_PAGE_URL,
    facebookVideosUrl: FACEBOOK_VIDEOS_URL,
    newVideoIds: [] as string[],
  };
}
