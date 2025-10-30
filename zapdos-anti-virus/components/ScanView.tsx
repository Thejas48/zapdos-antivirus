import React, { useState, useCallback } from 'react';
import type { Threat, ScanStatus, ScanResult, GeminiThreatAnalysis } from '../types';
import { scanFileContent } from '../services/geminiService';
import { UploadIcon, SpinnerIcon, ShieldExclamationIcon, ShieldCheckIcon, QuarantineIcon } from './icons';

interface ScanViewProps {
  threats: Threat[];
  setThreats: React.Dispatch<React.SetStateAction<Threat[]>>;
  setLastScan: React.Dispatch<React.SetStateAction<Date>>;
  setScanHistory: React.Dispatch<React.SetStateAction<ScanResult[]>>;
  setQuarantinedThreats: React.Dispatch<React.SetStateAction<Threat[]>>;
}

const ScanView: React.FC<ScanViewProps> = ({ setThreats, setLastScan, setScanHistory, setQuarantinedThreats }) => {
  const [scanStatus, setScanStatus] = useState<ScanStatus>('idle');
  const [scanResult, setScanResult] = useState<GeminiThreatAnalysis | null>(null);
  const [detectedThreat, setDetectedThreat] = useState<Threat | null>(null);
  const [scannedFile, setScannedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileScan = useCallback(async (file: File) => {
    if (!file) return;

    if (!file.type.startsWith('text/') && !/\.(js|py|bat|sh|ps1|vbs|css|html)$/.test(file.name)) {
        setError("Invalid file type. Please upload a text or script file for analysis.");
        return;
    }

    setScanStatus('scanning');
    setError(null);
    setScanResult(null);
    setScannedFile(file);
    setDetectedThreat(null);

    try {
        const fileContent = await file.text();
        const result = await scanFileContent(file.name, fileContent);
        setScanResult(result);

        const scanDate = new Date();
        let foundThreat: Threat | null = null;

        if (result.isThreat) {
            foundThreat = {
                id: `threat-${Date.now()}`,
                name: result.threatName,
                type: result.threatType,
                path: file.name,
                status: 'detected',
                explanation: result.explanation,
            };
            setThreats(prev => [...prev, foundThreat!]);
            setDetectedThreat(foundThreat);
        }

        setScanHistory(prev => [{
            id: `scan-${Date.now()}`,
            date: scanDate,
            fileName: file.name,
            threatFound: foundThreat
        }, ...prev]);

        setLastScan(scanDate);
        setScanStatus('complete');

    } catch (e) {
        const err = e as Error;
        setError(err.message || 'An unknown error occurred during the scan.');
        setScanStatus('error');
    }
  }, [setLastScan, setScanHistory, setThreats]);
  
  const handleQuarantine = () => {
    if (!detectedThreat) return;

    // Move from active threats to quarantined threats
    setThreats(prev => prev.filter(t => t.id !== detectedThreat.id));
    setQuarantinedThreats(prev => [...prev, { ...detectedThreat, status: 'quarantined' }]);
    
    // Reset the view
    resetScan();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileScan(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileScan(e.dataTransfer.files[0]);
    }
  };

  const handleDragEvents = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if(e.type === 'dragover') setIsDragOver(true);
    if(e.type === 'dragleave' || e.type === 'drop') setIsDragOver(false);
  }

  const resetScan = () => {
    setScanStatus('idle');
    setScanResult(null);
    setError(null);
    setScannedFile(null);
    setDetectedThreat(null);
  }

  const renderContent = () => {
    switch (scanStatus) {
      case 'scanning':
        return (
          <div className="text-center">
            <SpinnerIcon className="h-16 w-16 mx-auto text-cyan-400 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Analyzing File...</h2>
            <p className="text-gray-400 font-mono">{scannedFile?.name}</p>
          </div>
        );
      case 'complete':
        if (scanResult?.isThreat) {
          return (
            <div>
              <div className="flex items-center mb-6">
                <ShieldExclamationIcon className="h-12 w-12 text-red-400 mr-4 flex-shrink-0" />
                <div>
                  <h2 className="text-3xl font-bold">Threat Detected</h2>
                  <p className="text-gray-400 font-mono">{scannedFile?.name}</p>
                </div>
              </div>
              <div className="bg-gray-900/50 p-4 rounded-lg">
                <p><strong className="text-red-400">Name:</strong> {scanResult.threatName}</p>
                <p><strong className="text-red-400">Type:</strong> {scanResult.threatType}</p>
                <p className="mt-2"><strong className="text-red-400">AI Analysis:</strong> {scanResult.explanation}</p>
              </div>
              <div className="flex items-center gap-4 mt-6">
                <button onClick={handleQuarantine} className="bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center">
                    <QuarantineIcon className="h-5 w-5 mr-2"/>
                    Quarantine
                </button>
                <button onClick={resetScan} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    Ignore
                </button>
              </div>
            </div>
          )
        }
        return (
          <div>
            <div className="flex items-center mb-6">
              <ShieldCheckIcon className="h-12 w-12 text-green-400 mr-4" />
              <div>
                <h2 className="text-3xl font-bold">File is Clean</h2>
                <p className="text-gray-400">No threats were detected in <span className="font-mono">{scannedFile?.name}</span>.</p>
              </div>
            </div>
             <button onClick={resetScan} className="mt-6 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Scan Another File
              </button>
          </div>
        );
      case 'error':
        return (
             <div>
              <div className="flex items-center mb-6">
                <ShieldExclamationIcon className="h-12 w-12 text-yellow-400 mr-4" />
                <div>
                  <h2 className="text-3xl font-bold">Scan Error</h2>
                  <p className="text-yellow-400">{error}</p>
                </div>
              </div>
              <button onClick={resetScan} className="mt-6 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Try Again
              </button>
            </div>
        );
      case 'idle':
      default:
        return (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragEvents}
            onDragLeave={handleDragEvents}
            className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors duration-300 ${isDragOver ? 'border-cyan-400 bg-gray-700/50' : 'border-gray-600 hover:border-gray-500'}`}
          >
            <input
              type="file"
              id="file-upload"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileChange}
              accept=".txt,.js,.py,.bat,.sh,.ps1,.vbs,.css,.html"
            />
            <UploadIcon className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Scan a File</h2>
            <p className="text-gray-400 mb-6">Drag and drop a file here, or click to select a file.</p>
            {error && <p className="text-red-400 text-sm mt-4">{error}</p>}
             <label htmlFor="file-upload" className="cursor-pointer bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-cyan-500 transition-colors duration-300 shadow-lg shadow-cyan-500/20">
                Browse File
            </label>
            <p className="text-xs text-gray-500 mt-4">Supported: .txt, .js, .py, .bat, .sh, etc.</p>
          </div>
        );
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="p-8 bg-gray-800/50 rounded-lg">
        {renderContent()}
      </div>
    </div>
  );
};

export default ScanView;