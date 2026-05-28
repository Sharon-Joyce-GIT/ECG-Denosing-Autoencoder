import React from 'react';
import { motion } from 'framer-motion';

const MetricCard = ({ title, value, unit, highlightColor, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.3 }}
    className="glass-card p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden"
  >
    {highlightColor && (
      <div 
        className="absolute left-0 top-0 bottom-0 w-1" 
        style={{ backgroundColor: highlightColor }} 
      />
    )}
    <span className="text-textMuted text-sm font-medium">{title}</span>
    <div className="mt-2 flex items-baseline gap-1">
      <span className="text-2xl font-bold text-white">
        {value}
      </span>
      {unit && <span className="text-textMuted text-sm">{unit}</span>}
    </div>
  </motion.div>
);

export default function MetricsPanel({ metrics }) {
  if (!metrics) return null;

  const getSqsColor = (score) => {
    if (score >= 80) return '#10b981'; // green
    if (score >= 50) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  const getNoiseColor = (level) => {
    if (level === 'Low') return '#10b981';
    if (level === 'Medium') return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
      <MetricCard 
        title="Signal Quality Score" 
        value={metrics.signal_quality_score ?? 100} 
        unit="/ 100"
        highlightColor={getSqsColor(metrics.signal_quality_score ?? 100)}
        delay={0.1} 
      />
      <MetricCard 
        title="Noise Level" 
        value={metrics.noise_level || 'Low'} 
        highlightColor={getNoiseColor(metrics.noise_level || 'Low')}
        delay={0.2} 
      />
      <MetricCard 
        title="MSE" 
        value={metrics.mse?.toFixed(4) || '0.0000'} 
        delay={0.3} 
      />
      <MetricCard 
        title="Final SNR" 
        value={metrics.snr_after !== 'inf' ? metrics.snr_after : '∞'} 
        unit={metrics.snr_after !== 'inf' ? 'dB' : ''}
        delay={0.4} 
      />
      <MetricCard 
        title="SNR Improvement" 
        value={metrics.snr_improvement > 0 ? `+${metrics.snr_improvement.toFixed(2)}` : (metrics.snr_improvement?.toFixed(2) || '0.00')} 
        unit="dB"
        highlightColor={metrics.snr_improvement > 0 ? '#10b981' : undefined}
        delay={0.5} 
      />
    </div>
  );
}
