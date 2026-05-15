import React from 'react';
import { motion } from 'framer-motion';
import type { Widget as WidgetType } from '../../types';
import { ChartRenderer } from '../charts/ChartRenderer';
import { MoreHorizontal, Maximize2 } from 'lucide-react';

interface WidgetCardProps {
  widget: WidgetType;
  data: any[];
}

export const WidgetCard: React.FC<WidgetCardProps> = ({ widget, data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-full group hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-shadow"
    >
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between widget-header cursor-move bg-slate-50/30 dark:bg-slate-900/30">
        <h3 className="font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider pointer-events-none">
          {widget.title}
        </h3>
        <div className="flex items-center gap-1 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <Maximize2 size={14} />
          </button>
          <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <MoreHorizontal size={14} />
          </button>
        </div>
      </div>
      <div className="flex-1 p-5 overflow-hidden">
        <ChartRenderer type={widget.type} config={widget.config} data={data} />
      </div>
    </motion.div>
  );
};
