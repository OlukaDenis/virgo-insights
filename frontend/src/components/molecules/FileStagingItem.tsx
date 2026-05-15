import React from 'react';
import { FileText, X } from 'lucide-react';
import { Badge } from '../atoms/Badge';

interface FileStagingItemProps {
  file: File;
  onRemove: () => void;
}

export const FileStagingItem: React.FC<FileStagingItemProps> = ({ file, onRemove }) => {
  const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
  
  return (
    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 group hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
      <div className="flex items-center gap-3 overflow-hidden">
        <div className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 group-hover:text-brand-primary transition-colors">
          <FileText size={16} />
        </div>
        <div className="overflow-hidden">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200 truncate">{file.name}</p>
          <div className="flex items-center gap-2">
            <Badge variant="neutral">{sizeInMB} MB</Badge>
            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{file.name.split('.').pop()}</span>
          </div>
        </div>
      </div>
      <button 
        onClick={onRemove}
        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
      >
        <X size={14} />
      </button>
    </div>
  );
};
