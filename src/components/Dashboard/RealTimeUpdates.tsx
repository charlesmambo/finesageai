import React, { useState } from 'react';
import { 
  Bell, 
  Wifi, 
  WifiOff, 
  RefreshCw, 
  X, 
  Clock, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  AlertTriangle,
  CheckCircle,
  Minimize2,
  Maximize2
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useRealTimeUpdates } from '../../hooks/useRealTimeUpdates';
import { formatCurrency } from '../../utils/helpers';

export const RealTimeUpdates: React.FC = () => {
  const { updates, isConnected, lastUpdate, clearUpdates, refreshData } = useRealTimeUpdates();
  const [isMinimized, setIsMinimized] = useState(false);
  const [showNotifications, setShowNotifications] = useState(true);

  const getUpdateIcon = (type: string) => {
    switch (type) {
      case 'transaction':
        return <DollarSign className="w-4 h-4" />;
      case 'balance':
        return <TrendingUp className="w-4 h-4" />;
      case 'investment':
        return <TrendingUp className="w-4 h-4" />;
      case 'goal':
        return <Target className="w-4 h-4" />;
      case 'budget':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const getUpdateColor = (type: string) => {
    switch (type) {
      case 'transaction':
        return 'text-primary-600 bg-primary-100 dark:bg-primary-900/20';
      case 'balance':
        return 'text-success-600 bg-success-100 dark:bg-success-900/20';
      case 'investment':
        return 'text-secondary-600 bg-secondary-100 dark:bg-secondary-900/20';
      case 'goal':
        return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20';
      case 'budget':
        return 'text-warning-600 bg-warning-100 dark:bg-warning-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-700';
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const updateTime = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - updateTime.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  if (!showNotifications) return null;

  return (
    <div className="fixed top-4 right-4 z-50 w-72 sm:w-80 max-w-[calc(100vw-2rem)]">
      <Card className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className={`p-1 rounded-full ${isConnected ? 'bg-success-100 dark:bg-success-900/20' : 'bg-error-100 dark:bg-error-900/20'}`}>
              {isConnected ? (
                <Wifi className="w-3 h-3 text-success-600" />
              ) : (
                <WifiOff className="w-3 h-3 text-error-600" />
              )}
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Live Updates</h3>
            {lastUpdate && (
              <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline">
                {formatTimeAgo(lastUpdate)}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              icon={<RefreshCw className="w-3 h-3" />}
              onClick={refreshData}
              className="p-1"
            />
            <Button
              variant="ghost"
              size="sm"
              icon={isMinimized ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 hidden sm:inline-flex"
            />
            <Button
              variant="ghost"
              size="sm"
              icon={<X className="w-3 h-3" />}
              onClick={() => setShowNotifications(false)}
              className="p-1"
            />
          </div>
        </div>

        {/* Connection Status */}
        <div className={`flex items-center space-x-2 p-2 rounded-lg mb-4 ${
          isConnected 
            ? 'bg-success-50 dark:bg-success-900/20 text-success-700 dark:text-success-300' 
            : 'bg-error-50 dark:bg-error-900/20 text-error-700 dark:text-error-300'
        }`}>
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success-500 animate-pulse' : 'bg-error-500'}`} />
          <span className="text-xs font-medium">
            {isConnected ? 'Connected to live data' : 'Reconnecting...'}
          </span>
        </div>

        {/* Updates List */}
        {!isMinimized && (
          <div className="space-y-3 max-h-80 sm:max-h-96 overflow-y-auto">
            {updates.length === 0 ? (
              <div className="text-center py-6 sm:py-8">
                <Bell className="w-6 sm:w-8 h-6 sm:h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">No recent updates</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">Live data will appear here</p>
              </div>
            ) : (
              updates.map((update) => (
                <div
                  key={update.id}
                  className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className={`p-2 rounded-full flex-shrink-0 ${getUpdateColor(update.type)}`}>
                    {getUpdateIcon(update.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate pr-2">
                        {update.title}
                      </h4>
                      <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
                        {formatTimeAgo(update.timestamp)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                      {update.message}
                    </p>
                    {update.data && (
                      <div className="mt-2 text-xs">
                        {update.type === 'transaction' && update.data.amount && (
                          <span className={`font-medium ${
                            update.data.amount > 0 ? 'text-success-600' : 'text-error-600'
                          }`}>
                            {update.data.amount > 0 ? '+' : ''}{formatCurrency(update.data.amount)}
                          </span>
                        )}
                        {update.type === 'investment' && update.data.change && (
                          <span className={`font-medium ${
                            update.data.change > 0 ? 'text-success-600' : 'text-error-600'
                          }`}>
                            {update.data.change > 0 ? '+' : ''}{update.data.change}%
                          </span>
                        )}
                        {update.type === 'goal' && update.data.progress && (
                          <span className="font-medium text-primary-600">
                            {update.data.progress}% complete
                          </span>
                        )}
                        {update.type === 'budget' && update.data.percentage && (
                          <span className={`font-medium ${
                            update.data.percentage > 90 ? 'text-error-600' : 
                            update.data.percentage > 75 ? 'text-warning-600' : 'text-success-600'
                          }`}>
                            {update.data.percentage}% used
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}

            {updates.length > 0 && (
              <div className="pt-2 border-t border-gray-200 dark:border-gray-600">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearUpdates}
                  className="w-full text-xs"
                >
                  Clear All Updates
                </Button>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
};