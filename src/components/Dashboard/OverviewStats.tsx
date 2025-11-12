import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, PiggyBank } from 'lucide-react';
import { Card } from '../ui/Card';
import { formatCurrency, calculateMonthlyIncome } from '../../utils/helpers';
import { IncomeSource } from '../../types';

interface OverviewStatsProps {
  incomeSources?: IncomeSource[];
}

export const OverviewStats: React.FC<OverviewStatsProps> = ({ incomeSources = [] }) => {
  const monthlyIncome = calculateMonthlyIncome(incomeSources);
  
  const stats = [
    {
      title: 'Total Balance',
      value: 156750,
      change: +5.2,
      changeType: 'positive',
      icon: DollarSign,
      color: 'primary'
    },
    {
      title: 'Monthly Income',
      value: monthlyIncome,
      change: +2.1,
      changeType: 'positive',
      icon: TrendingUp,
      color: 'success'
    },
    {
      title: 'Monthly Expenses',
      value: 28450,
      change: -3.2,
      changeType: 'negative',
      icon: TrendingDown,
      color: 'error'
    },
    {
      title: 'Savings',
      value: Math.max(0, monthlyIncome - 28450),
      change: +8.7,
      changeType: 'positive',
      icon: PiggyBank,
      color: 'secondary'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} hover className="animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 truncate">{stat.title}</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {formatCurrency(stat.value)}
                </p>
                <div className="flex items-center mt-2">
                  {stat.changeType === 'positive' ? (
                    <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-success-600 mr-1" />
                  ) : (
                    <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 text-error-600 mr-1" />
                  )}
                  <span className={`text-xs sm:text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-success-600' : 'text-error-600'
                  }`}>
                    {stat.changeType === 'positive' ? '+' : ''}{stat.change}%
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 ml-1 hidden sm:inline">vs last month</span>
                </div>
              </div>
              <div className={`p-2 sm:p-3 rounded-full bg-${stat.color}-100 dark:bg-${stat.color}-900/20 flex-shrink-0 ml-3`}>
                <Icon className={`w-5 h-5 sm:w-6 sm:h-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};