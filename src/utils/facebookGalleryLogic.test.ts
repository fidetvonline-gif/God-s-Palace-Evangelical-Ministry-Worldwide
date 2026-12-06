import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyGalleryCategory,
  cleanFacebookPhotoCaption,
  deduplicateAndSortGalleryPhotos,
  extractFacebookPhotoId,
  extractFacebookPhotosFromHtml,
  filterGalleryPhotosByCategory,
  isSafeGalleryImageUrl,
  parseFacebookPhotoCard,
  type FacebookPhotoItem,
} from './facebookGalleryLogic.ts';

test('extractFacebookPhotoId extracts numeric and pfbid photo identifiers', () => {
  assert.equal(
    extractFacebookPhotoId('https://www.facebook.com/photo/?fbid=1089451234567890&set=a.100080364799775'),
    '1089451234567890',
  );
  assert.equal(
    extractFacebookPhotoId('https://www.facebook.com/100080364799775/photos/pcb.123456/987654321098/'),
    '987654321098',
  );
  assert.equal(
    extractFacebookPhotoId('https://www.facebook.com/100080364799775/posts/pfbid02XyZAbC123456789/'),
    'pfbid02XyZAbC123456789',
  );
  assert.equal(extractFacebookPhotoId('https://evil.example.com/photo'), null);
});

test('isSafeGalleryImageUrl allows local gallery assets, cached thumbs, and verified fbcdn URLs only', () => {
  assert.equal(isSafeGalleryImageUrl('/src/assets/images/gpemww_fb_congregation.jpg'), true);
  assert.equal(isSafeGalleryImageUrl('/api/gallery-thumbs/1089451234567890'), true);
  assert.equal(isSafeGalleryImageUrl('https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/photo.jpg'), true);
  assert.equal(isSafeGalleryImageUrl('http://scontent.xx.fbcdn.net/insecure.jpg'), false);
  assert.equal(isSafeGalleryImageUrl('/src/assets/images/../../etc/passwd'), false);
  assert.equal(isSafeGalleryImageUrl('https://malicious.site/image.jpg'), false);
});

test('cleanFacebookPhotoCaption normalizes stylized Unicode and removes Facebook boilerplate', () => {
  const cleaned = cleanFacebookPhotoCaption(
    "God's Palace Evangelical Ministry Worldwide · 𝐒𝐮𝐧𝐝𝐚𝐲 Service of Delight celebration with brethren! See more",
  );
  assert.equal(cleaned, 'Sunday Service of Delight celebration with brethren!');

  const altIgnored = cleanFacebookPhotoCaption('', 'May be an image of 5 people');
  assert.match(altIgnored, /God's Palace Evangelical Ministry Worldwide/);
});

test('classifyGalleryCategory categorizes services, events/programmes, and congregation photos', () => {
  assert.equal(
    classifyGalleryCategory('Annual Revival Conference & Thanksgiving Programme at Ukana HQ'),
    'Events & Programmes',
  );
  assert.equal(
    classifyGalleryCategory('Church members smiling in fellowship after choir rehearsal'),
    'Congregation & Members',
  );
  assert.equal(
    classifyGalleryCategory('Sunday Service of Delight worship and prophetic ministration'),
    'Services & Worship',
  );
});

test('parseFacebookPhotoCard extracts id, caption, reactions, and safe fbcdn image', () => {
  const nowMs = Date.UTC(2026, 11, 1, 12, 0, 0);
  const parsed = parseFacebookPhotoCard(
    {
      url: 'https://www.facebook.com/photo/?fbid=112233445566778&set=a.100080364799775',
      postUrl: 'https://www.facebook.com/100080364799775/posts/112233445566778/',
      text: "God's Palace Evangelical Ministry Worldwide\n3 hours ago\nJoyful members celebrating Thanksgiving Sunday together in the sanctuary.\n42\nLike\nComment\nShare",
      img: 'https://scontent.fyyz1-1.fna.fbcdn.net/v/t39.30808-6/event-photo.jpg',
    },
    0,
    nowMs,
  );

  assert.ok(parsed);
  assert.equal(parsed.id, '112233445566778');
  assert.equal(parsed.caption, 'Joyful members celebrating Thanksgiving Sunday together in the sanctuary.');
  assert.equal(parsed.category, 'Events & Programmes');
  assert.equal(parsed.reactionsCount, 42);
  assert.equal(parsed.relativeAgeMinutes, 180);
});

test('extractFacebookPhotosFromHtml parses Relay JSON Photo objects with viewer_image priority and message captions', () => {
  const nowMs = Date.UTC(2026, 11, 1, 12, 0, 0);
  const publishSec = Math.floor((nowMs - 7200_000) / 1000);
  const fakeHtml = `
    <script>
      {"node":{"creation_story":{"message":{"text":"Upperroom Experience midweek prayer night with brethren."},"publish_time":${publishSec},"permalink_url":"https:\\/\\/www.facebook.com\\/100080364799775\\/posts\\/555666777888\\/"},"__typename":"Photo","id":"555666777888","accessibility_caption":"People praying in church","viewer_image":{"uri":"https:\\/\\/scontent.fyyz1-1.fna.fbcdn.net\\/v\\/photo-full.jpg"},"image":{"uri":"https:\\/\\/scontent.fyyz1-1.fna.fbcdn.net\\/v\\/photo-206.jpg"},"feedback":{"reaction_count":{"count":19}}}}
    </script>
  `;

  const photos = extractFacebookPhotosFromHtml(fakeHtml, '100080364799775', nowMs);
  assert.equal(photos.length, 1);
  assert.equal(photos[0].id, '555666777888');
  assert.equal(photos[0].caption, 'Upperroom Experience midweek prayer night with brethren.');
  assert.equal(photos[0].imageUrl, 'https://scontent.fyyz1-1.fna.fbcdn.net/v/photo-full.jpg');
  assert.equal(photos[0].reactionsCount, 19);
  assert.equal(photos[0].relativeAgeMinutes, 120);
});

test('deduplicateAndSortGalleryPhotos & filterGalleryPhotosByCategory merge duplicates and sort newest first', () => {
  const base: FacebookPhotoItem[] = [
    {
      id: '111111111',
      caption: 'Short caption',
      category: 'Services & Worship',
      postUrl: 'https://www.facebook.com/photo/?fbid=111111111',
      imageUrl: '/src/assets/images/gpemww_fb_choir.jpg',
      publishedText: '2 days ago',
      publishedAtMs: 1000,
      relativeAgeMinutes: 2880,
      reactionsCount: 10,
      feedOrder: 1,
    },
    {
      id: '111111111',
      caption: 'Choir ministering powerfully during Service of Delight',
      rawCaption: 'Choir ministering powerfully during Service of Delight',
      category: 'Services & Worship',
      postUrl: 'https://www.facebook.com/photo/?fbid=111111111',
      imageUrl: '/src/assets/images/gpemww_fb_choir.jpg',
      publishedText: '2 days ago',
      publishedAtMs: 1000,
      relativeAgeMinutes: 2880,
      reactionsCount: 25,
      feedOrder: 1,
    },
    {
      id: '222222222',
      caption: 'Church youth seminar and conference fellowship moment',
      rawCaption: 'Church youth seminar and conference fellowship moment',
      category: 'Events & Programmes',
      postUrl: 'https://www.facebook.com/photo/?fbid=222222222',
      imageUrl: '/src/assets/images/gpemww_fb_congregation.jpg',
      publishedText: '2 hours ago',
      publishedAtMs: 5000,
      relativeAgeMinutes: 120,
      reactionsCount: 14,
      feedOrder: 0,
    },
  ];

  const sortedLatest = deduplicateAndSortGalleryPhotos(base, 'latest');
  assert.equal(sortedLatest.length, 2);
  assert.equal(sortedLatest[0].id, '222222222');
  assert.equal(sortedLatest[1].caption, 'Choir ministering powerfully during Service of Delight');
  assert.equal(sortedLatest[1].reactionsCount, 25);

  const sortedPopular = deduplicateAndSortGalleryPhotos(base, 'popular');
  assert.equal(sortedPopular[0].id, '111111111');

  const eventsOnly = filterGalleryPhotosByCategory(sortedLatest, 'Events & Programmes');
  assert.equal(eventsOnly.length, 1);
  assert.equal(eventsOnly[0].id, '222222222');
});
