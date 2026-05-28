import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import MetricsPanel from '../components/MetricsPanel';
import SignalChart from '../components/SignalChart';

const ResultsPage = () => {
  const navigate = useNavigate();
  const { results, isProcessing, error, noiseTypes, canRun } = useAppContext();

  // If user navigates directly to results without data, redirect to upload
  useEffect(() => {
    if (!canRun && !results && !isProcessing && !error) {
      navigate('/upload');
    }
  }, [canRun, results, isProcessing, error, navigate]);

  if (error) {
    return (
      <div className="max-w-4xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-danger/20 border border-danger/50 text-danger p-6 rounded-xl text-center"
        >
          <h3 className="text-lg font-bold mb-2">Error Processing Signal</h3>
          <p>{error}</p>
          <button 
            onClick={() => navigate('/upload')}
            className="mt-6 px-6 py-2 bg-danger/20 text-danger border border-danger/50 hover:bg-danger/30 rounded-lg transition-colors"
          >
            Go Back
          </button>
        </motion.div>
      </div>
    );
  }

  if (isProcessing) {
    return (
      <div className="max-w-4xl mx-auto w-full h-[60vh] glass-card rounded-2xl flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-surface border-t-primary rounded-full animate-spin mb-6" />
        <h3 className="text-xl font-bold text-white mb-2">Processing Signal...</h3>
        <p className="text-textMuted">Applying 1D CNN Denoising Autoencoder</p>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="max-w-4xl mx-auto w-full h-[60vh] glass-card rounded-2xl flex flex-col items-center justify-center text-textMuted border-dashed">
        <Activity className="w-16 h-16 mb-4 opacity-20" />
        <p>No results available. Please run an analysis first.</p>
        <button 
          onClick={() => navigate('/upload')}
          className="mt-6 px-6 py-2 bg-surface border border-white/10 hover:bg-surface/80 rounded-lg transition-colors text-white"
        >
          Go to Upload
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-8"
      >
        <div className="mb-2">
          <h2 className="text-2xl font-bold text-white mb-2">Analysis Results</h2>
          <p className="text-textMuted text-sm">Review the denoised signal performance metrics and visualizations.</p>
        </div>

        <MetricsPanel metrics={results.metrics} />
        
        <div className="space-y-6">
          <SignalChart 
            title="Overlay Comparison" 
            data={results} 
            type="overlay" 
          />
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {results.original && noiseTypes.length > 0 && (
              <SignalChart 
                title="Original Clean Signal" 
                data={results} 
                type="clean" 
              />
            )}
            {results.noisy && noiseTypes.length > 0 && (
              <SignalChart 
                title="Noisy Signal" 
                data={results} 
                type="noisy" 
              />
            )}
            {results.denoised && (
              <SignalChart 
                title="Denoised Output" 
                data={results} 
                type="denoised" 
              />
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ResultsPage;
