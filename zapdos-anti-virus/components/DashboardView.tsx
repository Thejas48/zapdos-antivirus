
import React from 'react';
import type { Threat, View } from '../types';
import { ShieldCheckIcon, ShieldExclamationIcon, ScanIcon, HistoryIcon } from './icons';

interface DashboardViewProps {
  threats: Threat[];
  lastScan: Date | null;
  setActiveView: (view: View) => void;
}

const StatusCard: React.FC<{ icon: React.ReactNode; title: string; value: string; colorClass: string }> = ({ icon, title, value, colorClass }) => (
    <div className="bg-gray-800/50 rounded-lg p-4 flex items-center">
        <div className={`mr-4 p-3 rounded-full ${colorClass}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-lg font-semibold">{value}</p>
        </div>
    </div>
);


const DashboardView: React.FC<DashboardViewProps> = ({ threats, lastScan, setActiveView }) => {
  const isProtected = threats.length === 0;

  return (
    <div className="animate-fade-in">
      <div className={`p-6 rounded-lg mb-8 flex items-center ${isProtected ? 'bg-green-500/10 text-green-300' : 'bg-red-500/10 text-red-300'}`}>
        {isProtected ? <ShieldCheckIcon className="h-16 w-16 mr-6" /> : <ShieldExclamationIcon className="h-16 w-16 mr-6" />}
        <div>
          <h2 className="text-3xl font-bold">{isProtected ? 'You are protected.' : 'Your PC is at risk.'}</h2>
          <p className="text-lg mt-1">{isProtected ? 'No threats found on your system. Your protection is active.' : `${threats.length} threat(s) found. A scan is recommended.`}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatusCard 
            icon={<ScanIcon className="h-6 w-6 text-white"/>}
            title="Last Scan"
            value={lastScan ? lastScan.toLocaleString() : 'Never'}
            colorClass="bg-blue-500/50"
        />
        <StatusCard 
            icon={<ShieldExclamationIcon className="h-6 w-6 text-white"/>}
            title="Threats Detected"
            value={threats.length.toString()}
            colorClass={isProtected ? "bg-green-500/50" : "bg-red-500/50"}
        />
         <StatusCard 
            icon={<HistoryIcon className="h-6 w-6 text-white"/>}
            title="Database Version"
            value={`v${new Date().toISOString().slice(2, 10).replace(/-/g, '')}`}
            colorClass="bg-purple-500/50"
        />
      </div>

      <div className="bg-gray-800/50 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-semibold mb-4">Keep your system secure</h3>
        <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
          Regular scans help protect your computer from malware and other security threats. Run a quick scan to check the most common locations.
        </p>
        <button
          onClick={() => setActiveView('scan')}
          className="bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-cyan-500 transition-colors duration-300 shadow-lg shadow-cyan-500/20 flex items-center mx-auto"
        >
          <ScanIcon className="h-5 w-5 mr-2" />
          Run Quick Scan
        </button>
      </div>
    </div>
  );
};

export default DashboardView;