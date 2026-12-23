import { getQueryStringParam, sendJson, type ServerlessRequest, type ServerlessResponse } from './_vercelTypes.js';
import { isSafeFacebookUrl } from '../src/utils/facebookVideoLogic.js';
import { resolveFacebookPlayableStream } from '../src/utils/facebookStreamExtractor.js';

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method && req.method !== 'GET') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const targetUrl = getQueryStringParam(req, 'url').trim();
  if (!targetUrl || !isSafeFacebookUrl(targetUrl)) {
    sendJson(res, 400, { ok: false, error: 'A valid Facebook video URL is required.' });
    return;
  }

  try {
    const resolved = await resolveFacebookPlayableStream(targetUrl, 6_500);
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    sendJson(res, 200, resolved);
  } catch {
    sendJson(res, 500, { ok: false, error: 'Unable to resolve video stream right now.' });
  }
}
