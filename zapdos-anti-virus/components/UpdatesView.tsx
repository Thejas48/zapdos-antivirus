import React, { useState, useEffect } from 'react';
import { UpdatesIcon, SpinnerIcon, ShieldCheckIcon } from './icons';

type UpdateStatus = 'idle' | 'checking' | 'updated';

const UpdatesView: React.FC = () => {
    const [status, setStatus] = useState<UpdateStatus>('idle');
    const [lastChecked, setLastChecked] = useState<Date | null>(null);

    const handleCheckForUpdates = () => {
        setStatus('checking');
    };

    useEffect(() => {
        if (status === 'checking') {
            const timer = setTimeout(() => {
                setStatus('updated');
                setLastChecked(new Date());
            }, 2500); // Simulate network request
            return () => clearTimeout(timer);
        }
    }, [status]);
    
    const renderStatus = () => {
        switch(status) {
            case 'checking':
                return (
                    <>
                        <SpinnerIcon className="w-24 h-24 mb-4 text-cyan-400" />
                        <h2 className="text-2xl font-semibold text-gray-400">Checking for updates...</h2>
                        <p className="mt-2 max-w-sm">
                            Contacting update servers to download the latest security intelligence.
                        </p>
                    </>
                );
            case 'updated':
                 return (
                    <>
                        <ShieldCheckIcon className="w-24 h-24 mb-4 text-green-400" />
                        <h2 className="text-2xl font-semibold text-gray-400">You're up to date</h2>
                        <p className="mt-2 max-w-sm">
                            Your virus and threat definitions are current.
                        </p>
                        <button 
                            onClick={handleCheckForUpdates}
                            className="mt-6 bg-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-500 transition-colors"
                        >
                            Check Again
                        </button>
                    </>
                );
            case 'idle':
            default:
                return (
                    <>
                        <UpdatesIcon className="w-24 h-24 mb-4 text-gray-500" />
                        <h2 className="text-2xl font-semibold text-gray-400">Security Intelligence</h2>
                        <p className="mt-2 max-w-sm">
                           Keep your protection current by regularly checking for new virus and threat definitions.
                        </p>
                        <button 
                            onClick={handleCheckForUpdates}
                            className="mt-6 bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-cyan-500 transition-colors duration-300 shadow-lg shadow-cyan-500/20"
                        >
                            Check for Updates
                        </button>
                    </>
                );
        }
    }

    return (
        <div className="animate-fade-in p-8 bg-gray-800/50 rounded-lg">
            <div className="flex flex-col items-center justify-center h-full text-center">
                {renderStatus()}
            </div>
             <div className="mt-8 text-center text-sm text-gray-400 border-t border-gray-700 pt-4">
                <p>Database Version: <span className="font-mono">{`1.415.${new Date().getHours() * 50}.0`}</span></p>
                <p>Last update check: <span className="font-mono">{lastChecked ? lastChecked.toLocaleString() : 'Never'}</span></p>
            </div>
        </div>
    );
};

export default UpdatesView;