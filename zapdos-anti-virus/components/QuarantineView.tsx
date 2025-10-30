import React from 'react';
import type { Threat } from '../types';
import { QuarantineIcon, ShieldExclamationIcon } from './icons';

interface QuarantineViewProps {
  quarantinedThreats: Threat[];
  setQuarantinedThreats: React.Dispatch<React.SetStateAction<Threat[]>>;
  setThreats: React.Dispatch<React.SetStateAction<Threat[]>>;
}

const QuarantineView: React.FC<QuarantineViewProps> = ({ quarantinedThreats, setQuarantinedThreats, setThreats }) => {

  const handleRestore = (threatToRestore: Threat) => {
    // Remove from quarantine
    setQuarantinedThreats(prev => prev.filter(t => t.id !== threatToRestore.id));
    // Add back to active threats
    setThreats(prev => [...prev, { ...threatToRestore, status: 'detected' }]);
  };
  
  const handleDelete = (threatToDelete: Threat) => {
    // Remove from quarantine permanently
    setQuarantinedThreats(prev => prev.filter(t => t.id !== threatToDelete.id));
  };


  return (
    <div className="animate-fade-in p-8 bg-gray-800/50 rounded-lg">
      <div className="flex items-center mb-6 border-b border-gray-700 pb-4">
        <QuarantineIcon className="h-8 w-8 text-yellow-300 mr-4" />
        <h2 className="text-3xl font-bold">Quarantine</h2>
      </div>
      
      {quarantinedThreats.length === 0 ? (
        <div className="text-center py-12">
          <QuarantineIcon className="h-16 w-16 mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400">The quarantine is empty.</p>
          <p className="text-sm text-gray-500">Detected threats can be moved here for safekeeping.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-4 px-4 pb-2 text-sm font-semibold text-gray-400 border-b border-gray-700">
             <div>Threat</div>
             <div>File Path</div>
             <div className="col-span-2">Actions</div>
          </div>
          <ul className="space-y-2">
            {quarantinedThreats.map((threat) => (
              <li key={threat.id} className="bg-gray-900/50 p-4 rounded-lg grid grid-cols-4 gap-4 items-center">
                
                <div className="flex items-center">
                   <ShieldExclamationIcon className="h-6 w-6 text-yellow-400 mr-3 flex-shrink-0" />
                   <div>
                    <p className="font-semibold text-gray-200">{threat.name}</p>
                    <p className="text-xs text-gray-400">{threat.type}</p>
                   </div>
                </div>
                 
                <p className="text-sm text-gray-400 font-mono truncate">{threat.path}</p>
                
                <div className="col-span-2 flex items-center gap-4">
                  <button 
                    onClick={() => handleRestore(threat)}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-1 px-3 rounded-md text-sm transition-colors"
                  >
                    Restore
                  </button>
                  <button 
                    onClick={() => handleDelete(threat)}
                    className="bg-red-700 hover:bg-red-600 text-white font-semibold py-1 px-3 rounded-md text-sm transition-colors"
                  >
                    Delete
                  </button>
                </div>

              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default QuarantineView;