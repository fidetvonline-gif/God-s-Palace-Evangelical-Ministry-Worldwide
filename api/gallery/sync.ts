import {
  getQueryStringParam,
  sendJson,
  type ServerlessRequest,
  type ServerlessResponse,
} from '../_vercelTypes.js';
import { getServerlessFacebookGalleryFeed } from '../_facebookGallerySync.js';
import type { GallerySortMode } from '../../src/utils/facebookGalleryLogic.js';

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method && req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const rawSort = getQueryStringParam(req, 'sort');
  const sortMode: GallerySortMode = rawSort === 'popular' ? 'popular' : 'latest';

  try {
    const feed = await getServerlessFacebookGalleryFeed(sortMode);
    sendJson(res, 200, feed);
  } catch {
    sendJson(res, 500, { ok: false, error: 'Unable to sync Facebook gallery photos right now.' });
  }
}
