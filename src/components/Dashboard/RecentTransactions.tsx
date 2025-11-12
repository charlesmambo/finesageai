import React from 'react';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { Card } from '../ui/Card';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { mockTransactions } from '../../utils/mockData';

export const RecentTransactions: React.FC = () => {
  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
        <button className="text-primary-600 hover:text-primary-700 font-medium text-sm self-start sm:self-auto">
          View All
        </button>
      </div>
      
      <div className="space-y-3 sm:space-y-4">
        {mockTransactions.slice(0, 5).map((transaction) => (
          <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <div className={`p-2 rounded-full flex-shrink-0 ${
                transaction.type === 'income' ? 'bg-success-100 dark:bg-success-900/20' : 'bg-error-100 dark:bg-error-900/20'
              }`}>
                {transaction.type === 'income' ? (
                  <ArrowUpRight className="w-4 h-4 text-success-600" />
                ) : (
                  <ArrowDownLeft className="w-4 h-4 text-error-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 dark:text-white truncate">{transaction.description}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{transaction.category}</p>
              </div>
            </div>
            <div className="text-right flex-shrink-0 ml-4">
              <p className={`font-semibold text-sm sm:text-base ${
                transaction.type === 'income' ? 'text-success-600' : 'text-gray-900 dark:text-white'
              }`}>
                {transaction.type === 'income' ? '+' : ''}{formatCurrency(transaction.amount)}
              </p>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{formatDate(transaction.date)}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};