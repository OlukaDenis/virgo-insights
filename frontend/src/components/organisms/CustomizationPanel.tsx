import React from 'react';
import { useDashboardStore } from '../../store/useDashboardStore';
import type { WidgetType } from '../../types';
import { Settings2, Layers, BarChart, X } from 'lucide-react';
import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';

export const CustomizationPanel: React.FC = () => {
  const { config, sources, updateWidget, toggleCustomizing } = useDashboardStore();
  const [selectedWidgetId, setSelectedWidgetId] = React.useState<string | null>(null);

  if (!config) return null;

  const selectedWidget = config.widgets.find((w) => w.id === selectedWidgetId);

  return (
    <div className="w-80 bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 h-full flex flex-col shadow-2xl z-30 shrink-0 animate-in slide-in-from-right duration-300">
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
        <div className="flex items-center gap-2">
          <Settings2 className="w-5 h-5 text-brand-primary" />
          <h2 className="font-bold text-slate-800 dark:text-white text-sm uppercase tracking-tight">Customize</h2>
        </div>
        <button 
          onClick={toggleCustomizing}
          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg transition-colors text-slate-400 hover:text-slate-600"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
            Select Widget
          </label>
          <select
            className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-brand-primary outline-none transition-all"
            value={selectedWidgetId || ''}
            onChange={(e) => setSelectedWidgetId(e.target.value)}
          >
            <option value="">Choose a widget...</option>
            {config.widgets.map((w) => (
              <option key={w.id} value={w.id}>
                {w.title}
              </option>
            ))}
          </select>
        </div>

        {selectedWidget ? (
          <div className="space-y-6 pt-6 border-t border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
              <Input
                label="Widget Title"
                value={selectedWidget.title}
                onChange={(e) => updateWidget(selectedWidget.id, { title: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                Chart Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['bar', 'line', 'pie', 'stat'] as WidgetType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => updateWidget(selectedWidget.id, { type })}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex flex-col items-center gap-2 ${
                      selectedWidget.type === type
                        ? 'bg-brand-primary/5 border-brand-primary text-brand-primary'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    <BarChart size={16} />
                    {type.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                Data Source
              </label>
              <select
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-brand-primary outline-none transition-all"
                value={selectedWidget.sourceId || ''}
                onChange={(e) => updateWidget(selectedWidget.id, { sourceId: e.target.value })}
              >
                <option value="">Default (Active)</option>
                {sources.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-center px-4">
            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl mb-4">
              <Layers className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-sm text-slate-400 font-medium">Select a widget to edit its properties and data mapping.</p>
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <Button variant="secondary" className="w-full" onClick={() => setSelectedWidgetId(null)}>
          Close Editor
        </Button>
      </div>
    </div>
  );
};
