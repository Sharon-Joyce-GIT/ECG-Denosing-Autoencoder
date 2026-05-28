import React, { useRef } from 'react';
import { Upload, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export default function UploadSection({ onFileUpload, onUseSample, selectedFile }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center space-y-4"
    >
      <div 
        className="border-2 border-dashed border-primary/50 hover:border-primary/80 transition-colors rounded-xl p-8 w-full flex flex-col items-center justify-center cursor-pointer group"
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload className="w-12 h-12 text-primary/70 group-hover:text-primary mb-3 transition-colors" />
        <p className="text-textMuted text-sm text-center">
          {selectedFile ? (
            <span className="text-success font-medium flex items-center gap-2">
              <FileText className="w-4 h-4" /> {selectedFile.name}
            </span>
          ) : (
            <>Drag and drop your ECG CSV file here, or <span className="text-primary font-medium">browse</span></>
          )}
        </p>
        <input 
          type="file" 
          accept=".csv" 
          className="hidden" 
          ref={fileInputRef}
          onChange={handleFileChange}
        />
      </div>

      <div className="flex items-center w-full gap-4">
        <div className="h-px bg-white/10 flex-1"></div>
        <span className="text-xs text-textMuted uppercase tracking-wider">OR</span>
        <div className="h-px bg-white/10 flex-1"></div>
      </div>

      <button
        onClick={onUseSample}
        className="w-full py-3 px-4 bg-surface hover:bg-surface/80 border border-white/10 rounded-xl text-sm font-medium transition-all active:scale-95 text-text"
      >
        Use Sample Data
      </button>
    </motion.div>
  );
}
