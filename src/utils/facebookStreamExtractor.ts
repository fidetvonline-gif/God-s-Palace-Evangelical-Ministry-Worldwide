import { buildFacebookVideoEmbedUrl, isSafeFacebookUrl } from './facebookVideoLogic.js';

export interface ResolvedFacebookStream {
  ok: boolean;
  streamUrl?: string;
  hdUrl?: string;
  sdUrl?: string;
  width?: number;
  height?: number;
  embedUrl: string;
}

const STREAM_FETCH_HEADERS = {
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

const ALLOWED_MEDIA_HOST_SUFFIXES = ['.fbcdn.net', '.fbsbx.com', '.facebook.com'];

export function isSafePlayableMediaUrl(rawUrl: string): boolean {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_MEDIA_HOST_SUFFIXES.some(
      (suffix) => host.endsWith(suffix) || host === suffix.slice(1),
    );
  } catch {
    return false;
  }
}

function unescapeJsonStringLiteral(rawToken: string): string | undefined {
  if (!rawToken) return undefined;
  try {
    const decoded = JSON.parse(`"${rawToken}"`);
    return typeof decoded === 'string' ? decoded : undefined;
  } catch {
    return rawToken.replace(/\\u0025/g, '%').replace(/\\\//g, '/').replace(/\\u0026/g, '&');
  }
}

function extractFirstSafeMediaUrl(html: string, keys: string[]): string | undefined {
  for (const key of keys) {
    const pattern = new RegExp(`"${key}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)+)"`);
    const match = html.match(pattern);
    if (!match?.[1]) continue;
    const decoded = unescapeJsonStringLiteral(match[1]);
    if (decoded && isSafePlayableMediaUrl(decoded)) {
      return decoded;
    }
  }
  return undefined;
}

export function extractPlayableStreamFromPluginHtml(html: string): {
  streamUrl?: string;
  hdUrl?: string;
  sdUrl?: string;
  width?: number;
  height?: number;
} {
  if (!html) return {};

  const hdUrl = extractFirstSafeMediaUrl(html, [
    'hd_src_no_ratelimit',
    'hd_src',
    'browser_native_hd_url',
    'playable_url_quality_hd',
  ]);
  const sdUrl = extractFirstSafeMediaUrl(html, [
    'sd_src_no_ratelimit',
    'sd_src',
    'browser_native_sd_url',
    'playable_url',
  ]);

  let width: number | undefined;
  let height: number | undefined;

  const iframeDims = html.match(/width=\\"(\d{2,4})\\"[^>]*height=\\"(\d{2,4})\\"/);
  if (iframeDims) {
    width = Number.parseInt(iframeDims[1], 10);
    height = Number.parseInt(iframeDims[2], 10);
  } else {
    const origW = html.match(/"original_width"\s*:\s*(\d{2,4})/);
    const origH = html.match(/"original_height"\s*:\s*(\d{2,4})/);
    if (origW && origH) {
      width = Number.parseInt(origW[1], 10);
      height = Number.parseInt(origH[1], 10);
    }
  }

  return {
    streamUrl: hdUrl || sdUrl,
    hdUrl,
    sdUrl,
    width,
    height,
  };
}

export async function resolveFacebookPlayableStream(
  videoUrl: string,
  timeoutMs = 5_500,
): Promise<ResolvedFacebookStream> {
  const cleanUrl = (videoUrl || '').split('?')[0];
  if (!isSafeFacebookUrl(cleanUrl)) {
    return { ok: false, embedUrl: '' };
  }

  const embedUrl = buildFacebookVideoEmbedUrl(cleanUrl);
  try {
    const response = await fetch(embedUrl, {
      signal: AbortSignal.timeout(timeoutMs),
      headers: STREAM_FETCH_HEADERS,
    });
    if (!response.ok) {
      return { ok: false, embedUrl };
    }
    const html = await response.text();
    const extracted = extractPlayableStreamFromPluginHtml(html);
    return {
      ok: Boolean(extracted.streamUrl),
      ...extracted,
      embedUrl,
    };
  } catch {
    return { ok: false, embedUrl };
  }
}
