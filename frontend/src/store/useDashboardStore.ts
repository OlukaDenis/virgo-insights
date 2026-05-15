import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { DashboardConfig, Widget, DataSource } from '../types';

interface DashboardState {
  config: DashboardConfig | null;
  sources: DataSource[];
  activeSourceId: string | null;
  isLoading: boolean;
  isAnalyzing: boolean;
  error: string | null;
  customPrompt: string;
  isCustomizing: boolean;
  
  setConfig: (config: DashboardConfig | null) => void;
  addSource: (source: DataSource) => void;
  removeSource: (id: string) => void;
  setActiveSource: (id: string | null) => void;
  setLoading: (isLoading: boolean) => void;
  setAnalyzing: (isAnalyzing: boolean) => void;
  setError: (error: string | null) => void;
  setCustomPrompt: (prompt: string) => void;
  toggleCustomizing: () => void;
  setCustomizing: (val: boolean) => void;
  updateLayout: (layout: any[]) => void;
  updateWidget: (widgetId: string, updates: Partial<Widget>) => void;
  clearAll: () => void;
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      config: null,
      sources: [],
      activeSourceId: null,
      isLoading: false,
      isAnalyzing: false,
      error: null,
      customPrompt: '',
      isCustomizing: false,
      
      setConfig: (config) => set({ config }),
      addSource: (source) => set((state) => ({ 
        sources: [...state.sources, source],
        activeSourceId: state.activeSourceId || source.id
      })),
      removeSource: (id) => set((state) => {
        const newSources = state.sources.filter(s => s.id !== id);
        return {
          sources: newSources,
          activeSourceId: state.activeSourceId === id ? (newSources.length > 0 ? newSources[0].id : null) : state.activeSourceId
        };
      }),
      setActiveSource: (id) => set({ activeSourceId: id }),
      setLoading: (isLoading) => set({ isLoading }),
      setAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
      setError: (error) => set({ error }),
      setCustomPrompt: (customPrompt) => set({ customPrompt }),
      toggleCustomizing: () => set((state) => ({ isCustomizing: !state.isCustomizing })),
      setCustomizing: (val) => set({ isCustomizing: val }),
      updateLayout: (layout) =>
        set((state) => {
          if (!state.config) return state;
          const newLayout = state.config.layout.map((item) => {
            const layoutItem = layout.find((l) => l.i === item.id);
            if (layoutItem) {
              return {
                ...item,
                x: layoutItem.x,
                y: layoutItem.y,
                w: layoutItem.w,
                h: layoutItem.h,
              };
            }
            return item;
          });
          return { config: { ...state.config, layout: newLayout } };
        }),
      updateWidget: (widgetId, updates) =>
        set((state) => {
          if (!state.config) return state;
          const newWidgets = state.config.widgets.map((w) =>
            w.id === widgetId ? { ...w, ...updates } : w
          );
          return { config: { ...state.config, widgets: newWidgets } };
        }),
      clearAll: () => {
        set({ config: null, sources: [], activeSourceId: null, error: null, customPrompt: '' });
        localStorage.removeItem('virgo-insights-storage');
      },
    }),
    {
      name: 'virgo-insights-storage',
      storage: createJSONStorage(() => localStorage),
      // Only persist these keys
      partialize: (state) => ({ 
        sources: state.sources, 
        config: state.config, 
        activeSourceId: state.activeSourceId,
        customPrompt: state.customPrompt,
        isCustomizing: state.isCustomizing
      }),
    }
  )
);
