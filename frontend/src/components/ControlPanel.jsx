import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap, Waves, Play } from 'lucide-react';
import clsx from 'clsx';

const noiseOptions = [
  { id: 'gaussian', label: 'Gaussian Noise', icon: Waves },
  { id: 'baseline_wander', label: 'Baseline Wander', icon: Activity },
  { id: 'powerline', label: 'Powerline (50Hz)', icon: Zap },
];

export default function ControlPanel({ noiseTypes, setNoiseTypes, onRunDenoising, isProcessing, canRun }) {
  const toggleNoise = (id) => {
    if (noiseTypes.includes(id)) {
      setNoiseTypes(noiseTypes.filter(n => n !== id));
    } else {
      setNoiseTypes([...noiseTypes, id]);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass-card p-6 rounded-2xl flex flex-col space-y-6"
    >
      <div>
        <h3 className="text-lg font-medium text-text mb-4">Simulate Noise</h3>
        <div className="space-y-3">
          {noiseOptions.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => toggleNoise(id)}
              className={clsx(
                "w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-200",
                noiseTypes.includes(id) 
                  ? "bg-danger/20 border-danger/50 text-danger" 
                  : "bg-surface border-white/5 text-textMuted hover:border-white/20 hover:text-text"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{label}</span>
              <div className={clsx(
                "ml-auto w-4 h-4 rounded-full border-2 transition-colors",
                noiseTypes.includes(id) ? "border-danger bg-danger/50" : "border-white/20"
              )} />
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onRunDenoising}
        disabled={!canRun || isProcessing}
        className={clsx(
          "w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg",
          canRun && !isProcessing
            ? "bg-primary text-white hover:bg-primary/90 hover:shadow-primary/20 active:scale-95"
            : "bg-surface border border-white/5 text-textMuted cursor-not-allowed opacity-50"
        )}
      >
        {isProcessing ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Play className="w-5 h-5 fill-current" />
            Run Denoising
          </>
        )}
      </button>
    </motion.div>
  );
}
