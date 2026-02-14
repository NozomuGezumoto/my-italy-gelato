// ============================================
// My Italy Gelato - State Management
// 行ったことがある = チェックのみ
// ============================================

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type GelatoPinType = 'gelateria' | 'artisan' | 'historic';

export interface TriedGelateria {
  id: string;
  triedAt: string;
}

export interface GelatoMemo {
  id: string;
  note: string;
  rating?: number;
  photos?: string[];
  updatedAt: string;
}

export interface CustomGelateria {
  id: string;
  name: string;
  type: GelatoPinType;
  lat: number;
  lng: number;
  address?: string;
  createdAt: string;
}

// Legacy bakery types (for BakeryMap/BakeryDetail/AddBakeryModal)
export type BakeryPinType = 'boulangerie' | 'patisserie' | 'artisan';
export interface TriedBakery { id: string; triedAt: string; }
export interface BakeryMemo { id: string; note: string; rating?: number; photos?: string[]; updatedAt: string; }
export interface CustomBakery {
  id: string; name: string; type: BakeryPinType; lat: number; lng: number; address?: string; createdAt: string;
}

export type FilterMode = 'all' | 'tried' | 'wantToGo';
export type DistanceFilter = 'none' | '500m' | '1km' | '3km';
export type RegionFilter = string;

interface StoreState {
  triedGelaterias: TriedGelateria[];
  wantToGoGelaterias: string[];
  gelatoMemos: GelatoMemo[];
  customGelaterias: CustomGelateria[];
  excludedGelaterias: string[];

  triedBakeries: TriedBakery[];
  wantToGoBakeries: string[];
  bakeryMemos: BakeryMemo[];
  customBakeries: CustomBakery[];
  excludedBakeries: string[];

  filterMode: FilterMode;
  distanceFilter: DistanceFilter;
  regionFilter: RegionFilter;
  hideExcluded: boolean;

  setFilterMode: (mode: FilterMode) => void;
  setDistanceFilter: (filter: DistanceFilter) => void;
  setRegionFilter: (filter: RegionFilter) => void;
  setHideExcluded: (value: boolean) => void;

  excludeGelateria: (id: string) => void;
  unexcludeGelateria: (id: string) => void;
  clearAllExcluded: () => void;
  isExcluded: (id: string) => boolean;

  markAsTried: (id: string) => void;
  unmarkAsTried: (id: string) => void;
  isTried: (id: string) => boolean;
  getTriedCount: () => number;

  addToWantToGo: (id: string) => void;
  removeFromWantToGo: (id: string) => void;
  isWantToGo: (id: string) => boolean;
  getWantToGoCount: () => number;

  setGelatoMemo: (id: string, note: string, rating?: number) => void;
  getGelatoMemo: (id: string) => GelatoMemo | undefined;
  deleteGelatoMemo: (id: string) => void;

  addGelatoPhoto: (id: string, photoUri: string) => void;
  removeGelatoPhoto: (id: string, photoUri: string) => void;
  getGelatoPhotos: (id: string) => string[];

  addCustomGelateria: (gelateria: Omit<CustomGelateria, 'id' | 'createdAt'>) => string;
  updateCustomGelateria: (id: string, updates: Partial<CustomGelateria>) => void;
  deleteCustomGelateria: (id: string) => void;
  getCustomGelaterias: () => CustomGelateria[];
  isCustomGelateria: (id: string) => boolean;

  excludeBakery: (id: string) => void;
  unexcludeBakery: (id: string) => void;
  isExcludedBakery: (id: string) => boolean;
  markAsTriedBakery: (id: string) => void;
  unmarkAsTriedBakery: (id: string) => void;
  isTriedBakery: (id: string) => boolean;
  addToWantToGoBakery: (id: string) => void;
  removeFromWantToGoBakery: (id: string) => void;
  isWantToGoBakery: (id: string) => boolean;
  setBakeryMemo: (id: string, note: string, rating?: number) => void;
  getBakeryMemo: (id: string) => BakeryMemo | undefined;
  addBakeryPhoto: (id: string, photoUri: string) => void;
  removeBakeryPhoto: (id: string, photoUri: string) => void;
  getBakeryPhotos: (id: string) => string[];
  addCustomBakery: (bakery: Omit<CustomBakery, 'id' | 'createdAt'>) => string;
  deleteCustomBakery: (id: string) => void;
  clearAllExcludedBakery: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      triedGelaterias: [],
      wantToGoGelaterias: [],
      gelatoMemos: [],
      customGelaterias: [],
      excludedGelaterias: [],
      triedBakeries: [],
      wantToGoBakeries: [],
      bakeryMemos: [],
      customBakeries: [],
      excludedBakeries: [],
      filterMode: 'all',
      distanceFilter: 'none',
      regionFilter: '',
      hideExcluded: false,

      setFilterMode: (mode) => set({ filterMode: mode }),
      setDistanceFilter: (filter) => set({ distanceFilter: filter }),
      setRegionFilter: (filter) => set({ regionFilter: filter }),
      setHideExcluded: (value) => set({ hideExcluded: value }),

      excludeGelateria: (id) => {
        set((state) => {
          if (state.excludedGelaterias.includes(id)) return state;
          return { excludedGelaterias: [...state.excludedGelaterias, id] };
        });
      },
      unexcludeGelateria: (id) => {
        set((state) => ({
          excludedGelaterias: state.excludedGelaterias.filter((s) => s !== id),
        }));
      },
      clearAllExcluded: () => set({ excludedGelaterias: [] }),
      isExcluded: (id) => get().excludedGelaterias.includes(id),

      markAsTried: (id) => {
        if (get().triedGelaterias.some((t) => t.id === id)) return;
        set((state) => ({
          triedGelaterias: [...state.triedGelaterias, { id, triedAt: new Date().toISOString() }],
        }));
      },
      unmarkAsTried: (id) => {
        set((state) => ({
          triedGelaterias: state.triedGelaterias.filter((t) => t.id !== id),
        }));
      },
      isTried: (id) => get().triedGelaterias.some((t) => t.id === id),
      getTriedCount: () => get().triedGelaterias.length,

      addToWantToGo: (id) => {
        if (get().wantToGoGelaterias.includes(id)) return;
        set((state) => ({ wantToGoGelaterias: [...state.wantToGoGelaterias, id] }));
      },
      removeFromWantToGo: (id) => {
        set((state) => ({
          wantToGoGelaterias: state.wantToGoGelaterias.filter((x) => x !== id),
        }));
      },
      isWantToGo: (id) => get().wantToGoGelaterias.includes(id),
      getWantToGoCount: () => get().wantToGoGelaterias.length,

      setGelatoMemo: (id, note, rating) => {
        set((state) => {
          const existing = state.gelatoMemos.find((m) => m.id === id);
          if (existing) {
            return {
              gelatoMemos: state.gelatoMemos.map((m) =>
                m.id === id ? { ...m, note, rating, updatedAt: new Date().toISOString() } : m
              ),
            };
          }
          return {
            gelatoMemos: [...state.gelatoMemos, { id, note, rating, updatedAt: new Date().toISOString() }],
          };
        });
      },
      getGelatoMemo: (id) => get().gelatoMemos.find((m) => m.id === id),
      deleteGelatoMemo: (id) => {
        set((state) => ({
          gelatoMemos: state.gelatoMemos.filter((m) => m.id !== id),
        }));
      },

      addGelatoPhoto: (id, photoUri) => {
        set((state) => {
          const existing = state.gelatoMemos.find((m) => m.id === id);
          const photos = existing?.photos || [];
          if (photos.length >= 4) return state;
          if (existing) {
            return {
              gelatoMemos: state.gelatoMemos.map((m) =>
                m.id === id ? { ...m, photos: [...photos, photoUri], updatedAt: new Date().toISOString() } : m
              ),
            };
          }
          return {
            gelatoMemos: [...state.gelatoMemos, { id, note: '', photos: [photoUri], updatedAt: new Date().toISOString() }],
          };
        });
      },
      removeGelatoPhoto: (id, photoUri) => {
        set((state) => ({
          gelatoMemos: state.gelatoMemos.map((m) =>
            m.id === id ? { ...m, photos: (m.photos || []).filter((p) => p !== photoUri), updatedAt: new Date().toISOString() } : m
          ),
        }));
      },
      getGelatoPhotos: (id) => {
        const memo = get().gelatoMemos.find((m) => m.id === id);
        return memo?.photos || [];
      },

      addCustomGelateria: (gelateria) => {
        const id = `custom-${Date.now()}`;
        set((state) => ({
          customGelaterias: [...state.customGelaterias, { ...gelateria, id, createdAt: new Date().toISOString() }],
        }));
        return id;
      },
      updateCustomGelateria: (id, updates) => {
        set((state) => ({
          customGelaterias: state.customGelaterias.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        }));
      },
      deleteCustomGelateria: (id) => {
        set((state) => ({
          customGelaterias: state.customGelaterias.filter((s) => s.id !== id),
          triedGelaterias: state.triedGelaterias.filter((t) => t.id !== id),
          wantToGoGelaterias: state.wantToGoGelaterias.filter((x) => x !== id),
          gelatoMemos: state.gelatoMemos.filter((m) => m.id !== id),
        }));
      },
      getCustomGelaterias: () => get().customGelaterias,
      isCustomGelateria: (id) => id.startsWith('custom-'),

      excludeBakery: (id) => {
        set((state) => {
          if (state.excludedBakeries.includes(id)) return state;
          return { excludedBakeries: [...state.excludedBakeries, id] };
        });
      },
      unexcludeBakery: (id) => {
        set((state) => ({ excludedBakeries: state.excludedBakeries.filter((s) => s !== id) }));
      },
      clearAllExcludedBakery: () => set({ excludedBakeries: [] }),
      isExcludedBakery: (id) => get().excludedBakeries.includes(id),
      markAsTriedBakery: (id) => {
        if (get().triedBakeries.some((t: TriedBakery) => t.id === id)) return;
        set((state) => ({
          triedBakeries: [...state.triedBakeries, { id, triedAt: new Date().toISOString() }],
        }));
      },
      unmarkAsTriedBakery: (id) => {
        set((state) => ({ triedBakeries: state.triedBakeries.filter((t: TriedBakery) => t.id !== id) }));
      },
      isTriedBakery: (id) => get().triedBakeries.some((t: TriedBakery) => t.id === id),
      addToWantToGoBakery: (id) => {
        if (get().wantToGoBakeries.includes(id)) return;
        set((state) => ({ wantToGoBakeries: [...state.wantToGoBakeries, id] }));
      },
      removeFromWantToGoBakery: (id) => {
        set((state) => ({ wantToGoBakeries: state.wantToGoBakeries.filter((x) => x !== id) }));
      },
      isWantToGoBakery: (id) => get().wantToGoBakeries.includes(id),
      setBakeryMemo: (id, note, rating) => {
        set((state) => {
          const existing = state.bakeryMemos.find((m) => m.id === id);
          if (existing) {
            return {
              bakeryMemos: state.bakeryMemos.map((m) =>
                m.id === id ? { ...m, note, rating, updatedAt: new Date().toISOString() } : m
              ),
            };
          }
          return {
            bakeryMemos: [...state.bakeryMemos, { id, note, rating, updatedAt: new Date().toISOString() }],
          };
        });
      },
      getBakeryMemo: (id) => get().bakeryMemos.find((m) => m.id === id),
      addBakeryPhoto: (id, photoUri) => {
        set((state) => {
          const existing = state.bakeryMemos.find((m) => m.id === id);
          const photos = existing?.photos || [];
          if (photos.length >= 4) return state;
          if (existing) {
            return {
              bakeryMemos: state.bakeryMemos.map((m) =>
                m.id === id ? { ...m, photos: [...photos, photoUri], updatedAt: new Date().toISOString() } : m
              ),
            };
          }
          return {
            bakeryMemos: [...state.bakeryMemos, { id, note: '', photos: [photoUri], updatedAt: new Date().toISOString() }],
          };
        });
      },
      removeBakeryPhoto: (id, photoUri) => {
        set((state) => ({
          bakeryMemos: state.bakeryMemos.map((m) =>
            m.id === id ? { ...m, photos: (m.photos || []).filter((p) => p !== photoUri), updatedAt: new Date().toISOString() } : m
          ),
        }));
      },
      getBakeryPhotos: (id) => {
        const memo = get().bakeryMemos.find((m) => m.id === id);
        return memo?.photos || [];
      },
      addCustomBakery: (bakery) => {
        const id = `custom-${Date.now()}`;
        set((state) => ({
          customBakeries: [...state.customBakeries, { ...bakery, id, createdAt: new Date().toISOString() }],
        }));
        return id;
      },
      deleteCustomBakery: (id) => {
        set((state) => ({
          customBakeries: state.customBakeries.filter((s) => s.id !== id),
          triedBakeries: state.triedBakeries.filter((t: TriedBakery) => t.id !== id),
          wantToGoBakeries: state.wantToGoBakeries.filter((x) => x !== id),
          bakeryMemos: state.bakeryMemos.filter((m) => m.id !== id),
        }));
      },
    }),
    {
      name: 'my-italy-gelato-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        triedGelaterias: state.triedGelaterias,
        wantToGoGelaterias: state.wantToGoGelaterias,
        gelatoMemos: state.gelatoMemos,
        customGelaterias: state.customGelaterias,
        excludedGelaterias: state.excludedGelaterias,
        triedBakeries: state.triedBakeries,
        wantToGoBakeries: state.wantToGoBakeries,
        bakeryMemos: state.bakeryMemos,
        customBakeries: state.customBakeries,
        excludedBakeries: state.excludedBakeries,
      }),
    }
  )
);
