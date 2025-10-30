
import React from 'react';
import { SettingsIcon } from './icons';

const SettingsView: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 animate-fade-in">
      <SettingsIcon className="w-24 h-24 mb-4 text-gray-600" />
      <h2 className="text-2xl font-semibold text-gray-400">Settings</h2>
      <p className="mt-2 max-w-sm">
        This section is under construction. Advanced configuration options for scans, updates, and notifications will be available here in a future version.
      </p>
    </div>
  );
};

export default SettingsView;