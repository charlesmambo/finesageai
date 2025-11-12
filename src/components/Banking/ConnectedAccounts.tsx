import React, { useState } from 'react';
import { 
  Plus, 
  CreditCard, 
  Building, 
  CheckCircle, 
  AlertTriangle, 
  RefreshCw, 
  Settings, 
  Eye, 
  EyeOff, 
  Trash2, 
  Edit, 
  Wifi, 
  WifiOff, 
  Clock, 
  Shield, 
  TrendingUp, 
  DollarSign,
  Calendar,
  Star,
  Zap
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { BankConnectionWizard } from './BankConnectionWizard';
import { formatCurrency, formatDate } from '../../utils/helpers';

interface ConnectedAccount {
  id: string;
  bankName: string;
  bankLogo: string;
  accountType: string;
  accountNumber: string;
  accountHolder: string;
  balance: number;
  currency: string;
  status: 'active' | 'inactive' | 'error' | 'syncing';
  lastSync: string;
  connectionMethod: string;
  isVisible: boolean;
  monthlyIncome?: number;
  features: string[];
}

interface ConnectedAccountsProps {
  accounts?: ConnectedAccount[];
}

const mockConnectedAccounts: ConnectedAccount[] = [
  {
    id: '1',
    bankName: 'Standard Bank',
    bankLogo: '🏦',
    accountType: 'Cheque Account',
    accountNumber: '****1234',
    accountHolder: 'John Doe',
    balance: 28750,
    currency: 'ZAR',
    status: 'active',
    lastSync: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 minutes ago
    connectionMethod: 'Open Banking',
    isVisible: true,
    monthlyIncome: 45000,
    features: ['Real-time sync', 'Transaction categorization', 'Balance alerts']
  },
  {
    id: '2',
    bankName: 'FNB',
    bankLogo: '🏛️',
    accountType: 'Savings Account',
    accountNumber: '****5678',
    accountHolder: 'John Doe',
    balance: 68500,
    currency: 'ZAR',
    status: 'active',
    lastSync: new Date(Date.now() - 15 * 60 * 1000).toISOString(), // 15 minutes ago
    connectionMethod: 'Mobile App',
    isVisible: true,
    features: ['Auto-sync', 'Interest tracking', 'Goal monitoring']
  },
  {
    id: '3',
    bankName: 'Absa',
    bankLogo: '🏪',
    accountType: 'Credit Card',
    accountNumber: '****9012',
    accountHolder: 'John Doe',
    balance: -4250,
    currency: 'ZAR',
    status: 'error',
    lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    connectionMethod: 'Manual Verification',
    isVisible: true,
    features: ['Payment reminders', 'Credit utilization', 'Spending insights']
  }
];

export const ConnectedAccounts: React.FC<ConnectedAccountsProps> = ({
  accounts = mockConnectedAccounts
}) => {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [showBalances, setShowBalances] = useState(true);
  const [syncingAccounts, setSyncingAccounts] = useState<Set<string>>(new Set());

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-success-600" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-error-600" />;
      case 'syncing':
        return <RefreshCw className="w-4 h-4 text-primary-600 animate-spin" />;
      case 'inactive':
        return <Clock className="w-4 h-4 text-gray-400" />;
      default:
        return <CreditCard className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-success-600 bg-success-50 dark:bg-success-900/20';
      case 'error':
        return 'text-error-600 bg-error-50 dark:bg-error-900/20';
      case 'syncing':
        return 'text-primary-600 bg-primary-50 dark:bg-primary-900/20';
      case 'inactive':
        return 'text-gray-600 bg-gray-50 dark:bg-gray-800';
      default:
        return 'text-gray-600 bg-gray-50 dark:bg-gray-800';
    }
  };

  const getConnectionIcon = (method: string) => {
    switch (method) {
      case 'Open Banking':
        return <Wifi className="w-3 h-3" />;
      case 'Mobile App':
        return <Zap className="w-3 h-3" />;
      case 'Manual Verification':
        return <WifiOff className="w-3 h-3" />;
      default:
        return <Building className="w-3 h-3" />;
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - time.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const handleSync = async (accountId: string) => {
    setSyncingAccounts(prev => new Set([...prev, accountId]));
    
    // Simulate sync process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSyncingAccounts(prev => {
      const newSet = new Set(prev);
      newSet.delete(accountId);
      return newSet;
    });
  };

  const handleAccountAdded = (accountData: any) => {
    console.log('New account connected:', accountData);
    // TODO: Add the new account to the list
  };

  const totalBalance = accounts
    .filter(acc => acc.status === 'active' && acc.balance > 0)
    .reduce((sum, acc) => sum + acc.balance, 0);

  const totalAccounts = accounts.length;
  const activeAccounts = accounts.filter(acc => acc.status === 'active').length;
  const errorAccounts = accounts.filter(acc => acc.status === 'error').length;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-700 dark:text-primary-300">Total Balance</p>
              <p className="text-2xl font-bold text-primary-900 dark:text-primary-100">
                {showBalances ? formatCurrency(totalBalance) : '••••••'}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-success-700 dark:text-success-300">Connected Accounts</p>
              <p className="text-2xl font-bold text-success-900 dark:text-success-100">{totalAccounts}</p>
            </div>
            <Building className="w-8 h-8 text-success-600 dark:text-success-400" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100 dark:from-secondary-900/20 dark:to-secondary-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Active Connections</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-secondary-100">{activeAccounts}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-secondary-600 dark:text-secondary-400" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-warning-50 to-warning-100 dark:from-warning-900/20 dark:to-warning-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-warning-700 dark:text-warning-300">Needs Attention</p>
              <p className="text-2xl font-bold text-warning-900 dark:text-warning-100">{errorAccounts}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-warning-600 dark:text-warning-400" />
          </div>
        </Card>
      </div>

      {/* Connected Accounts */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Connected Bank Accounts</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              icon={showBalances ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              onClick={() => setShowBalances(!showBalances)}
            >
              {showBalances ? 'Hide' : 'Show'} Balances
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => setIsWizardOpen(true)}
            >
              Connect Account
            </Button>
          </div>
        </div>

        {accounts.length === 0 ? (
          <div className="text-center py-12">
            <Building className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Connected Accounts</h4>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Connect your bank accounts to get real-time financial insights and automated tracking.
            </p>
            <Button
              variant="primary"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => setIsWizardOpen(true)}
            >
              Connect Your First Account
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {accounts.map((account) => (
              <Card key={account.id} className="border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="text-3xl">{account.bankLogo}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">{account.bankName}</h4>
                        <span className={`px-2 py-1 text-xs rounded-full flex items-center space-x-1 ${getStatusColor(account.status)}`}>
                          {getStatusIcon(account.status)}
                          <span className="capitalize">{account.status}</span>
                        </span>
                        <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 flex items-center space-x-1">
                          {getConnectionIcon(account.connectionMethod)}
                          <span>{account.connectionMethod}</span>
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                        <span>{account.accountType}</span>
                        <span>•</span>
                        <span>{account.accountNumber}</span>
                        <span>•</span>
                        <span>Last sync: {formatTimeAgo(account.lastSync)}</span>
                      </div>
                      {account.monthlyIncome && (
                        <div className="flex items-center space-x-2 mt-1">
                          <TrendingUp className="w-3 h-3 text-success-600" />
                          <span className="text-xs text-success-600">
                            Monthly Income: {showBalances ? formatCurrency(account.monthlyIncome) : '••••••'}
                          </span>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-1 mt-2">
                        {account.features.map((feature, index) => (
                          <span
                            key={index}
                            className="px-2 py-0.5 text-xs bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 rounded"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className={`font-semibold text-lg ${
                        account.balance >= 0 ? 'text-gray-900 dark:text-white' : 'text-error-600'
                      }`}>
                        {showBalances ? formatCurrency(account.balance) : '••••••'}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{account.currency}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={syncingAccounts.has(account.id) ? 
                          <RefreshCw className="w-4 h-4 animate-spin" /> : 
                          <RefreshCw className="w-4 h-4" />
                        }
                        onClick={() => handleSync(account.id)}
                        disabled={syncingAccounts.has(account.id)}
                        title="Sync account"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<Settings className="w-4 h-4" />}
                        title="Account settings"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<Trash2 className="w-4 h-4" />}
                        className="text-error-600 hover:text-error-700 hover:bg-error-50 dark:hover:bg-error-900/20"
                        title="Disconnect account"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Card>

      {/* Security Information */}
      <Card className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
        <div className="flex items-start space-x-4">
          <Shield className="w-6 h-6 text-primary-600 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Bank-Grade Security</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">256-bit Encryption</h4>
                <p>All data is encrypted using the same security standards as your bank.</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">Read-Only Access</h4>
                <p>We can only view your data, never make transactions or changes.</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">Regulatory Compliance</h4>
                <p>Fully compliant with POPIA and South African banking regulations.</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <BankConnectionWizard
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onComplete={handleAccountAdded}
      />
    </div>
  );
};