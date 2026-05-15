import React from 'react';
import { Responsive, useContainerWidth } from 'react-grid-layout';
import type { DashboardConfig } from '../../types';
import { WidgetCard } from './WidgetCard';
import { useDashboardStore } from '../../store/useDashboardStore';
import { EmptyState } from '../molecules/EmptyState';
import { BarChart3, Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

interface DashboardGridProps {
  config: DashboardConfig;
  onLayoutChange: (layout: any) => void;
}

export const DashboardGrid: React.FC<DashboardGridProps> = ({ config, onLayoutChange }) => {
  const { width, containerRef, mounted } = useContainerWidth();
  const { sources, activeSourceId, isAnalyzing } = useDashboardStore();
  
  const activeSource = sources.find(s => s.id === activeSourceId);
  const data = activeSource?.data || [];

  const layouts = {
    lg: config.layout.map((item) => ({
      i: item.id,
      x: item.x,
      y: item.y,
      w: item.w,
      h: item.h,
    })),
  };

  if (sources.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <EmptyState
          icon={BarChart3}
          title="No Data to Visualize"
          description="Upload one or more CSV or JSON files to start building your AI-powered dashboard."
        />
      </div>
    );
  }

  if (isAnalyzing) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-slate-50/30 dark:bg-slate-900/10">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-brand-primary/20 blur-3xl rounded-full" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="relative bg-white dark:bg-slate-900 w-24 h-24 rounded-3xl flex items-center justify-center border border-slate-100 dark:border-slate-800 shadow-xl"
          >
            <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-2 -right-2 bg-indigo-500 p-2 rounded-xl shadow-lg"
          >
            <Sparkles className="w-4 h-4 text-white" />
          </motion.div>
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Analyzing Your Datasets</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
          Our AI Core Analyst is currently parsing your data, identifying patterns, and generating the optimal visualization layout.
        </p>
        <div className="mt-8 w-64 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 15, ease: "easeInOut" }}
            className="h-full bg-brand-primary"
          />
        </div>
        <p className="mt-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Processing Data Clusters...</p>
      </div>
    );
  }

  if (!config.widgets || config.widgets.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <EmptyState
          icon={Sparkles}
          title="Ready to Generate Insights"
          description="Your data is uploaded. Click the 'Start Analyzing' button in the sidebar to let Virgo AI generate your dashboard."
        />
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto" ref={containerRef as React.RefObject<HTMLDivElement>}>
      <div className="p-6">
        {mounted && (
          <Responsive
            className="layout"
            layouts={layouts}
            width={width - 48} // Account for padding
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
            rowHeight={100}
            dragConfig={{ handle: '.widget-header' }}
            onLayoutChange={(currentLayout: any) => onLayoutChange(currentLayout)}
          >
            {config.widgets.map((widget) => (
              <div key={widget.id}>
                <WidgetCard 
                  widget={widget} 
                  data={widget.sourceId ? (sources.find(s => s.id === widget.sourceId)?.data || []) : data} 
                />
              </div>
            ))}
          </Responsive>
        )}
      </div>
    </div>
  );
};
