import React from 'react';
import { useDashboardStore } from '../../store/useDashboardStore';
import { DataSourceItem } from '../molecules/DataSourceItem';
import { Button } from '../atoms/Button';
import { Database, Plus, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MultiFileUploadModal } from './MultiFileUploadModal';
import { aiService } from '../../services/api';

export const Sidebar: React.FC = () => {
  const { 
    sources, 
    activeSourceId, 
    removeSource, 
    setActiveSource, 
    setConfig, 
    setAnalyzing, 
    isAnalyzing, 
    setError,
    customPrompt,
    setCustomPrompt
  } = useDashboardStore();
  const [isUploadModalOpen, setIsUploadModalOpen] = React.useState(false);

  const handleAnalyze = async () => {
    if (sources.length === 0) return;
    
    setAnalyzing(true);
    try {
      const targetSource = sources.find(s => s.id === activeSourceId) || sources[0];
      const dashboardConfig = await aiService.analyzeData(targetSource.data, customPrompt);
      setConfig(dashboardConfig);
    } catch (error) {
      console.error('Analysis failed:', error);
      setError('Failed to analyze data.');
    } finally {
      setAnalyzing(false);
    }
  };
  
  return (
    <aside className="w-80 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 h-full flex flex-col z-20 shrink-0">
      <div className="p-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-brand-primary p-2 rounded-lg shadow-lg shadow-indigo-200 dark:shadow-none">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">VirgoInsights</h1>
        </div>
        
        <Button variant="primary" className="w-full gap-2" onClick={() => setIsUploadModalOpen(true)}>
          <Plus size={18} />
          Add Data Sources
        </Button>
        <MultiFileUploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} />
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex items-center justify-between px-2 mb-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Database size={12} />
            Data Sources
          </h3>
          <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded font-bold">
            {sources.length}
          </span>
        </div>

        <div className="space-y-2">
          <AnimatePresence initial={false}>
            {sources.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm text-slate-400 text-center py-12 px-4 italic"
              >
                No data sources added yet. Upload files to get started.
              </motion.div>
            ) : (
              sources.map((source) => (
                <DataSourceItem
                  key={source.id}
                  source={source}
                  isActive={activeSourceId === source.id}
                  onSelect={setActiveSource}
                  onRemove={removeSource}
                />
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {sources.length > 0 && (
        <div className="px-4 py-2 flex-shrink-0">
          <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-inner">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">
              Analysis Instructions (Optional)
            </label>
            <textarea
              className="w-full bg-transparent border-none focus:ring-0 text-xs text-slate-600 dark:text-slate-300 resize-none h-20 placeholder:text-slate-400 font-medium leading-relaxed"
              placeholder="e.g. 'Focus on high-value customers' or 'Identify seasonality in the sales data'..."
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              disabled={isAnalyzing}
            />
          </div>
        </div>
      )}

      <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 space-y-3">
        {sources.length > 0 && (
          <Button 
            variant="primary" 
            className="w-full gap-2 py-3 shadow-indigo-100 dark:shadow-none"
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            isLoading={isAnalyzing}
          >
            <Sparkles size={18} />
            {isAnalyzing ? 'Analyzing...' : 'Start Analyzing'}
          </Button>
        )}
        <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
            VI
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">Virgo AI</p>
            <p className="text-[10px] text-slate-500 truncate">Core Analyst Engine</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
