import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Activity, Download, RefreshCw } from 'lucide-react';
import HomePage from './pages/HomePage';
import UploadAnalysisPage from './pages/UploadAnalysisPage';
import ResultsPage from './pages/ResultsPage';
import InsightsPage from './pages/InsightsPage';
import { useAppContext } from './context/AppContext';

function App() {
  const { results, resetAll, downloadCSV } = useAppContext();

  return (
    <div className="min-h-screen p-6 md:p-8 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Global Header */}
      <header className="flex flex-col md:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="bg-primary/20 p-2 rounded-xl border border-primary/30">
            <Activity className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">ECG Denoising AI</h1>
            <p className="text-sm text-textMuted">1D CNN Autoencoder Dashboard</p>
          </div>
        </Link>
        
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <nav className="flex gap-4 text-sm font-medium">
            <Link to="/" className="text-textMuted hover:text-white transition-colors">Home</Link>
            <Link to="/upload" className="text-textMuted hover:text-white transition-colors">Analysis</Link>
            <Link to="/results" className="text-textMuted hover:text-white transition-colors">Results</Link>
            <Link to="/insights" className="text-textMuted hover:text-white transition-colors">Insights</Link>
          </nav>

          {results && (
            <div className="flex gap-3 ml-0 md:ml-4 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-4">
              <button 
                onClick={resetAll}
                className="px-4 py-2 flex items-center gap-2 rounded-xl bg-surface border border-white/10 hover:bg-surface/80 transition-colors text-sm"
              >
                <RefreshCw className="w-4 h-4" /> Reset
              </button>
              <button 
                onClick={downloadCSV}
                className="px-4 py-2 flex items-center gap-2 rounded-xl bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30 transition-colors text-sm font-medium"
              >
                <Download className="w-4 h-4" /> Export CSV
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/upload" element={<UploadAnalysisPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/insights" element={<InsightsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
