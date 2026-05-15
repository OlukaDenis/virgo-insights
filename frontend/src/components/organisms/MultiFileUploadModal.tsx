import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, FilePlus, AlertCircle } from 'lucide-react';
import { Button } from '../atoms/Button';
import { FileStagingItem } from '../molecules/FileStagingItem';
import { useDashboardStore } from '../../store/useDashboardStore';
import { ingestionService, aiService } from '../../services/api';

interface MultiFileUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MultiFileUploadModal: React.FC<MultiFileUploadModalProps> = ({ isOpen, onClose }) => {
  const [stagedFiles, setStagedFiles] = React.useState<File[]>([]);
  const { addSource, setConfig, setLoading, sources, setError, isLoading } = useDashboardStore();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setStagedFiles((prev) => [...prev, ...Array.from(files)]);
    }
  };

  const removeFile = (index: number) => {
    setStagedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (stagedFiles.length === 0) return;

    setLoading(true);
    try {
      for (const file of stagedFiles) {
        const rawData = await ingestionService.uploadFile(file);
        addSource({
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          type: 'file',
          data: rawData,
          uploadedAt: new Date().toISOString(),
        });
      }
      setStagedFiles([]);
      onClose();
    } catch (error) {
      console.error('Upload failed:', error);
      setError('Failed to upload one or more files.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white dark:bg-slate-950 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
        >
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-950">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-2.5 rounded-xl">
                <Upload className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">Upload Data Sources</h2>
                <p className="text-xs text-slate-500 font-medium">Select multiple CSV, JSON, or Excel files</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-colors">
              <X size={20} className="text-slate-400" />
            </button>
          </div>

          <div className="p-6">
            <label className="group relative block w-full aspect-video border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-brand-primary dark:hover:border-brand-primary rounded-2xl bg-slate-50 dark:bg-slate-900/50 transition-all cursor-pointer overflow-hidden">
              <input type="file" multiple className="hidden" onChange={handleFileChange} accept=".csv,.json,.xlsx,.xls" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
                <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 group-hover:scale-110 transition-transform duration-300">
                  <FilePlus className="w-6 h-6 text-brand-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Click to select or drag files here</p>
                  <p className="text-xs text-slate-400 font-medium mt-1">Supports CSV, JSON, and Excel files (max 10MB each)</p>
                </div>
              </div>
            </label>

            <AnimatePresence>
              {stagedFiles.length > 0 ? (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 space-y-2 max-h-48 overflow-y-auto pr-1"
                >
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1 flex justify-between items-center">
                    <span>Selected Files ({stagedFiles.length})</span>
                    <button onClick={() => setStagedFiles([])} className="text-brand-primary hover:underline">Clear all</button>
                  </p>
                  {stagedFiles.map((file, index) => (
                    <FileStagingItem key={`${file.name}-${index}`} file={file} onRemove={() => removeFile(index)} />
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30 rounded-xl flex gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                  <p className="text-xs text-amber-700 dark:text-amber-400 font-medium leading-relaxed">
                    No files selected yet. Add your datasets to generate insights and build your dashboard.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="p-6 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex gap-3">
            <Button variant="secondary" className="flex-1" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              className="flex-1" 
              disabled={stagedFiles.length === 0 || isLoading}
              isLoading={isLoading}
              onClick={handleUpload}
            >
              {isLoading ? 'Uploading...' : `Upload ${stagedFiles.length > 0 ? `(${stagedFiles.length})` : ''}`}
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
