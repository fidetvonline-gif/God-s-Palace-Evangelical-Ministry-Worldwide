import { sendJson, type ServerlessRequest, type ServerlessResponse } from './_vercelTypes.ts';

export default async function handler(_req: ServerlessRequest, res: ServerlessResponse) {
  const apiKey = (
    process.env.GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();

  if (!apiKey) {
    sendJson(res, 404, { ok: false, error: 'Google Maps API key is not configured.' });
    return;
  }

  const queries = [
    "God's Palace Evangelical Ministry Worldwide, Federal Polytechnic Ukana Annex Campus Road, Ikot Anwa, Akwa Ibom, Nigeria",
    'Federal Polytechnic Ukana, Ukana Ikot Ntuen, Essien Udim, Akwa Ibom, Nigeria',
  ];

  try {
    for (const query of queries) {
      const geocodeUrl = new URL('https://maps.googleapis.com/maps/api/geocode/json');
      geocodeUrl.searchParams.set('address', query);
      geocodeUrl.searchParams.set('region', 'ng');
      geocodeUrl.searchParams.set('key', apiKey);

      const resp = await fetch(geocodeUrl.toString(), {
        signal: AbortSignal.timeout(7_000),
      });
      const data = (await resp.json()) as {
        status?: string;
        error_message?: string;
        results?: Array<{
          place_id?: string;
          formatted_address?: string;
          geometry?: { location?: { lat?: number; lng?: number } };
        }>;
      };

      if (data.status === 'OVER_QUERY_LIMIT' || resp.status === 429) {
        sendJson(res, 429, {
          ok: false,
          quotaExceeded: true,
          error: data.error_message || 'OVER_QUERY_LIMIT',
        });
        return;
      }

      const first = data.results?.[0];
      const loc = first?.geometry?.location;
      if (
        data.status === 'OK' &&
        loc &&
        typeof loc.lat === 'number' &&
        typeof loc.lng === 'number'
      ) {
        sendJson(res, 200, {
          ok: true,
          location: {
            lat: loc.lat,
            lng: loc.lng,
            formattedAddress: first?.formatted_address || query,
            placeId: first?.place_id,
          },
        });
        return;
      }
    }

    sendJson(res, 404, { ok: false, error: 'Unable to resolve church coordinates.' });
  } catch {
    sendJson(res, 502, { ok: false, error: 'Failed to reach Google Geocoding service.' });
  }
}
