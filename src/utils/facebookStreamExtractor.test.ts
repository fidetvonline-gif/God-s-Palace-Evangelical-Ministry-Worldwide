import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractPlayableStreamFromPluginHtml,
  isSafePlayableMediaUrl,
} from './facebookStreamExtractor';

test('isSafePlayableMediaUrl allows HTTPS fbcdn/fbsbx URLs and blocks unsafe domains or schemes', () => {
  assert.equal(
    isSafePlayableMediaUrl('https://video-lhr11-1.xx.fbcdn.net/o1/v/t2/f2/m366/sample.mp4'),
    true,
  );
  assert.equal(
    isSafePlayableMediaUrl('http://video-lhr11-1.xx.fbcdn.net/o1/v/t2/f2/m366/sample.mp4'),
    false,
  );
  assert.equal(isSafePlayableMediaUrl('https://evil.example.com/video.mp4'), false);
});

test('extractPlayableStreamFromPluginHtml extracts unescaped HD/SD stream URLs and portrait dimensions', () => {
  const html = `
    <script>
      var cfg = {"hd_src":"https:\\/\\/video-lhr11-1.xx.fbcdn.net\\/o1\\/v\\/hd.mp4?a=1\\u0026b=2","sd_src":"https:\\/\\/video-lhr6-2.xx.fbcdn.net\\/o1\\/v\\/sd.mp4"};
      var embed = "<iframe src=\\"...\\" width=\\"500\\" height=\\"750\\"></iframe>";
    </script>
  `;
  const result = extractPlayableStreamFromPluginHtml(html);
  assert.equal(result.hdUrl, 'https://video-lhr11-1.xx.fbcdn.net/o1/v/hd.mp4?a=1&b=2');
  assert.equal(result.sdUrl, 'https://video-lhr6-2.xx.fbcdn.net/o1/v/sd.mp4');
  assert.equal(result.streamUrl, result.hdUrl);
  assert.equal(result.width, 500);
  assert.equal(result.height, 750);
});

test('extractPlayableStreamFromPluginHtml falls back to SD when HD is null and rejects untrusted hosts', () => {
  const html = `
    <script>
      var cfg = {"hd_src":null,"sd_src":"https:\\/\\/video-lhr6-2.xx.fbcdn.net\\/o1\\/v\\/sd.mp4"};
    </script>
  `;
  const result = extractPlayableStreamFromPluginHtml(html);
  assert.equal(result.hdUrl, undefined);
  assert.equal(result.sdUrl, 'https://video-lhr6-2.xx.fbcdn.net/o1/v/sd.mp4');
  assert.equal(result.streamUrl, result.sdUrl);

  const untrustedHtml = `{"hd_src":"https:\\/\\/evil.example.com\\/bad.mp4","sd_src":null}`;
  const untrusted = extractPlayableStreamFromPluginHtml(untrustedHtml);
  assert.equal(untrusted.streamUrl, undefined);
});
