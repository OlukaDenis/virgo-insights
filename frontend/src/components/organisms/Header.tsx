import React from 'react';
import { useDashboardStore } from '../../store/useDashboardStore';
import { Button } from '../atoms/Button';
import { Search, Bell, Settings, Share2, Loader2 } from 'lucide-react';

export const Header: React.FC = () => {
  const { config, isLoading, isCustomizing, toggleCustomizing } = useDashboardStore();
  
  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-10 shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400">
          <span className="hidden sm:inline">Dashboards</span>
          <span className="mx-2 text-slate-300 hidden sm:inline">/</span>
          <span className="text-slate-900 dark:text-white font-bold">{config?.name || 'New Dashboard'}</span>
        </div>
        
        {isLoading && (
          <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-brand-primary rounded-full animate-pulse border border-indigo-100 dark:border-indigo-800/30">
            <Loader2 size={12} className="animate-spin" />
            <span className="text-[10px] font-bold uppercase tracking-wider">AI Analyzing...</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="relative group mr-2 hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
          <input
            type="text"
            placeholder="Search insights..."
            className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-sm w-48 lg:w-64 focus:ring-2 focus:ring-brand-primary transition-all"
          />
        </div>
        
        <Button variant="ghost" size="sm" className="w-10 h-10 p-0 rounded-xl hidden sm:flex">
          <Bell size={18} />
        </Button>
        <Button variant="ghost" size="sm" className="w-10 h-10 p-0 rounded-xl hidden sm:flex">
          <Share2 size={18} />
        </Button>
        <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-2 hidden sm:block" />
        <Button 
          variant={isCustomizing ? "primary" : "secondary"} 
          size="sm" 
          className="gap-2"
          onClick={toggleCustomizing}
          disabled={!config}
        >
          <Settings size={16} />
          <span className="hidden lg:inline">Customize</span>
        </Button>
      </div>
    </header>
  );
};
