import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Lightbulb, Zap, BarChart2 } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { useAppContext } from '../context/AppContext';

export default function InsightsPage() {
  const navigate = useNavigate();
  const { results, canRun } = useAppContext();

  if (!canRun && !results) {
    navigate('/upload');
    return null;
  }

  if (!results) {
    return (
      <div className="max-w-4xl mx-auto w-full h-[60vh] glass-card rounded-2xl flex flex-col items-center justify-center text-textMuted border-dashed">
        <Activity className="w-16 h-16 mb-4 opacity-20" />
        <p>No analysis results available. Please run an analysis first to view insights.</p>
        <button 
          onClick={() => navigate('/upload')}
          className="mt-6 px-6 py-2 bg-surface border border-white/10 hover:bg-surface/80 rounded-lg transition-colors text-white"
        >
          Go to Upload
        </button>
      </div>
    );
  }

  const { metrics, original, denoised, noisy } = results;

  // Compute Signal Statistics
  const stats = useMemo(() => {
    if (!denoised || !original) return null;
    
    let sumClean = 0, sumDenoised = 0;
    let minClean = Infinity, maxClean = -Infinity;
    let minDenoised = Infinity, maxDenoised = -Infinity;

    for (let i = 0; i < original.length; i++) {
      const c = original[i];
      const d = denoised[i];
      
      sumClean += c;
      sumDenoised += d;
      
      if (c < minClean) minClean = c;
      if (c > maxClean) maxClean = c;
      
      if (d < minDenoised) minDenoised = d;
      if (d > maxDenoised) maxDenoised = d;
    }

    const meanClean = sumClean / original.length;
    const meanDenoised = sumDenoised / denoised.length;

    let varClean = 0, varDenoised = 0;
    for (let i = 0; i < original.length; i++) {
      varClean += Math.pow(original[i] - meanClean, 2);
      varDenoised += Math.pow(denoised[i] - meanDenoised, 2);
    }
    
    varClean /= original.length;
    varDenoised /= denoised.length;

    return {
      meanClean: meanClean.toFixed(4),
      meanDenoised: meanDenoised.toFixed(4),
      stdClean: Math.sqrt(varClean).toFixed(4),
      stdDenoised: Math.sqrt(varDenoised).toFixed(4),
      minDenoised: minDenoised.toFixed(4),
      maxDenoised: maxDenoised.toFixed(4)
    };
  }, [original, denoised]);

  // Compute Error Data for Chart
  const errorData = useMemo(() => {
    if (!original || !denoised) return [];
    const limit = Math.min(original.length, 1000);
    const data = [];
    for (let i = 0; i < limit; i++) {
      data.push({
        index: i,
        error: Math.abs(original[i] - denoised[i])
      });
    }
    return data;
  }, [original, denoised]);

  // Generate Smart Insights Text
  const smartInsights = useMemo(() => {
    const list = [];
    
    // Quality based insight
    if (metrics.signal_quality_score >= 80) {
      list.push({ title: "Excellent Recovery", text: "The 1D CNN Autoencoder successfully reconstructed the signal, preserving the vital QRS complexes while eliminating the majority of artifacts.", color: "text-success", icon: <Zap className="w-5 h-5 text-success" /> });
    } else if (metrics.signal_quality_score >= 50) {
      list.push({ title: "Moderate Recovery", text: "The model managed to suppress significant noise, but some signal distortion remains. The baseline SNR improvement is positive.", color: "text-yellow-500", icon: <Zap className="w-5 h-5 text-yellow-500" /> });
    } else {
      list.push({ title: "Poor Recovery", text: "The noise level was too extreme for the model to fully recover the underlying physiological features.", color: "text-danger", icon: <Zap className="w-5 h-5 text-danger" /> });
    }

    // Noise level insight
    if (metrics.noise_level === "Low") {
      list.push({ title: "Low Initial Noise", text: "The original signal had minimal noise. The autoencoder successfully passed the signal through with minimal altering, demonstrating low distortion.", color: "text-primary", icon: <Lightbulb className="w-5 h-5 text-primary" /> });
    } else if (metrics.snr_improvement > 5) {
      list.push({ title: "High Noise Suppression", text: `A strong SNR improvement of +${metrics.snr_improvement.toFixed(2)}dB was observed, indicating highly effective filtering of the ${metrics.noise_level.toLowerCase()} noise introduced.`, color: "text-primary", icon: <Lightbulb className="w-5 h-5 text-primary" /> });
    }

    // MSE insight
    if (metrics.mse < 0.05) {
      list.push({ title: "High Fidelity", text: "The extremely low Mean Squared Error (MSE) indicates that the reconstructed signal closely matches the pristine template.", color: "text-text", icon: <Activity className="w-5 h-5 text-text" /> });
    }

    return list;
  }, [metrics]);

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-8 pb-10">
      <div className="mb-2">
        <motion.h2 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-white tracking-tight mb-2 flex items-center gap-3"
        >
          <div className="p-2 bg-primary/20 rounded-xl border border-primary/30">
            <BarChart2 className="w-6 h-6 text-primary" />
          </div>
          Deep Insights
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-textMuted"
        >
          Advanced statistical breakdown and AI-driven analysis of the denoising process.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Stats & Smart Insights */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6 rounded-2xl border-t-4"
            style={{ borderTopColor: '#3b82f6' }}
          >
            <h3 className="text-xl font-bold text-white mb-4">Signal Statistics</h3>
            {stats && (
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-textMuted">Mean (Clean)</span>
                  <span className="font-mono text-white">{stats.meanClean}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-textMuted">Mean (Denoised)</span>
                  <span className="font-mono text-white">{stats.meanDenoised}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-textMuted">Std Dev (Clean)</span>
                  <span className="font-mono text-white">{stats.stdClean}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-textMuted">Std Dev (Denoised)</span>
                  <span className="font-mono text-primary">{stats.stdDenoised}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-textMuted">Amplitude Range</span>
                  <span className="font-mono text-white">[{stats.minDenoised}, {stats.maxDenoised}]</span>
                </div>
              </div>
            )}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <h3 className="text-xl font-bold text-white mb-2">Smart Insights</h3>
            {smartInsights.map((insight, idx) => (
              <div key={idx} className="glass-card p-5 rounded-xl border-l-4 hover:-translate-y-1 transition-transform" style={{ borderLeftColor: 'rgba(59, 130, 246, 0.5)' }}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-white/5 p-2 rounded-lg">
                    {insight.icon}
                  </div>
                  <h4 className={`font-semibold ${insight.color}`}>{insight.title}</h4>
                </div>
                <p className="text-sm text-textMuted leading-relaxed">{insight.text}</p>
              </div>
            ))}
          </motion.div>

        </div>

        {/* Right Column: Error Distribution Graph */}
        <div className="lg:col-span-2 flex flex-col min-w-0">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 rounded-2xl flex-1 flex flex-col h-[600px]"
          >
            <h3 className="text-xl font-bold text-white mb-2">Error Magnitude Distribution</h3>
            <p className="text-sm text-textMuted mb-6">Visualizing the absolute difference `|Clean - Denoised|` over time.</p>
            
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={errorData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorError" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis 
                    dataKey="index" 
                    stroke="#9ca3af" 
                    fontSize={12}
                    tickLine={false}
                    axisLine={{ stroke: '#ffffff20' }}
                  />
                  <YAxis 
                    stroke="#9ca3af" 
                    fontSize={12}
                    tickLine={false}
                    axisLine={{ stroke: '#ffffff20' }}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="error" stroke="#ef4444" fillOpacity={1} fill="url(#colorError)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
