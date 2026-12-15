import { create } from "zustand";

export type NoticeTone = "success" | "error";

export interface Notice {
  /** Unique per notification, so a repeated error still re-announces and restarts its timer. */
  id: number;
  tone: NoticeTone;
  title: string;
  description: string;
}

let nextId = 1;

interface NoticeState {
  /** Only the latest notice is shown; a new one replaces the old one. */
  notice: Notice | null;
  notify: (notice: Omit<Notice, "id">) => void;
  dismiss: () => void;
}

/** App-wide notifications. They sit above every view, so they never depend on which panel is open. */
export const useNoticeStore = create<NoticeState>()((set) => ({
  notice: null,
  notify: (notice) => set({ notice: { ...notice, id: nextId++ } }),
  dismiss: () => set({ notice: null }),
}));
