/**
 * COVERAGE AREA
 * -------------
 * NOTE: Greater Chicago is only an EXAMPLE. Replace the center, zoom,
 * polygon points, and suburb list below with your own service area.
 *
 * - `mapCenter` / `mapZoom`: where the map opens.
 * - `serviceAreaPolygon`: the shaded region drawn on the map ([lat, lng] pairs).
 * - `suburbs`: markers on the map AND the checklist beside it.
 *
 * Tip: find coordinates by right-clicking a spot on https://openstreetmap.org.
 */

import type { LatLngExpression, LatLngTuple } from 'leaflet';

export const mapCenter: LatLngExpression = [41.85, -87.85];
export const mapZoom = 9;

// Rough boundary around the Greater Chicago service area.
export const serviceAreaPolygon: LatLngTuple[] = [
  [42.15, -88.3],
  [42.15, -87.55],
  [41.6, -87.5],
  [41.55, -88.2],
  [41.85, -88.35],
];

export interface Suburb {
  name: string;
  position: LatLngTuple;
}

export const suburbs: Suburb[] = [
  { name: 'Evanston', position: [42.045, -87.688] },
  { name: 'Skokie', position: [42.034, -87.74] },
  { name: 'Oak Park', position: [41.885, -87.784] },
  { name: 'Berwyn', position: [41.85, -87.793] },
  { name: 'Elmhurst', position: [41.899, -87.94] },
  { name: 'Naperville', position: [41.785, -88.147] },
  { name: 'Downers Grove', position: [41.808, -88.011] },
  { name: 'Wheaton', position: [41.866, -88.107] },
  { name: 'Schaumburg', position: [42.034, -88.083] },
  { name: 'Arlington Heights', position: [42.088, -87.98] },
  { name: 'Des Plaines', position: [42.033, -87.883] },
  { name: 'Orland Park', position: [41.63, -87.854] },
];
