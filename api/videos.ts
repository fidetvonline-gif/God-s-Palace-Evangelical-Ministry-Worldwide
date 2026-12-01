import { getQueryStringParam, sendJson, type ServerlessRequest, type ServerlessResponse } from './_vercelTypes.ts';
import { getServerlessFacebookFeed } from './_facebookSync.ts';
import type { VideoSortMode } from '../src/utils/facebookVideoLogic.ts';

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method && req.method !== 'GET') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const rawSort = getQueryStringParam(req, 'sort');
  const sortMode: VideoSortMode =
    rawSort === 'popular' || rawSort === 'duration' ? rawSort : 'latest';

  try {
    const feed = await getServerlessFacebookFeed(sortMode);
    res.setHeader('Cache-Control', 's-maxage=45, stale-while-revalidate=120');
    sendJson(res, 200, feed);
  } catch {
    sendJson(res, 500, { ok: false, error: 'Unable to load church videos right now.' });
  }
}
