import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import UploadSection from '../components/UploadSection';
import ControlPanel from '../components/ControlPanel';

const UploadAnalysisPage = () => {
  const navigate = useNavigate();
  const {
    selectedFile,
    setSelectedFile,
    setUseSample,
    noiseTypes,
    setNoiseTypes,
    runDenoising,
    resetResults,
    canRun
  } = useAppContext();

  const handleFileUpload = (file) => {
    setSelectedFile(file);
    setUseSample(false);
    resetResults();
  };

  const handleUseSample = () => {
    setUseSample(true);
    setSelectedFile(null);
    resetResults();
  };

  const handleRunDenoising = async () => {
    navigate('/results'); // Navigate first so user sees processing state
    await runDenoising();
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 w-full">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Upload Data</h2>
        <p className="text-textMuted text-sm mb-6">Select a CSV file containing physiological signal data or use our built-in sample.</p>
        <UploadSection 
          onFileUpload={handleFileUpload} 
          onUseSample={handleUseSample}
          selectedFile={selectedFile}
        />
      </div>

      <AnimatePresence>
        {canRun && (
          <div className="mt-4">
            <h2 className="text-2xl font-bold text-white mb-2">Analysis Controls</h2>
            <p className="text-textMuted text-sm mb-6">Configure noise simulation parameters before running the denoising autoencoder.</p>
            <ControlPanel 
              noiseTypes={noiseTypes}
              setNoiseTypes={setNoiseTypes}
              onRunDenoising={handleRunDenoising}
              isProcessing={false} // Processing state is handled on the Results page
              canRun={canRun}
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UploadAnalysisPage;
