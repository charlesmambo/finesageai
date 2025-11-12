import React, { useState } from 'react';
import { Plus, CreditCard, PiggyBank, TrendingUp, Home, AlertCircle, Eye, EyeOff, RefreshCw, MoreVertical } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { AccountModal } from './AccountModal';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { mockAccounts } from '../../utils/mockData';
import { Account, AccountSummary } from '../../types';

interface AccountsOverviewProps {
  accounts?: Account[];
}

export const AccountsOverview: React.FC<AccountsOverviewProps> = ({
  accounts = mockAccounts
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showBalances, setShowBalances] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'checking':
        return <CreditCard className="w-6 h-6" />;
      case 'savings':
        return <PiggyBank className="w-6 h-6" />;
      case 'credit':
        return <CreditCard className="w-6 h-6" />;
      case 'investment':
        return <TrendingUp className="w-6 h-6" />;
      case 'mortgage':
      case 'loan':
        return <Home className="w-6 h-6" />;
      default:
        return <CreditCard className="w-6 h-6" />;
    }
  };

  const getAccountTypeLabel = (type: string) => {
    const labels = {
      checking: 'Checking Account',
      savings: 'Savings Account',
      credit: 'Credit Card',
      investment: 'Investment Account',
      mortgage: 'Home Loan',
      loan: 'Loan Account'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const calculateSummary = (): AccountSummary => {
    const assets = accounts
      .filter(acc => ['checking', 'savings', 'investment'].includes(acc.type) && acc.balance > 0)
      .reduce((sum, acc) => sum + acc.balance, 0);
    
    const liabilities = accounts
      .filter(acc => ['credit', 'mortgage', 'loan'].includes(acc.type) || acc.balance < 0)
      .reduce((sum, acc) => sum + Math.abs(acc.balance), 0);

    return {
      totalAssets: assets,
      totalLiabilities: liabilities,
      netWorth: assets - liabilities,
      totalChecking: accounts.filter(acc => acc.type === 'checking').reduce((sum, acc) => sum + acc.balance, 0),
      totalSavings: accounts.filter(acc => acc.type === 'savings').reduce((sum, acc) => sum + acc.balance, 0),
      totalCredit: Math.abs(accounts.filter(acc => acc.type === 'credit').reduce((sum, acc) => sum + acc.balance, 0)),
      totalInvestments: accounts.filter(acc => acc.type === 'investment').reduce((sum, acc) => sum + acc.balance, 0)
    };
  };

  const summary = calculateSummary();

  const handleAddAccount = (accountData: Omit<Account, 'id'>) => {
    // TODO: Implement add account functionality
    console.log('Add account:', accountData);
  };

  return (
    <div className="space-y-6">
      {/* Account Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-700 dark:text-primary-300">Net Worth</p>
              <p className="text-2xl font-bold text-primary-900 dark:text-primary-100">
                {showBalances ? formatCurrency(summary.netWorth) : '••••••'}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-success-700 dark:text-success-300">Total Assets</p>
              <p className="text-2xl font-bold text-success-900 dark:text-success-100">
                {showBalances ? formatCurrency(summary.totalAssets) : '••••••'}
              </p>
            </div>
            <PiggyBank className="w-8 h-8 text-success-600 dark:text-success-400" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-warning-50 to-warning-100 dark:from-warning-900/20 dark:to-warning-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-warning-700 dark:text-warning-300">Total Liabilities</p>
              <p className="text-2xl font-bold text-warning-900 dark:text-warning-100">
                {showBalances ? formatCurrency(summary.totalLiabilities) : '••••••'}
              </p>
            </div>
            <AlertCircle className="w-8 h-8 text-warning-600 dark:text-warning-400" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100 dark:from-secondary-900/20 dark:to-secondary-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Active Accounts</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-secondary-100">
                {accounts.filter(acc => acc.isActive).length}
              </p>
            </div>
            <CreditCard className="w-8 h-8 text-secondary-600 dark:text-secondary-400" />
          </div>
        </Card>
      </div>

      {/* Accounts List */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Your Accounts</h3>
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
              variant="ghost"
              size="sm"
              icon={<RefreshCw className="w-4 h-4" />}
            >
              Refresh
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => setIsModalOpen(true)}
            >
              Add Account
            </Button>
          </div>
        </div>

        {accounts.length === 0 ? (
          <div className="text-center py-12">
            <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Accounts Added</h4>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Connect your bank accounts to get a complete financial overview.</p>
            <Button
              variant="primary"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => setIsModalOpen(true)}
            >
              Add Your First Account
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {accounts.map((account) => (
              <div
                key={account.id}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                onClick={() => setSelectedAccount(selectedAccount === account.id ? null : account.id)}
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                    style={{ backgroundColor: account.color }}
                  >
                    {getAccountIcon(account.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">{account.name}</h4>
                      {!account.isActive && (
                        <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400">
                          Inactive
                        </span>
                      )}
                      {account.type === 'credit' && account.dueDate && (
                        <span className="px-2 py-1 text-xs rounded-full bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-300">
                          Due {formatDate(account.dueDate)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 mt-1">
                      <p className="text-sm text-gray-500 dark:text-gray-400">{account.bank}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{account.accountNumber}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{getAccountTypeLabel(account.type)}</p>
                    </div>
                    {account.interestRate && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Interest Rate: {account.interestRate}%
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className={`font-semibold text-lg ${
                      account.balance >= 0 ? 'text-gray-900 dark:text-white' : 'text-error-600'
                    }`}>
                      {showBalances ? formatCurrency(account.balance) : '••••••'}
                    </p>
                    {account.creditLimit && (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Limit: {showBalances ? formatCurrency(account.creditLimit) : '••••••'}
                      </p>
                    )}
                    {account.minimumPayment && (
                      <p className="text-sm text-warning-600">
                        Min Payment: {showBalances ? formatCurrency(account.minimumPayment) : '••••••'}
                      </p>
                    )}
                    <p className="text-xs text-gray-400">
                      Updated {formatDate(account.lastUpdated)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<MoreVertical className="w-4 h-4" />}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Security Information */}
      <Card className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
        <div className="flex items-start space-x-4">
          <AlertCircle className="w-6 h-6 text-primary-600 mt-1" />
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

      <AccountModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddAccount}
      />
    </div>
  );
};