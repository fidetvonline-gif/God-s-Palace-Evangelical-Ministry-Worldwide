import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Compass,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  RotateCcw,
  Search,
} from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import {
  TRAVEL_MODE_OPTIONS,
  buildGoogleMapsDirectionsUrl,
  extractRouteSummary,
  formatLatLng,
  getGeolocationErrorMessage,
  isQuotaExceededError,
  type ChurchTravelMode,
  type ComputedRouteSummary,
  type LatLngLiteral,
} from '../utils/directionsLogic';
import { safeReadJsonResponse } from '../utils/httpJson';

const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

interface ResolvedChurchPlace {
  location: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
  placeId?: string;
}

type MapClickAction = 'gps' | 'pin';

interface ChurchDirectionsMapProps {
  compact?: boolean;
  branch?: 'nigeria' | 'canada';
}

export function ChurchDirectionsMap({
  compact = false,
  branch = 'nigeria',
}: ChurchDirectionsMapProps) {
  const envKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
  const [apiKey, setApiKey] = useState<string>(envKey);
  const [configLoaded, setConfigLoaded] = useState<boolean>(Boolean(envKey));

  const targetAddress =
    branch === 'canada'
      ? churchConfig.contact.canadaAddress
      : churchConfig.contact.fullAddress;

  useEffect(() => {
    if (envKey) {
      setApiKey(envKey);
      setConfigLoaded(true);
      return;
    }

    let active = true;
    fetch('/api/maps-config')
      .then((res) => safeReadJsonResponse<{ ok?: boolean; apiKey?: string }>(res))
      .then(({ ok, data }) => {
        if (!active) return;
        if (ok && data?.ok && typeof data.apiKey === 'string') {
          setApiKey(data.apiKey.trim());
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setConfigLoaded(true);
      });

    return () => {
      active = false;
    };
  }, [envKey]);

  const fallbackMapsUrl = useMemo(
    () =>
      buildGoogleMapsDirectionsUrl({
        destination: targetAddress,
        travelMode: 'DRIVING',
      }),
    [targetAddress],
  );

  if (!configLoaded) {
    return (
      <div className="rounded-lg border border-[#E4DFD5] bg-[#F8F6F1] p-8 flex items-center justify-center gap-3 text-sm text-[#57534E]">
        <Loader2 className="w-4 h-4 animate-spin text-[#162C4E]" aria-hidden="true" />
        <span>Loading interactive church map&hellip;</span>
      </div>
    );
  }

  if (!apiKey) {
    return (
      <div className="rounded-lg border border-[#E4DFD5] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#846338]">
            {branch === 'canada' ? 'Canada Church Office' : 'Nigeria Sanctuary Address'}
          </p>
          <p className="font-serif text-xl font-semibold text-[#171614]">
            {churchConfig.identity.name}
          </p>
          <p className="text-sm text-[#57534E]">{targetAddress}</p>
        </div>
        <a
          href={fallbackMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap shrink-0"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>Get Directions on Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['places', 'routes', 'marker']}
      language="en"
      region={branch === 'canada' ? 'CA' : 'NG'}
    >
      <ChurchDirectionsMapInner compact={compact} branch={branch} targetAddress={targetAddress} />
    </APIProvider>
  );
}

function ChurchDirectionsMapInner({
  compact,
  branch,
  targetAddress,
}: {
  compact: boolean;
  branch: 'nigeria' | 'canada';
  targetAddress: string;
}) {
  const map = useMap('church-directions-map');
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');

  const [churchMarkerRef, churchMarker] = useAdvancedMarkerRef();
  const [originMarkerRef, originMarker] = useAdvancedMarkerRef();

  const [churchPlace, setChurchPlace] = useState<ResolvedChurchPlace | null>(null);
  const [resolvingChurch, setResolvingChurch] = useState<boolean>(true);
  const [churchResolveError, setChurchResolveError] = useState<string>('');

  const [userOrigin, setUserOrigin] = useState<LatLngLiteral | null>(null);
  const [originLabel, setOriginLabel] = useState<string>('Your Location');
  const [clickAction, setClickAction] = useState<MapClickAction>('gps');
  const [travelMode, setTravelMode] = useState<ChurchTravelMode>('DRIVING');

  const [locatingUser, setLocatingUser] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string>('');

  const [landmarkQuery, setLandmarkQuery] = useState<string>('');
  const [searchingLandmark, setSearchingLandmark] = useState<boolean>(false);

  const [computingRoute, setComputingRoute] = useState<boolean>(false);
  const [routeError, setRouteError] = useState<string>('');
  const [routeSummary, setRouteSummary] = useState<ComputedRouteSummary | null>(null);
  const [activeInfoWindow, setActiveInfoWindow] = useState<'church' | 'origin' | null>(null);

  const polylinesRef = useRef<google.maps.Polyline[]>([]);

  const clearPolylines = useCallback(() => {
    for (const pl of polylinesRef.current) {
      pl.setMap(null);
    }
    polylinesRef.current = [];
  }, []);

  // Resolve God's Palace Evangelical Ministry Worldwide location dynamically via Google Places SDK
  // with server-side Geocoding API fallback if Places Text Search finds zero exact hits.
  useEffect(() => {
    if (!placesLib) return;
    let active = true;

    async function resolveChurch() {
      setResolvingChurch(true);
      setChurchResolveError('');
      setUserOrigin(null);
      setRouteSummary(null);

      const queries =
        branch === 'canada'
          ? ['15370 Danby Rd, Georgetown, ON L7G 0N2, Canada']
          : [
              "God's Palace Evangelical Ministry Worldwide, Federal Polytechnic Ukana Annex Campus Road, Ikot Anwa, Akwa Ibom, Nigeria",
              'Federal Polytechnic Ukana, Ukana Ikot Ntuen, Essien Udim, Akwa Ibom, Nigeria',
            ];

      try {
        for (const textQuery of queries) {
          const { places } = await placesLib!.Place.searchByText({
            textQuery,
            fields: ['displayName', 'formattedAddress', 'location', 'id'],
            language: 'en',
            region: branch === 'canada' ? 'CA' : 'NG',
          });

          const match = places?.find((p) => p.location);
          if (match?.location && active) {
            setChurchPlace({
              location: {
                lat: match.location.lat(),
                lng: match.location.lng(),
              },
              displayName:
                branch === 'canada'
                  ? `${churchConfig.identity.shortName} · Canada Church Office`
                  : match.displayName || churchConfig.identity.name,
              formattedAddress: match.formattedAddress || targetAddress,
              placeId: match.id,
            });
            setResolvingChurch(false);
            return;
          }
        }
      } catch (err) {
        if (isQuotaExceededError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }

      if (branch === 'nigeria') {
        try {
          const res = await fetch('/api/church-location');
          const parsed = await safeReadJsonResponse<{
            ok?: boolean;
            quotaExceeded?: boolean;
            location?: {
              lat?: number;
              lng?: number;
              formattedAddress?: string;
              placeId?: string;
            };
          }>(res);
          const data = parsed.data;
          if (!active) return;

          if (res.status === 429 || data?.quotaExceeded) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }

          if (
            parsed.ok &&
            data?.ok &&
            data.location &&
            typeof data.location.lat === 'number' &&
            typeof data.location.lng === 'number'
          ) {
            setChurchPlace({
              location: { lat: data.location.lat, lng: data.location.lng },
              displayName: churchConfig.identity.name,
              formattedAddress: data.location.formattedAddress || targetAddress,
              placeId: data.location.placeId,
            });
            setResolvingChurch(false);
            return;
          }
        } catch {
          // Ignore network error; handled below
        }
      }

      if (active) {
        setChurchResolveError(
          'Unable to display the interactive map right now. You can still launch direct turn-by-turn navigation in Google Maps below.',
        );
        setResolvingChurch(false);
      }
    }

    void resolveChurch();
    return () => {
      active = false;
    };
  }, [placesLib, branch, targetAddress]);

  // Trigger browser GPS lookup to pick the visitor's real-time location
  const requestDeviceLocation = useCallback(() => {
    setLocationError('');
    setRouteError('');

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationError(
        'Geolocation is not supported on this browser. Switch to "Drop Start Pin on Map" or search your town/landmark below.',
      );
      setClickAction('pin');
      return;
    }

    setLocatingUser(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords: LatLngLiteral = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserOrigin(coords);
        setOriginLabel(`Your Current Location (${formatLatLng(coords)})`);
        setLocatingUser(false);
      },
      (err) => {
        setLocatingUser(false);
        setLocationError(getGeolocationErrorMessage(err.code));
        setClickAction('pin');
      },
      {
        enableHighAccuracy: true,
        timeout: 12_000,
        maximumAge: 60_000,
      },
    );
  }, []);

  // Clicking on the Google Map either picks the person's GPS location (default)
  // or drops a custom start pin on the clicked coordinates when in pin mode.
  const handleMapClick = useCallback(
    (event: { detail?: { latLng?: LatLngLiteral | null } }) => {
      if (clickAction === 'gps' && !userOrigin) {
        requestDeviceLocation();
        return;
      }

      const clickedLatLng = event.detail?.latLng;
      if (clickedLatLng && typeof clickedLatLng.lat === 'number' && typeof clickedLatLng.lng === 'number') {
        setLocationError('');
        setRouteError('');
        setUserOrigin(clickedLatLng);
        setOriginLabel(`Selected Start Point (${formatLatLng(clickedLatLng)})`);
      }
    },
    [clickAction, userOrigin, requestDeviceLocation],
  );

  // Search starting town or landmark using Places SDK searchByText
  const handleLandmarkSearch = async (e: FormEvent) => {
    e.preventDefault();
    const query = landmarkQuery.trim();
    if (!query || !placesLib) return;

    setSearchingLandmark(true);
    setLocationError('');
    setRouteError('');

    try {
      const { places } = await placesLib.Place.searchByText({
        textQuery: `${query}, Nigeria`,
        fields: ['displayName', 'formattedAddress', 'location'],
        language: 'en',
        region: 'NG',
      });

      const match = places?.find((p) => p.location);
      if (match?.location) {
        const coords = {
          lat: match.location.lat(),
          lng: match.location.lng(),
        };
        setUserOrigin(coords);
        setOriginLabel(match.displayName || match.formattedAddress || query);
      } else {
        setLocationError(
          `Could not find "${query}". Try a nearby town or landmark (e.g. Ikot Ekpene, Uyo, Abak) or click directly on the map.`,
        );
      }
    } catch (err) {
      if (isQuotaExceededError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setLocationError('Could not look up that starting point right now. Please try clicking on the map.');
    } finally {
      setSearchingLandmark(false);
    }
  };

  // Compute live route from userOrigin -> churchPlace using Maps JS SDK Route.computeRoutes()
  useEffect(() => {
    if (!routesLib || !map || !userOrigin || !churchPlace) {
      clearPolylines();
      setRouteSummary(null);
      return;
    }

    let cancelled = false;

    async function computeChurchRoute() {
      setComputingRoute(true);
      setRouteError('');
      clearPolylines();

      try {
        const response = await routesLib!.Route.computeRoutes({
          origin: userOrigin!,
          destination: churchPlace!.location,
          travelMode,
          fields: [
            'path',
            'distanceMeters',
            'durationMillis',
            'staticDurationMillis',
            'viewport',
            'legs',
            'localizedValues',
            'warnings',
          ],
          language: 'en',
          region: 'NG',
          internalUsageAttributionIds: ATTRIBUTION_IDS,
        });

        if (cancelled) return;

        const primaryRoute = response.routes?.[0];
        if (!primaryRoute) {
          setRouteSummary(null);
          setRouteError(
            'No route could be computed for that travel mode. Try switching to Driving or opening turn-by-turn navigation in Google Maps.',
          );
          setComputingRoute(false);
          return;
        }

        const polylines = primaryRoute.createPolylines();
        for (const polyline of polylines) {
          polyline.setOptions({
            strokeColor: '#162C4E',
            strokeWeight: 5,
            strokeOpacity: 0.92,
            map: map!,
          });
        }
        polylinesRef.current = polylines;

        if (primaryRoute.viewport) {
          map!.fitBounds(primaryRoute.viewport, { top: 52, right: 44, bottom: 52, left: 44 });
        } else {
          const bounds = new google.maps.LatLngBounds();
          bounds.extend(userOrigin!);
          bounds.extend(churchPlace!.location);
          map!.fitBounds(bounds, { top: 52, right: 44, bottom: 52, left: 44 });
        }

        setRouteSummary(extractRouteSummary(primaryRoute));
      } catch (err) {
        if (cancelled) return;
        if (isQuotaExceededError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setRouteSummary(null);
        setRouteError(
          'Could not calculate that route on the embedded map. Use the "Open Turn-by-Turn Navigation" button below to launch Google Maps directly.',
        );
      } finally {
        if (!cancelled) {
          setComputingRoute(false);
        }
      }
    }

    void computeChurchRoute();
    return () => {
      cancelled = true;
      clearPolylines();
    };
  }, [routesLib, map, userOrigin, churchPlace, travelMode, clearPolylines]);

  const handleResetRoute = () => {
    clearPolylines();
    setUserOrigin(null);
    setRouteSummary(null);
    setLocationError('');
    setRouteError('');
    setClickAction('gps');
    setActiveInfoWindow('church');
    if (map && churchPlace) {
      map.panTo(churchPlace.location);
      map.setZoom(15);
    }
  };

  const externalDirectionsUrl = useMemo(
    () =>
      buildGoogleMapsDirectionsUrl({
        origin: userOrigin,
        destination: churchPlace ? churchPlace.location : targetAddress,
        destinationPlaceId: churchPlace?.placeId,
        travelMode,
      }),
    [userOrigin, churchPlace, targetAddress, travelMode],
  );

  if (resolvingChurch) {
    return (
      <div className="rounded-lg border border-[#E4DFD5] bg-[#F8F6F1] h-[360px] flex flex-col items-center justify-center gap-3 text-sm text-[#57534E]">
        <Loader2 className="w-5 h-5 animate-spin text-[#162C4E]" aria-hidden="true" />
        <span>Locating {churchConfig.identity.name} on Google Maps&hellip;</span>
      </div>
    );
  }

  if (!churchPlace || churchResolveError) {
    return (
      <div className="rounded-lg border border-[#E4DFD5] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#846338]">
            {branch === 'canada' ? 'Canada Church Office' : 'Sanctuary Directions'}
          </p>
          <p className="font-serif text-xl font-semibold text-[#171614]">
            {churchConfig.identity.name}
          </p>
          <p className="text-sm text-[#57534E]">{targetAddress}</p>
          {churchResolveError && (
            <p className="text-xs text-[#78716C] pt-1">{churchResolveError}</p>
          )}
        </div>
        <a
          href={externalDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap shrink-0"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>Open Turn-by-Turn Navigation</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Action Toolbar */}
      <div className="bg-[#F8F6F1] border border-[#E4DFD5] rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={requestDeviceLocation}
              disabled={locatingUser}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#162C4E] rounded-lg hover:bg-[#0F203A] disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              {locatingUser ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Navigation className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {locatingUser
                  ? 'Detecting Your Location…'
                  : 'Pick My Location & Get Directions'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setClickAction((prev) => (prev === 'pin' ? 'gps' : 'pin'))}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                clickAction === 'pin'
                  ? 'bg-[#14532D] text-white border-[#14532D]'
                  : 'bg-white text-[#171614] border-[#D6CFC3] hover:border-[#162C4E]'
              }`}
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>
                {clickAction === 'pin' ? 'Tap Map to Set Start Pin (Active)' : 'Drop Start Pin on Map'}
              </span>
            </button>

            {userOrigin && (
              <button
                type="button"
                onClick={handleResetRoute}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#57534E] bg-white border border-[#E4DFD5] rounded-lg hover:text-[#171614] hover:border-[#162C4E] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear Route</span>
              </button>
            )}
          </div>

          {/* Search Starting Landmark */}
          <form onSubmit={handleLandmarkSearch} className="flex items-center gap-2 w-full lg:w-auto">
            <label htmlFor="church-origin-search" className="sr-only">
              Search your starting town or landmark
            </label>
            <div className="relative flex-1 lg:w-64">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="church-origin-search"
                type="text"
                value={landmarkQuery}
                onChange={(e) => setLandmarkQuery(e.target.value)}
                placeholder="Starting town (e.g. Ikot Ekpene)"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#D6CFC3] rounded-lg text-[#171614] placeholder:text-[#78716C] focus:outline-none focus:border-[#162C4E]"
              />
            </div>
            <button
              type="submit"
              disabled={searchingLandmark || !landmarkQuery.trim()}
              className="px-3.5 py-2 text-sm font-medium text-[#162C4E] bg-white border border-[#162C4E] rounded-lg hover:bg-[#162C4E] hover:text-white disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              {searchingLandmark ? 'Finding…' : 'Route'}
            </button>
          </form>
        </div>

        {/* Mode & Guidance Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#E4DFD5]">
          <p className="text-xs text-[#57534E]">
            {clickAction === 'pin'
              ? 'Click or tap anywhere on the map below to set your starting point and calculate directions to the sanctuary.'
              : userOrigin
                ? 'Click anywhere on the map to adjust your starting point, or switch travel mode on the right.'
                : 'Click the map below or press "Pick My Location & Get Directions" to detect where you are and draw the route to church.'}
          </p>

          <div
            role="group"
            aria-label="Travel mode"
            className="inline-flex items-center rounded-lg border border-[#E4DFD5] bg-white p-0.5 self-start sm:self-auto shrink-0"
          >
            {TRAVEL_MODE_OPTIONS.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setTravelMode(mode.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  travelMode === mode.id
                    ? 'bg-[#162C4E] text-white'
                    : 'text-[#57534E] hover:text-[#171614]'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {(locationError || routeError) && (
          <div
            role="status"
            className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-900"
          >
            {locationError || routeError}
          </div>
        )}
      </div>

      {/* Map + Live Route Directions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className={userOrigin ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <div
            className={`relative w-full overflow-hidden rounded-lg border border-[#E4DFD5] bg-[#EFECE5] ${
              compact ? 'h-[360px] sm:h-[400px]' : 'h-[380px] sm:h-[450px]'
            }`}
          >
            <GoogleMap
              id="church-directions-map"
              mapId="DEMO_MAP_ID"
              defaultCenter={churchPlace.location}
              defaultZoom={15}
              gestureHandling="greedy"
              internalUsageAttributionIds={ATTRIBUTION_IDS}
              onClick={handleMapClick}
              className="w-full h-full"
            >
              {/* Church Sanctuary Marker */}
              <AdvancedMarker
                ref={churchMarkerRef}
                position={churchPlace.location}
                title={churchConfig.identity.name}
                onClick={() => setActiveInfoWindow('church')}
              >
                <Pin
                  background="#162C4E"
                  borderColor="#0A172B"
                  glyphColor="#F8F6F1"
                />
              </AdvancedMarker>

              {/* Visitor Starting Location Marker */}
              {userOrigin && (
                <AdvancedMarker
                  ref={originMarkerRef}
                  position={userOrigin}
                  title={originLabel}
                  onClick={() => setActiveInfoWindow('origin')}
                >
                  <Pin
                    background="#14532D"
                    borderColor="#0A331A"
                    glyphColor="#FFFFFF"
                  />
                </AdvancedMarker>
              )}

              {activeInfoWindow === 'church' && churchMarker && (
                <InfoWindow
                  anchor={churchMarker}
                  onCloseClick={() => setActiveInfoWindow(null)}
                >
                  <div className="max-w-[230px] p-0.5 text-xs text-[#171614]">
                    <p className="font-semibold text-[#162C4E]">{churchPlace.displayName}</p>
                    <p className="mt-1 text-[#57534E] leading-snug">{targetAddress}</p>
                    {!userOrigin && (
                      <button
                        type="button"
                        onClick={requestDeviceLocation}
                        className="mt-2 inline-flex items-center gap-1 font-medium text-[#162C4E] underline"
                      >
                        Get directions from my location
                      </button>
                    )}
                  </div>
                </InfoWindow>
              )}

              {activeInfoWindow === 'origin' && userOrigin && originMarker && (
                <InfoWindow
                  anchor={originMarker}
                  onCloseClick={() => setActiveInfoWindow(null)}
                >
                  <div className="max-w-[210px] p-0.5 text-xs text-[#171614]">
                    <p className="font-semibold text-[#14532D]">Starting Point</p>
                    <p className="mt-1 text-[#57534E] leading-snug">{originLabel}</p>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>

            {/* Quick Click-Overlay Banner before location is picked (kept clear of Google attribution corners) */}
            {!userOrigin && (
              <div className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] sm:w-auto flex justify-center">
                <button
                  type="button"
                  onClick={requestDeviceLocation}
                  className="pointer-events-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/95 backdrop-blur border border-[#D6CFC3] shadow-md text-xs sm:text-sm font-medium text-[#162C4E] hover:bg-[#162C4E] hover:text-white transition-colors whitespace-nowrap"
                >
                  <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Tap map or click here to pick your location</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Turn-by-Turn Route Summary Panel */}
        {userOrigin && (
          <div className="lg:col-span-5 bg-[#F8F6F1] border border-[#E4DFD5] rounded-lg p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#846338]">
                  Live Route to Church
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#171614] mt-0.5">
                  {computingRoute
                    ? 'Calculating Route…'
                    : routeSummary
                      ? `${routeSummary.durationText} · ${routeSummary.distanceText}`
                      : 'Route Ready'}
                </h3>
                <p className="text-xs text-[#57534E] mt-1">
                  From <span className="font-medium text-[#171614]">{originLabel}</span> to{' '}
                  <span className="font-medium text-[#171614]">{churchConfig.identity.shortName}</span>
                </p>
              </div>

              {computingRoute && (
                <Loader2 className="w-5 h-5 animate-spin text-[#162C4E] shrink-0" aria-hidden="true" />
              )}
            </div>

            {routeSummary && (
              <div className="grid grid-cols-2 gap-3 tabular-nums">
                <div className="rounded-lg bg-white border border-[#E4DFD5] p-3">
                  <p className="text-[11px] uppercase tracking-wider text-[#78716C]">Estimated Time</p>
                  <p className="font-serif text-lg font-semibold text-[#162C4E] mt-0.5">
                    {routeSummary.durationText}
                  </p>
                </div>
                <div className="rounded-lg bg-white border border-[#E4DFD5] p-3">
                  <p className="text-[11px] uppercase tracking-wider text-[#78716C]">Total Distance</p>
                  <p className="font-serif text-lg font-semibold text-[#171614] mt-0.5">
                    {routeSummary.distanceText}
                  </p>
                </div>
              </div>
            )}

            {routeSummary && routeSummary.steps.length > 0 && (
              <div className="border-t border-[#E4DFD5] pt-3">
                <p className="text-xs font-medium uppercase tracking-wider text-[#846338] mb-2">
                  Turn-by-Turn Directions ({routeSummary.steps.length} steps)
                </p>
                <ol className="max-h-[210px] overflow-y-auto pr-1 space-y-2 text-xs text-[#57534E]">
                  {routeSummary.steps.map((step) => (
                    <li
                      key={step.index}
                      className="rounded-lg bg-white border border-[#E4DFD5] px-3 py-2 flex items-start gap-2.5"
                    >
                      <span className="w-5 h-5 rounded bg-[#EFECE5] text-[#162C4E] font-semibold flex items-center justify-center shrink-0 tabular-nums">
                        {step.index}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[#171614] leading-snug">{step.instruction}</p>
                        {(step.distanceText || step.durationText) && (
                          <p className="text-[11px] text-[#78716C] mt-0.5 tabular-nums">
                            {[step.distanceText, step.durationText].filter(Boolean).join(' · ')}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="pt-2 border-t border-[#E4DFD5] flex flex-wrap items-center gap-3">
              <a
                href={externalDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#14532D] rounded-lg hover:bg-[#0E3D21] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Open Turn-by-Turn Navigation</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
