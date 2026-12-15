import { useEffect, useState } from 'react';
import { feature } from 'topojson-client';
import type { FeatureCollection, Feature, MultiPolygon, Polygon } from 'geojson';

let cache: Feature<MultiPolygon | Polygon> | null = null;
let countriesCache: FeatureCollection | null = null;

export function useLand() {
  const [land, setLand] = useState<Feature<MultiPolygon | Polygon> | null>(cache);
  useEffect(() => {
    if (cache) return;
    import('world-atlas/land-110m.json').then((m: any) => {
      const topo = m.default ?? m;
      cache = feature(topo, topo.objects.land) as any;
      setLand(cache);
    });
  }, []);
  return land;
}

export function useCountries() {
  const [c, setC] = useState<FeatureCollection | null>(countriesCache);
  useEffect(() => {
    if (countriesCache) return;
    import('world-atlas/countries-110m.json').then((m: any) => {
      const topo = m.default ?? m;
      countriesCache = feature(topo, topo.objects.countries) as any;
      setC(countriesCache);
    });
  }, []);
  return c;
}

/** Koordinatani kitobdagi kabi yozish: 41° sh.k., 69° sh.u. */
export function fmtLat(lat: number) {
  const v = Math.round(Math.abs(lat));
  return v === 0 ? '0°' : `${v}° ${lat > 0 ? 'sh.k.' : 'j.k.'}`;
}
export function fmtLon(lon: number) {
  const v = Math.round(Math.abs(lon));
  return v === 0 || v === 180 ? `${v}°` : `${v}° ${lon > 0 ? 'sh.u.' : 'g‘.u.'}`;
}

/** Kitobdagi shaharlar (2.2 va 2.4 mavzulari) */
export const BOOK_CITIES = [
  { name: 'Toshkent', lat: 41, lon: 69 },
  { name: 'London', lat: 51, lon: 0 },
  { name: 'Kanberra', lat: -35, lon: 149 },
  { name: 'Rio-de-Janeyro', lat: -23, lon: -43 },
  { name: 'Nyu-York', lat: 41, lon: -74 },
  { name: 'Pekin', lat: 40, lon: 116 },
  { name: 'Sidney', lat: -34, lon: 151 },
  { name: 'Buenos-Ayres', lat: -35, lon: -58 },
  { name: 'Kito', lat: 0, lon: -78 },
  { name: 'Parij', lat: 49, lon: 2 },
  { name: 'Qohira', lat: 30, lon: 31 },
];

/** Materik / okeanni taxminiy aniqlash (o‘yin va laboratoriya uchun) */
export function continentOf(lat: number, lon: number): string {
  if (lat < -60) return 'Antarktida';
  if (lon < -25) return lat < 12.5 && lon > -80.5 ? 'Janubiy Amerika' : 'Shimoliy Amerika';
  if (lon >= 110 && lon <= 156 && lat <= -10 && lat >= -45) return 'Avstraliya';
  const arabia = lon >= 34.5 && lat >= 12.5;
  if (lon >= -20 && lon <= 52 && lat <= 37.5 && !arabia && !(lat > 31 && lon > 32)) return 'Afrika';
  return 'Yevrosiyo';
}

export function oceanOf(lat: number, lon: number): string {
  if (lat >= 66) return 'Shimoliy Muz okeani';
  if (lon >= 20 && lon <= 147 && lat <= 30 && !(lon > 100 && lat > 0)) return 'Hind okeani';
  if (lon > -70 && lon < 20) return 'Atlantika okeani';
  if (lat > 17 && lon > -98 && lon <= -70) return 'Atlantika okeani';
  return 'Tinch okeani';
}

export function haversineKm(a: [number, number], b: [number, number]) {
  const R = 6371, toR = Math.PI / 180;
  const dLat = (b[1] - a[1]) * toR, dLon = (b[0] - a[0]) * toR;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * toR) * Math.cos(b[1] * toR) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
