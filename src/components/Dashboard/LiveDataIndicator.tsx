import React from 'react';
import { Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { useRealTimeUpdates } from '../../hooks/useRealTimeUpdates';

export const LiveDataIndicator: React.FC = () => {
  const { isConnected, lastUpdate, refreshData } = useRealTimeUpdates();

  const formatLastUpdate = (timestamp: string | null) => {
    if (!timestamp) return 'Never';
    
    const now = new Date();
    const updateTime = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - updateTime.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    return `${Math.floor(diffInSeconds / 3600)}h ago`;
  };

  return (
    <div className="flex items-center space-x-3 text-sm">
      <div className="flex items-center space-x-2">
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${
          isConnected 
            ? 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-300' 
            : 'bg-error-100 text-error-700 dark:bg-error-900/20 dark:text-error-300'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            isConnected ? 'bg-success-500 animate-pulse' : 'bg-error-500'
          }`} />
          {isConnected ? (
            <Wifi className="w-3 h-3" />
          ) : (
            <WifiOff className="w-3 h-3" />
          )}
          <span className="text-xs font-medium">
            {isConnected ? 'Live' : 'Offline'}
          </span>
        </div>
      </div>

      <div className="text-gray-500 dark:text-gray-400">
        <span className="text-xs">
          Last update: {formatLastUpdate(lastUpdate)}
        </span>
      </div>

      <button
        onClick={refreshData}
        className="flex items-center space-x-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
        title="Refresh data"
      >
        <RefreshCw className="w-3 h-3" />
        <span className="text-xs">Refresh</span>
      </button>
    </div>
  );
};