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

export function getVerifiedBaselineVideos(nowMs: number = Date.now()): FacebookVideoItem[] {
  return [
    {
      id: '1507625324804658',
      title:
        "This is a Timely Purposeful Message Titled In the Journey of Life Don't go without a Purpose listen that Be Blessed.",
      url: 'https://www.facebook.com/100080364799775/videos/1507625324804658/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/1507625324804658/',
      ),
      thumbnailUrl: '/src/assets/images/gpemww_ministry_worship.jpg',
      durationText: '13:44',
      durationSeconds: 824,
      publishedText: '10 hours ago',
      publishedAtMs: nowMs - 10 * 3600_000,
      relativeAgeMinutes: 600,
      viewsCount: 101,
      reactionsCount: 5,
      feedOrder: 0,
    },
    {
      id: '1419297407070155',
      title:
        'THIS MESSAGE WILL CERTAINLY INCREASE YOUR COURAGE IN THE JOURNEY OF LIFE. WHAT A POWERFUL MESSAGE TITLED IN THIS JOURNEY OF LIFE GO WITH COURAGE. STAY BLESS AS YOU LISTEN',
      url: 'https://www.facebook.com/100080364799775/videos/1419297407070155/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/1419297407070155/',
      ),
      thumbnailUrl: '/src/assets/images/gpemww_pastor_pulpit.jpg',
      durationText: '12:42',
      durationSeconds: 762,
      publishedText: 'a day ago',
      publishedAtMs: nowMs - 24 * 3600_000,
      relativeAgeMinutes: 1440,
      viewsCount: 88,
      reactionsCount: 4,
      feedOrder: 1,
    },
    {
      id: '1626817355327228',
      title: 'GOD TALK TO ME',
      url: 'https://www.facebook.com/100080364799775/videos/1626817355327228/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/1626817355327228/',
      ),
      thumbnailUrl: '/src/assets/images/gpemww_hero_sanctuary_1795464580386.jpg',
      durationText: '4:56',
      durationSeconds: 296,
      publishedText: 'a day ago',
      publishedAtMs: nowMs - 25 * 3600_000,
      relativeAgeMinutes: 1440,
      viewsCount: 90,
      reactionsCount: 14,
      feedOrder: 2,
    },
    {
      id: '1448918506760884',
      title: 'Divine Favour as Shield.... What a Powerful message. Listen and be Blessed.',
      url: 'https://www.facebook.com/100080364799775/videos/1448918506760884/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/1448918506760884/',
      ),
      thumbnailUrl: '/src/assets/images/gpemww_pastor_pulpit.jpg',
      durationText: '6:34',
      durationSeconds: 394,
      publishedText: '6 days ago',
      publishedAtMs: nowMs - 6 * 86400_000,
      relativeAgeMinutes: 8640,
      viewsCount: 142,
      reactionsCount: 5,
      feedOrder: 3,
    },
    {
      id: '1163942933300568',
      title: 'The Hour is now ... Jesus Glorify your Name.',
      url: 'https://www.facebook.com/100080364799775/videos/1163942933300568/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/1163942933300568/',
      ),
      thumbnailUrl: '/src/assets/images/gpemww_choir_band_1795464579662.jpg',
      durationText: '2:14',
      durationSeconds: 134,
      publishedText: 'a week ago',
      publishedAtMs: nowMs - 7 * 86400_000,
      relativeAgeMinutes: 10080,
      viewsCount: 181,
      reactionsCount: 10,
      feedOrder: 4,
    },
    {
      id: '4536033416648810',
      title:
        "Enter His Gates with Praises... It was awesome with our Father Rev. Dr. Omorogieva Agbonmwanre Anthony Praising God God's Palace Evangelical Ministry Worldwide",
      url: 'https://www.facebook.com/100080364799775/videos/4536033416648810/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/4536033416648810/',
      ),
      thumbnailUrl: '/src/assets/images/gpemww_choir_band_1795464579662.jpg',
      durationText: '4:45',
      durationSeconds: 285,
      publishedText: 'a week ago',
      publishedAtMs: nowMs - 8 * 86400_000,
      relativeAgeMinutes: 10080,
      viewsCount: 185,
      reactionsCount: 13,
      feedOrder: 5,
    },
    {
      id: '996191176261041',
      title: 'Pray Along with Rev Dr Omorogieva Agbonmwanre Anthony',
      url: 'https://www.facebook.com/100080364799775/videos/996191176261041/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/996191176261041/',
      ),
      thumbnailUrl: '/src/assets/images/gpemww_pastor_pulpit.jpg',
      durationText: '4:27',
      durationSeconds: 267,
      publishedText: 'a week ago',
      publishedAtMs: nowMs - 9 * 86400_000,
      relativeAgeMinutes: 10080,
      viewsCount: 290,
      reactionsCount: 18,
      feedOrder: 6,
    },
    {
      id: '2214793432404679',
      title:
        "All of us at God's Palace Evangelical Ministry Worldwide Welcome our Father to Akwa Ibom",
      url: 'https://www.facebook.com/100080364799775/videos/2214793432404679/',
      embedUrl: buildFacebookVideoEmbedUrl(
        'https://www.facebook.com/100080364799775/videos/2214793432404679/',
      ),
      thumbnailUrl: '/src/assets/images/gpemww_fellowship_courtyard_1795464595819.jpg',
      durationText: '0:45',
      durationSeconds: 45,
      publishedText: 'a week ago',
      publishedAtMs: nowMs - 10 * 86400_000,
      relativeAgeMinutes: 10080,
      viewsCount: 243,
      reactionsCount: 13,
      feedOrder: 7,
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
