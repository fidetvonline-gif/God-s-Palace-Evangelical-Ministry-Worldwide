import { getQueryStringParam, sendJson, type ServerlessRequest, type ServerlessResponse } from '../_vercelTypes.ts';
import { getServerlessFacebookFeed } from '../_facebookSync.ts';
import type { VideoSortMode } from '../../src/utils/facebookVideoLogic.ts';

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method && req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const rawSort = getQueryStringParam(req, 'sort');
  const sortMode: VideoSortMode =
    rawSort === 'popular' || rawSort === 'duration' ? rawSort : 'latest';

  try {
    const feed = await getServerlessFacebookFeed(sortMode);
    sendJson(res, 200, feed);
  } catch {
    sendJson(res, 500, { ok: false, error: 'Unable to sync Facebook videos right now.' });
  }
}
