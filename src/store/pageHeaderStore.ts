import { create } from "zustand";

type PageHeaderState = {
  title: string | null;
  subtitle: string | null;
  setHeader: (title: string | null, subtitle?: string | null) => void;
  clearHeader: () => void;
};

export const usePageHeaderStore = create<PageHeaderState>((set) => ({
  title: null,
  subtitle: null,
  setHeader: (title, subtitle = null) => set({ title, subtitle }),
  clearHeader: () => set({ title: null, subtitle: null }),
}));
