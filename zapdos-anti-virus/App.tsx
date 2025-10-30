import React, { useState } from 'react';
import SideNav from './components/SideNav';
import DashboardView from './components/DashboardView';
import ScanView from './components/ScanView';
import SettingsView from './components/SettingsView';
import UpdatesView from './components/UpdatesView';
import HistoryView from './components/HistoryView';
import QuarantineView from './components/QuarantineView';
import { ShieldCheckIcon, TitleIcon } from './components/icons';
import type { View, Threat, ScanResult } from './types';


const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [threats, setThreats] = useState<Threat[]>([]);
  const [quarantinedThreats, setQuarantinedThreats] = useState<Threat[]>([]);
  const [lastScan, setLastScan] = useState<Date | null>(null);
  const [scanHistory, setScanHistory] = useState<ScanResult[]>([]);

  const allThreats = [...threats, ...quarantinedThreats];

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView threats={allThreats} lastScan={lastScan} setActiveView={setActiveView} />;
      case 'scan':
        return <ScanView setThreats={setThreats} threats={threats} setLastScan={setLastScan} setScanHistory={setScanHistory} setQuarantinedThreats={setQuarantinedThreats} />;
      case 'quarantine':
        return <QuarantineView quarantinedThreats={quarantinedThreats} setQuarantinedThreats={setQuarantinedThreats} setThreats={setThreats} />;
      case 'settings':
        return <SettingsView />;
      case 'updates':
        return <UpdatesView />;
      case 'history':
        return <HistoryView scanHistory={scanHistory} />;
      default:
        return <DashboardView threats={allThreats} lastScan={lastScan} setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-200 font-sans antialiased">
      <SideNav activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700/50 p-4 flex items-center shadow-lg">
          <TitleIcon />
          <h1 className="text-xl font-semibold ml-3">Zapdos Security Center</h1>
        </header>
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderView()}
        </div>
        <footer className="bg-gray-900/80 border-t border-gray-700/50 px-6 py-2 text-xs text-gray-400 flex items-center justify-between">
           <div className="flex items-center">
             <ShieldCheckIcon className="h-4 w-4 text-green-500" />
             <span className="ml-2">System Protected | Real-time protection is on</span>
           </div>
           <span>v2.0.0</span>
        </footer>
      </main>
    </div>
  );
};

export default App;