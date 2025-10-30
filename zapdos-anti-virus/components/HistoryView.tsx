import React from 'react';
import type { ScanResult } from '../types';
import { HistoryIcon, ShieldCheckIcon, ShieldExclamationIcon } from './icons';

interface HistoryViewProps {
  scanHistory: ScanResult[];
}

const HistoryView: React.FC<HistoryViewProps> = ({ scanHistory }) => {
  return (
    <div className="animate-fade-in p-8 bg-gray-800/50 rounded-lg">
      <div className="flex items-center mb-6 border-b border-gray-700 pb-4">
        <HistoryIcon className="h-8 w-8 text-gray-300 mr-4" />
        <h2 className="text-3xl font-bold">Scan History</h2>
      </div>
      
      {scanHistory.length === 0 ? (
        <div className="text-center py-12">
          <HistoryIcon className="h-16 w-16 mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400">No scan history available.</p>
          <p className="text-sm text-gray-500">Perform a scan to see the results here.</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {scanHistory.map((scan) => (
            <li key={scan.id} className="bg-gray-900/50 p-4 rounded-lg flex items-center justify-between">
              <div className="flex items-center">
                {scan.threatFound ? (
                  <ShieldExclamationIcon className="h-8 w-8 text-red-400 mr-4" />
                ) : (
                  <ShieldCheckIcon className="h-8 w-8 text-green-400 mr-4" />
                )}
                <div>
                  <p className="font-semibold text-gray-200">{scan.threatFound ? 'Threat detected' : 'No threat found'}</p>
                  <p className="text-sm text-gray-400 font-mono">{scan.fileName}</p>
                </div>
              </div>
               <div>
                  {scan.threatFound && <p className="text-sm font-semibold text-red-400">{scan.threatFound.name}</p>}
                  <p className="text-xs text-gray-500 text-right">{scan.date.toLocaleString()}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HistoryView;