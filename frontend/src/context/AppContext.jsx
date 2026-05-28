import React, { createContext, useState, useContext } from 'react';
import { api } from '../services/api';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppContextProvider = ({ children }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [useSample, setUseSample] = useState(false);
  const [noiseTypes, setNoiseTypes] = useState([]);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const resetResults = () => {
    setResults(null);
    setError(null);
  };

  const resetAll = () => {
    setSelectedFile(null);
    setUseSample(false);
    setNoiseTypes([]);
    resetResults();
  };

  const runDenoising = async () => {
    setIsProcessing(true);
    setError(null);
    try {
      const data = await api.denoiseSignal(selectedFile, useSample, noiseTypes);
      setResults(data);
      return true; // Indicate success
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'An error occurred during processing.');
      return false; // Indicate failure
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadCSV = () => {
    if (!results || !results.denoised) return;
    
    const csvContent = "data:text/csv;charset=utf-8," + results.denoised.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "denoised_signal.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const value = {
    selectedFile,
    setSelectedFile,
    useSample,
    setUseSample,
    noiseTypes,
    setNoiseTypes,
    isProcessing,
    setIsProcessing,
    results,
    setResults,
    error,
    setError,
    resetResults,
    resetAll,
    runDenoising,
    downloadCSV,
    canRun: selectedFile || useSample
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
