// ============================================
// Italy Gelato (Gelateria) Types
// Pins = gelato shop locations in Italy
// ============================================

export interface Gelato {
  id: string;
  name: string;
  name_reading?: string;
  region: string;
  address?: string;
  type: 'gelateria' | 'artisan' | 'historic';
  characteristics?: string;
  source?: string;
}

export interface GelatoFeature {
  type: 'Feature';
  geometry: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  properties: Gelato & { 'addr:region'?: string; 'addr:full'?: string };
}

export interface GelatoGeoJSON {
  type: 'FeatureCollection';
  features: GelatoFeature[];
}

export interface GelatoPin {
  id: string;
  lat: number;
  lng: number;
  name: string;
  nameReading: string;
  type: 'gelateria' | 'artisan' | 'historic';
  address: string;
  region: string;
  characteristics?: string;
  isCustom?: boolean;
}

// イタリアの地域（レジオーニ）
export const ITALY_REGIONS = [
  'Lazio',
  'Lombardia',
  'Campania',
  'Sicilia',
  'Veneto',
  'Emilia-Romagna',
  'Piemonte',
  'Puglia',
  'Toscana',
  'Sardegna',
  'Liguria',
  'Calabria',
  'Friuli-Venezia Giulia',
  'Trentino-Alto Adige',
  'Marche',
  'Abruzzo',
  'Umbria',
  'Basilicata',
  'Molise',
  'Valle d\'Aosta',
] as const;

export type ItalyRegion = typeof ITALY_REGIONS[number];

// ============================================
// French Bakery (Boulangerie) Types – kept for legacy Bakery components
// ============================================

export interface Bakery {
  id: string;
  name: string;
  name_reading?: string;
  region: string;
  address?: string;
  type: 'boulangerie' | 'patisserie' | 'artisan';
  characteristics?: string;
  source?: string;
}

export interface BakeryFeature {
  type: 'Feature';
  geometry: {
    type: 'Point';
    coordinates: [number, number];
  };
  properties: Bakery & { 'addr:region'?: string; 'addr:full'?: string };
}

export interface BakeryGeoJSON {
  type: 'FeatureCollection';
  features: BakeryFeature[];
}

export interface BakeryPin {
  id: string;
  lat: number;
  lng: number;
  name: string;
  nameReading: string;
  type: 'boulangerie' | 'patisserie' | 'artisan';
  address: string;
  region: string;
  characteristics?: string;
  isCustom?: boolean;
}

export const FRANCE_REGIONS = [
  'Île-de-France',
  'Auvergne-Rhône-Alpes',
  'Nouvelle-Aquitaine',
  'Occitanie',
  'Hauts-de-France',
  'Provence-Alpes-Côte d\'Azur',
  'Grand Est',
  'Pays de la Loire',
  'Bretagne',
  'Normandie',
  'Bourgogne-Franche-Comté',
  'Centre-Val de Loire',
  'Corse',
] as const;

export type FranceRegion = typeof FRANCE_REGIONS[number];
