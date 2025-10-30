import React from 'react';
import type { View } from '../types';
import { DashboardIcon, ScanIcon, SettingsIcon, UpdatesIcon, HistoryIcon, QuarantineIcon } from './icons';

interface SideNavProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  view: View;
  isActive: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center p-3 my-1 rounded-lg transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
        isActive
          ? 'bg-cyan-500/20 text-cyan-300'
          : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
      }`}
    >
      {icon}
      <span className="ml-4 font-medium">{label}</span>
    </button>
  );
};


const SideNav: React.FC<SideNavProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { view: 'dashboard' as View, label: 'Dashboard', icon: <DashboardIcon /> },
    { view: 'scan' as View, label: 'Virus Scan', icon: <ScanIcon /> },
    { view: 'quarantine' as View, label: 'Quarantine', icon: <QuarantineIcon /> },
    { view: 'updates' as View, label: 'Updates', icon: <UpdatesIcon /> },
    { view: 'history' as View, label: 'History', icon: <HistoryIcon /> },
    { view: 'settings' as View, label: 'Settings', icon: <SettingsIcon /> },
  ];

  return (
    <nav className="w-64 bg-gray-800/60 backdrop-blur-lg border-r border-gray-700/50 p-4 flex-shrink-0 flex flex-col">
      <div className="flex items-center mb-8">
      </div>
      
      <ul>
        {navItems.map((item) => (
          <li key={item.view}>
            <NavItem
              icon={item.icon}
              label={item.label}
              view={item.view}
              isActive={activeView === item.view}
              onClick={() => setActiveView(item.view)}
            />
          </li>
        ))}
      </ul>
      <div className="mt-auto text-center text-xs text-gray-500">
        <p>Zapdos Antivirus Engine&trade;</p>
        <p>&copy; 2024. All rights reserved.</p>
      </div>
    </nav>
  );
};

export default SideNav;