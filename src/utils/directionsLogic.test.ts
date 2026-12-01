import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsDirectionsUrl,
  extractRouteSummary,
  formatDistanceMeters,
  formatDurationMillis,
  getGeolocationErrorMessage,
  isQuotaExceededError,
} from './directionsLogic.ts';

test('formatDistanceMeters formats meters and kilometers cleanly', () => {
  assert.equal(formatDistanceMeters(450), '450 m');
  assert.equal(formatDistanceMeters(1850), '1.9 km');
  assert.equal(formatDistanceMeters(124300), '124 km');
  assert.equal(formatDistanceMeters(-5), '—');
});

test('formatDurationMillis formats minutes and hours cleanly', () => {
  assert.equal(formatDurationMillis(45_000), '1 min');
  assert.equal(formatDurationMillis(15 * 60_000), '15 min');
  assert.equal(formatDurationMillis(90 * 60_000), '1 hr 30 min');
  assert.equal(formatDurationMillis(120 * 60_000), '2 hr');
  assert.equal(formatDurationMillis(0), '—');
});

test('buildGoogleMapsDirectionsUrl constructs official Google Maps dir URL', () => {
  const url = buildGoogleMapsDirectionsUrl({
    origin: { lat: 5.1234, lng: 7.5678 },
    destination: { lat: 5.0511, lng: 7.6422 },
    destinationPlaceId: 'ChIJ_example_123',
    travelMode: 'DRIVING',
  });
  const parsed = new URL(url);
  assert.equal(parsed.origin + parsed.pathname, 'https://www.google.com/maps/dir/');
  assert.equal(parsed.searchParams.get('api'), '1');
  assert.equal(parsed.searchParams.get('origin'), '5.1234,7.5678');
  assert.equal(parsed.searchParams.get('destination'), '5.0511,7.6422');
  assert.equal(parsed.searchParams.get('destination_place_id'), 'ChIJ_example_123');
  assert.equal(parsed.searchParams.get('travelmode'), 'driving');
});

test('getGeolocationErrorMessage returns helpful fallback messages', () => {
  assert.match(getGeolocationErrorMessage(1), /permission was denied/i);
  assert.match(getGeolocationErrorMessage(2), /could not be determined/i);
  assert.match(getGeolocationErrorMessage(3), /timed out/i);
  assert.match(getGeolocationErrorMessage(99), /drop a start pin/i);
});

test('isQuotaExceededError detects Maps Demo Key quota errors', () => {
  assert.equal(isQuotaExceededError(new Error('OverQuotaMapError on Google Maps')), true);
  assert.equal(isQuotaExceededError({ code: 'RESOURCE_EXHAUSTED' }), true);
  assert.equal(isQuotaExceededError({ status: 429 }), true);
  assert.equal(isQuotaExceededError(new Error('Network timeout')), false);
});

test('extractRouteSummary maps legs, steps, localized values, and warnings', () => {
  const summary = extractRouteSummary({
    description: 'Ukana Ikot Ntuen Rd',
    distanceMeters: 6400,
    durationMillis: 780_000,
    localizedValues: { distance: '6.4 km', duration: '13 mins' },
    warnings: ['Verify local road access'],
    legs: [
      {
        steps: [
          {
            instructions: 'Head north toward Federal Polytechnic Rd',
            maneuver: 'DEPART',
            distanceMeters: 800,
            staticDurationMillis: 120_000,
          },
          {
            instructions: 'Turn right onto Campus Annex Rd',
            maneuver: 'TURN_RIGHT',
            localizedValues: { distance: '5.6 km', staticDuration: '11 mins' },
          },
        ],
      },
    ],
  });

  assert.equal(summary.distanceMeters, 6400);
  assert.equal(summary.distanceText, '6.4 km');
  assert.equal(summary.durationText, '13 mins');
  assert.equal(summary.summaryLabel, 'Ukana Ikot Ntuen Rd');
  assert.equal(summary.warnings.length, 1);
  assert.equal(summary.steps.length, 2);
  assert.equal(summary.steps[0].index, 1);
  assert.equal(summary.steps[0].distanceText, '800 m');
  assert.equal(summary.steps[1].instruction, 'Turn right onto Campus Annex Rd');
  assert.equal(summary.steps[1].durationText, '11 mins');
});
