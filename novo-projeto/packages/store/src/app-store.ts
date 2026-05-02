import { create } from 'zustand';

interface AppState {
  moduloAtivo: string | null;
  setModuloAtivo: (modulo: string | null) => void;
}

export const useAppStore = create<AppState>()((set) => ({
  moduloAtivo: null,
  setModuloAtivo: (modulo) => set({ moduloAtivo: modulo }),
}));
