import { sendJson, type ServerlessRequest, type ServerlessResponse } from './_vercelTypes.ts';

export default async function handler(_req: ServerlessRequest, res: ServerlessResponse) {
  const apiKey = (
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();
  sendJson(res, 200, { ok: true, apiKey });
}
