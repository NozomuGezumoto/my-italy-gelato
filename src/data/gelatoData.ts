// ============================================
// Italy Gelato Data Loader
// Loads gelato shop locations for map pins
// ============================================

import { GelatoGeoJSON, GelatoFeature, GelatoPin } from '../types';
import { CustomGelateria } from '../store/useStore';

import italyGelatoData from './italy_gelato.json';

// イタリアの地域おおよその座標範囲（境界判定用）
const REGION_BOUNDS: { [key: string]: [number, number, number, number] } = {
  'Lazio': [41.2, 42.8, 11.4, 14.0],
  'Lombardia': [44.7, 46.5, 8.5, 11.6],
  'Campania': [40.0, 41.4, 13.9, 16.2],
  'Sicilia': [36.6, 38.3, 12.4, 15.7],
  'Veneto': [44.8, 46.7, 10.9, 13.1],
  'Emilia-Romagna': [43.8, 45.2, 9.2, 12.8],
  'Piemonte': [44.1, 46.5, 6.6, 8.9],
  'Puglia': [39.8, 42.0, 15.4, 18.6],
  'Toscana': [42.2, 44.5, 9.7, 12.4],
  'Sardegna': [38.8, 41.3, 8.1, 9.8],
  'Liguria': [43.6, 44.7, 7.5, 10.1],
  'Calabria': [37.9, 40.1, 15.5, 17.2],
  'Friuli-Venezia Giulia': [45.5, 46.7, 12.3, 13.9],
  'Trentino-Alto Adige': [45.6, 47.1, 10.4, 12.6],
  'Marche': [42.8, 43.9, 12.4, 14.0],
  'Abruzzo': [41.7, 42.9, 13.3, 14.9],
  'Umbria': [42.4, 43.6, 11.9, 13.0],
  'Basilicata': [39.8, 41.2, 15.2, 16.9],
  'Molise': [41.4, 42.0, 14.0, 15.1],
  "Valle d'Aosta": [45.4, 45.9, 6.9, 7.9],
};

function getRegionFromCoords(lat: number, lng: number): string {
  for (const [region, bounds] of Object.entries(REGION_BOUNDS)) {
    const [minLat, maxLat, minLng, maxLng] = bounds;
    if (lat >= minLat && lat <= maxLat && lng >= minLng && lng <= maxLng) {
      return region;
    }
  }
  return '';
}

interface GelatoFeatureProps {
  id?: string;
  name: string;
  name_reading?: string;
  region: string;
  address?: string;
  type: GelatoPin['type'];
  characteristics?: string;
  source?: string;
}

function featureToPin(feature: GelatoFeature): GelatoPin {
  const props = feature.properties as GelatoFeatureProps;
  const [lng, lat] = feature.geometry.coordinates;
  const name = props.name || 'Gelateria';
  return {
    id: props.id || `gelato-${feature.geometry.coordinates.join('-')}`,
    lat,
    lng,
    name,
    nameReading: props.name_reading || name,
    type: props.type || 'gelateria',
    address: props.address || props.region || '',
    region: props.region || getRegionFromCoords(lat, lng),
    characteristics: props.characteristics,
    isCustom: false,
  };
}

export function customGelateriaToPin(gelateria: CustomGelateria): GelatoPin {
  return {
    id: gelateria.id,
    lat: gelateria.lat,
    lng: gelateria.lng,
    name: gelateria.name,
    nameReading: gelateria.name,
    type: gelateria.type,
    address: gelateria.address || '',
    region: getRegionFromCoords(gelateria.lat, gelateria.lng),
    isCustom: true,
  };
}

export function getAllGelatoPins(): GelatoPin[] {
  const data = italyGelatoData as GelatoGeoJSON;
  return data.features.map((f) => featureToPin(f as GelatoFeature));
}

export function getGelatoCount(): number {
  const data = italyGelatoData as GelatoGeoJSON;
  return data.features.length;
}
