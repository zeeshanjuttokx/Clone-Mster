import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { ClonedApp } from '../types';

interface StoreState {
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  
  clones: ClonedApp[];
  addClone: (baseAppId: string, customName: string, colorTint: string, customUrl?: string, customIcon?: string) => void;
  removeClone: (id: string) => void;
  updateClone: (id: string, customName: string, colorTint: string, customUrl?: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),
      
      clones: [],
      addClone: (baseAppId, customName, colorTint, customUrl, customIcon) => set((state) => ({
        clones: [...state.clones, {
          id: uuidv4(),
          baseAppId,
          customName,
          createdAt: Date.now(),
          colorTint,
          customUrl,
          customIcon,
        }]
      })),
      removeClone: (id) => set((state) => ({
        clones: state.clones.filter(c => c.id !== id)
      })),
      updateClone: (id, customName, colorTint, customUrl) => set((state) => ({
        clones: state.clones.map(c => c.id === id ? { ...c, customName, colorTint, customUrl: customUrl || c.customUrl } : c)
      })),
    }),
    {
      name: 'clone-master-storage',
    }
  )
);
