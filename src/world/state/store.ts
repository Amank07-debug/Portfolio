import { create } from 'zustand';
import type { LocationId } from '../data/campus';

export type Phase = 'loading' | 'intro' | 'playing';
export type Hover =
  | { kind: 'building'; id: string }
  | { kind: 'me' }
  | { kind: 'npc' };

interface WorldState {
  phase: Phase;
  nearby: LocationId | null;
  area: string;
  panel: LocationId | null;
  menu: boolean;
  hover: Hover | null;
  visited: LocationId[];
  travel: { id: LocationId; n: number } | null;
  setPhase: (p: Phase) => void;
  setNearby: (id: LocationId | null) => void;
  setArea: (a: string) => void;
  openPanel: (id: LocationId) => void;
  closePanel: () => void;
  setMenu: (open: boolean) => void;
  setHover: (h: Hover | null) => void;
  travelTo: (id: LocationId) => void;
}

export const useWorld = create<WorldState>((set, get) => ({
  phase: 'loading',
  nearby: null,
  area: 'Gate 1',
  panel: null,
  menu: false,
  hover: null,
  visited: [],
  travel: null,
  setPhase: (phase) => set({ phase }),
  setNearby: (nearby) => get().nearby !== nearby && set({ nearby }),
  setArea: (area) => get().area !== area && set({ area }),
  openPanel: (id) => set((s) => ({ panel: id, menu: false, visited: s.visited.includes(id) ? s.visited : [...s.visited, id] })),
  closePanel: () => set({ panel: null }),
  setMenu: (menu) => set({ menu }),
  setHover: (hover) => set({ hover }),
  travelTo: (id) => set((s) => ({ travel: { id, n: (s.travel?.n ?? 0) + 1 }, menu: false, panel: null })),
}));

/** Movement is frozen while any overlay is open or before the player enters. */
export const controlsLocked = () => {
  const s = useWorld.getState();
  return s.phase !== 'playing' || s.panel !== null || s.menu;
};
