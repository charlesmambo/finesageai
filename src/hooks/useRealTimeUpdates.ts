import { useState, useEffect, useCallback } from 'react';

interface RealTimeUpdate {
  id: string;
  type: 'transaction' | 'balance' | 'investment' | 'goal' | 'budget';
  title: string;
  message: string;
  timestamp: string;
  data?: any;
}

interface UseRealTimeUpdatesReturn {
  updates: RealTimeUpdate[];
  isConnected: boolean;
  lastUpdate: string | null;
  clearUpdates: () => void;
  refreshData: () => void;
}

// Mock WebSocket connection for demonstration
export const useRealTimeUpdates = (): UseRealTimeUpdatesReturn => {
  const [updates, setUpdates] = useState<RealTimeUpdate[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<string | null>(null);

  // Simulate real-time updates
  const generateMockUpdate = useCallback((): RealTimeUpdate => {
    const updateTypes = [
      {
        type: 'transaction' as const,
        title: 'New Transaction',
        message: 'Woolworths purchase of R245.50 detected',
        data: { amount: -245.50, merchant: 'Woolworths', category: 'Groceries' }
      },
      {
        type: 'balance' as const,
        title: 'Balance Update',
        message: 'Your checking account balance has been updated',
        data: { account: 'Primary Checking', newBalance: 28505.50 }
      },
      {
        type: 'investment' as const,
        title: 'Investment Alert',
        message: 'Shoprite Holdings (SHP) is up 2.3% today',
        data: { symbol: 'SHP', change: 2.3, value: 16780 }
      },
      {
        type: 'goal' as const,
        title: 'Goal Progress',
        message: 'You\'re 5% closer to your Emergency Fund goal!',
        data: { goalName: 'Emergency Fund', progress: 73 }
      },
      {
        type: 'budget' as const,
        title: 'Budget Alert',
        message: 'You\'ve used 85% of your Entertainment budget',
        data: { category: 'Entertainment', percentage: 85 }
      }
    ];

    const randomUpdate = updateTypes[Math.floor(Math.random() * updateTypes.length)];
    
    return {
      id: `update-${Date.now()}-${Math.random()}`,
      ...randomUpdate,
      timestamp: new Date().toISOString()
    };
  }, []);

  // Simulate WebSocket connection
  useEffect(() => {
    let interval: NodeJS.Timeout;
    let connectionTimeout: NodeJS.Timeout;

    // Simulate connection delay
    connectionTimeout = setTimeout(() => {
      setIsConnected(true);
      setLastUpdate(new Date().toISOString());

      // Generate updates every 15-45 seconds
      interval = setInterval(() => {
        if (Math.random() > 0.3) { // 70% chance of update
          const newUpdate = generateMockUpdate();
          setUpdates(prev => [newUpdate, ...prev.slice(0, 9)]); // Keep last 10 updates
          setLastUpdate(new Date().toISOString());
        }
      }, Math.random() * 30000 + 15000); // 15-45 seconds
    }, 2000);

    return () => {
      clearTimeout(connectionTimeout);
      if (interval) clearInterval(interval);
      setIsConnected(false);
    };
  }, [generateMockUpdate]);

  const clearUpdates = useCallback(() => {
    setUpdates([]);
  }, []);

  const refreshData = useCallback(() => {
    setLastUpdate(new Date().toISOString());
    // In a real app, this would trigger data refetch
    console.log('Refreshing data...');
  }, []);

  return {
    updates,
    isConnected,
    lastUpdate,
    clearUpdates,
    refreshData
  };
};