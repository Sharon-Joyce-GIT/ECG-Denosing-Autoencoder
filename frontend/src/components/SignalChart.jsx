import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { motion } from 'framer-motion';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 rounded-lg border-white/10 text-xs">
        <p className="text-textMuted mb-2">Sample: {label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-text/90 font-medium">{entry.name}:</span>
            <span className="text-text font-bold">{entry.value.toFixed(4)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function SignalChart({ data, title, type = 'single' }) {
  // Format data for Recharts
  const chartData = useMemo(() => {
    if (!data) return [];
    
    // Only take the first 1000 points to ensure smooth rendering if dataset is huge
    const limit = Math.min(data.original?.length || 0, 1000);
    const result = [];
    
    for (let i = 0; i < limit; i++) {
      const point = { index: i };
      if (data.original) point.Clean = data.original[i];
      if (data.noisy) point.Noisy = data.noisy[i];
      if (data.denoised) point.Denoised = data.denoised[i];
      result.push(point);
    }
    return result;
  }, [data]);

  if (!chartData.length) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 rounded-2xl h-[400px] flex flex-col"
    >
      <h3 className="text-lg font-medium text-text mb-4">{title}</h3>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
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
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            
            {type === 'clean' && (
              <Line type="monotone" dataKey="Clean" stroke="#10b981" strokeWidth={1.5} dot={false} isAnimationActive={false} />
            )}
            {type === 'noisy' && (
              <Line type="monotone" dataKey="Noisy" stroke="#ef4444" strokeWidth={1.5} dot={false} isAnimationActive={false} />
            )}
            {type === 'denoised' && (
              <Line type="monotone" dataKey="Denoised" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={true} />
            )}
            
            {type === 'overlay' && (
              <>
                <Line type="monotone" dataKey="Clean" stroke="#10b981" strokeWidth={1.5} strokeOpacity={0.5} dot={false} isAnimationActive={false} />
                <Line type="monotone" dataKey="Noisy" stroke="#ef4444" strokeWidth={1.5} strokeOpacity={0.3} dot={false} isAnimationActive={false} />
                <Line type="monotone" dataKey="Denoised" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={true} />
              </>
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
