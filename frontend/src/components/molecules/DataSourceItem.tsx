import React from 'react';
import type { DataSource } from '../../types';
import { Badge } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';
import { FileText, Link as LinkIcon, Trash2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface DataSourceItemProps {
  source: DataSource;
  isActive: boolean;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
}

export const DataSourceItem: React.FC<DataSourceItemProps> = ({
  source,
  isActive,
  onSelect,
  onRemove,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`group p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
        isActive
          ? 'bg-brand-primary/5 border-brand-primary/20 ring-1 ring-brand-primary/20 shadow-sm'
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
      }`}
      onClick={() => onSelect(source.id)}
    >
      <div className="flex items-center gap-3 overflow-hidden">
        <div className={`p-2 rounded-lg transition-colors ${isActive ? 'bg-brand-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
          <Icon icon={source.type === 'file' ? FileText : LinkIcon} size={16} />
        </div>
        <div className="overflow-hidden">
          <h4 className={`text-sm font-semibold truncate ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
            {source.name}
          </h4>
          <div className="flex items-center gap-2 mt-0.5">
            <Badge variant={source.type === 'file' ? 'info' : 'success'}>{source.type}</Badge>
            <span className="text-[10px] text-slate-400 font-medium">{source.data.length} records</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {isActive && <CheckCircle2 size={16} className="text-brand-primary mr-1" />}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(source.id);
          }}
          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </motion.div>
  );
};
