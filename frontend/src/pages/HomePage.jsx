import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowRight, UploadCloud, Cpu, LineChart } from 'lucide-react';
import { motion } from 'framer-motion';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl flex flex-col items-center"
      >
        <div className="bg-primary/20 p-4 rounded-2xl border border-primary/30 mb-6 inline-block">
          <Activity className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Advanced ECG Denoising
        </h1>
        <p className="text-lg text-textMuted mb-8">
          Upload physiological signals, add simulated noise, and clean them using our state-of-the-art 1D CNN Autoencoder. Get real-time visualizations and metrics to evaluate model performance.
        </p>
        
        <button 
          onClick={() => navigate('/upload')}
          className="px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primaryHover transition-colors flex items-center gap-2 text-lg shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
        >
          Start Analysis <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-8"
      >
        <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center">
          <UploadCloud className="w-10 h-10 text-primary mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">1. Upload Data</h3>
          <p className="text-textMuted text-sm">Upload your own CSV signal data or use our built-in sample sets.</p>
        </div>
        <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center">
          <Cpu className="w-10 h-10 text-primary mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">2. Apply Noise</h3>
          <p className="text-textMuted text-sm">Simulate Baseline Wander, Powerline Interference, or Gaussian noise.</p>
        </div>
        <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center">
          <LineChart className="w-10 h-10 text-primary mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">3. Analyze</h3>
          <p className="text-textMuted text-sm">Run the CNN Autoencoder and view interactive results and metrics.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default HomePage;
