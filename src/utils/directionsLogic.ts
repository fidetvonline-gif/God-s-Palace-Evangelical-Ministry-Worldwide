export type ChurchTravelMode = 'DRIVING' | 'WALKING' | 'TWO_WHEELER' | 'TRANSIT';

export interface LatLngLiteral {
  lat: number;
  lng: number;
}

export interface RouteStepSummary {
  index: number;
  instruction: string;
  maneuver: string;
  distanceText: string;
  durationText: string;
}

export interface ComputedRouteSummary {
  distanceMeters: number;
  distanceText: string;
  durationMillis: number;
  durationText: string;
  summaryLabel: string;
  steps: RouteStepSummary[];
  warnings: string[];
}

export const TRAVEL_MODE_OPTIONS: Array<{
  id: ChurchTravelMode;
  label: string;
  mapsDirMode: 'driving' | 'walking' | 'bicycling' | 'transit';
}> = [
  { id: 'DRIVING', label: 'Driving', mapsDirMode: 'driving' },
  { id: 'WALKING', label: 'Walking', mapsDirMode: 'walking' },
  { id: 'TWO_WHEELER', label: 'Motorcycle', mapsDirMode: 'driving' },
  { id: 'TRANSIT', label: 'Transit', mapsDirMode: 'transit' },
];

export function formatDistanceMeters(meters: number): string {
  if (!Number.isFinite(meters) || meters < 0) return '—';
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }
  const km = meters / 1000;
  return km >= 100 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`;
}

export function formatDurationMillis(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return '—';
  const totalMinutes = Math.max(1, Math.round(ms / 60_000));
  if (totalMinutes < 60) {
    return `${totalMinutes} min`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} hr ${mins} min` : `${hours} hr`;
}

export function formatLatLng(coord: LatLngLiteral): string {
  return `${coord.lat.toFixed(5)}, ${coord.lng.toFixed(5)}`;
}

export function buildGoogleMapsDirectionsUrl(params: {
  origin?: LatLngLiteral | string | null;
  destination: LatLngLiteral | string;
  destinationPlaceId?: string | null;
  travelMode?: ChurchTravelMode;
}): string {
  const url = new URL('https://www.google.com/maps/dir/');
  url.searchParams.set('api', '1');

  if (params.origin) {
    if (typeof params.origin === 'string') {
      const trimmed = params.origin.trim();
      if (trimmed) {
        url.searchParams.set('origin', trimmed);
      }
    } else {
      url.searchParams.set('origin', `${params.origin.lat},${params.origin.lng}`);
    }
  }

  if (typeof params.destination === 'string') {
    url.searchParams.set('destination', params.destination);
  } else {
    url.searchParams.set('destination', `${params.destination.lat},${params.destination.lng}`);
  }

  if (params.destinationPlaceId && params.destinationPlaceId.trim()) {
    url.searchParams.set('destination_place_id', params.destinationPlaceId.trim());
  }

  const matchedMode = TRAVEL_MODE_OPTIONS.find((m) => m.id === params.travelMode);
  url.searchParams.set('travelmode', matchedMode ? matchedMode.mapsDirMode : 'driving');

  return url.toString();
}

export function getGeolocationErrorMessage(code: number): string {
  switch (code) {
    case 1:
      return 'Location permission was denied. You can allow location access in your browser, search your town/landmark below, or switch to "Drop Start Pin on Map" and click anywhere on the map.';
    case 2:
      return 'Your current GPS position could not be determined right now. Please search your starting town/landmark or switch to "Drop Start Pin on Map".';
    case 3:
      return 'Location lookup timed out. Please try again, or switch to "Drop Start Pin on Map" and click your starting area.';
    default:
      return 'We could not access your device location automatically. Please search your starting area or drop a start pin on the map.';
  }
}

export function isQuotaExceededError(err: unknown): boolean {
  const msg =
    typeof err === 'string'
      ? err
      : err && typeof err === 'object' && 'message' in err
        ? String((err as { message?: unknown }).message ?? '')
        : String(err ?? '');
  const code =
    err && typeof err === 'object' && 'code' in err
      ? String((err as { code?: unknown }).code ?? '')
      : '';
  const status =
    err && typeof err === 'object' && 'status' in err
      ? Number((err as { status?: unknown }).status)
      : 0;

  return (
    status === 429 ||
    /OverQuotaMapError|QuotaExceeded|RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT/i.test(`${msg} ${code}`)
  );
}

interface RawStep {
  instructions?: string | null;
  maneuver?: string | null;
  distanceMeters?: number;
  staticDurationMillis?: number | null;
  localizedValues?: {
    distance?: string | null;
    staticDuration?: string | null;
  } | null;
}

interface RawLeg {
  steps?: RawStep[];
}

interface RawRoute {
  description?: string | null;
  distanceMeters?: number;
  durationMillis?: number | null;
  staticDurationMillis?: number | null;
  localizedValues?: {
    distance?: string | null;
    duration?: string | null;
    staticDuration?: string | null;
  } | null;
  legs?: RawLeg[];
  warnings?: string[];
}

export function extractRouteSummary(route: unknown): ComputedRouteSummary {
  const raw = (route && typeof route === 'object' ? route : {}) as RawRoute;
  const distanceMeters = typeof raw.distanceMeters === 'number' ? raw.distanceMeters : 0;
  const durationMillis =
    typeof raw.durationMillis === 'number' && Number.isFinite(raw.durationMillis)
      ? raw.durationMillis
      : typeof raw.staticDurationMillis === 'number' && Number.isFinite(raw.staticDurationMillis)
        ? raw.staticDurationMillis
        : 0;

  const distanceText =
    raw.localizedValues?.distance?.trim() || formatDistanceMeters(distanceMeters);
  const durationText =
    raw.localizedValues?.duration?.trim() ||
    raw.localizedValues?.staticDuration?.trim() ||
    formatDurationMillis(durationMillis);

  const steps: RouteStepSummary[] = [];
  const legs = Array.isArray(raw.legs) ? raw.legs : [];
  let counter = 1;

  for (const leg of legs) {
    const legSteps = Array.isArray(leg?.steps) ? leg.steps : [];
    for (const step of legSteps) {
      const instruction = (step?.instructions || '').trim() || 'Continue along the route';
      const stepDistance =
        step?.localizedValues?.distance?.trim() ||
        (typeof step?.distanceMeters === 'number'
          ? formatDistanceMeters(step.distanceMeters)
          : '');
      const stepDuration =
        step?.localizedValues?.staticDuration?.trim() ||
        (typeof step?.staticDurationMillis === 'number'
          ? formatDurationMillis(step.staticDurationMillis)
          : '');

      steps.push({
        index: counter++,
        instruction,
        maneuver: (step?.maneuver || '').trim(),
        distanceText: stepDistance,
        durationText: stepDuration,
      });
    }
  }

  return {
    distanceMeters,
    distanceText,
    durationMillis,
    durationText,
    summaryLabel: (raw.description || '').trim(),
    steps,
    warnings: Array.isArray(raw.warnings)
      ? raw.warnings.filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
      : [],
  };
}
