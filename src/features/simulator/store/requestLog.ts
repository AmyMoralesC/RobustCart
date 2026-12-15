import { create } from "zustand";

export interface RequestLogEntry {
  id: number;
  method: string;
  path: string;
  status: number;
  /** Set when the response was damaged on purpose, e.g. "JSON inválido". */
  note?: string;
}

const MAX_ENTRIES = 20;
let nextId = 1;

interface RequestLogState {
  entries: RequestLogEntry[];
  record: (entry: Omit<RequestLogEntry, "id">) => void;
  clear: () => void;
}

/** Most recent simulated requests, newest first. Bounded so it never grows without limit. */
export const useRequestLog = create<RequestLogState>()((set) => ({
  entries: [],
  record: (entry) =>
    set((state) => ({ entries: [{ ...entry, id: nextId++ }, ...state.entries].slice(0, MAX_ENTRIES) })),
  clear: () => set({ entries: [] }),
}));
