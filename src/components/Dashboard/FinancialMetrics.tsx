import React from 'react';
import { TrendingUp, TrendingDown, Target, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { formatCurrency, formatPercent } from '../../utils/helpers';

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  changeType: 'positive' | 'negative' | 'neutral';
  target?: string;
  status?: 'good' | 'warning' | 'danger';
  icon: React.ReactNode;
  description?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  changeType,
  target,
  status,
  icon,
  description
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return 'text-success-600';
      case 'warning':
        return 'text-warning-600';
      case 'danger':
        return 'text-error-600';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'good':
        return <CheckCircle className="w-4 h-4 text-success-600" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-warning-600" />;
      case 'danger':
        return <AlertTriangle className="w-4 h-4 text-error-600" />;
      default:
        return null;
    }
  };

  return (
    <Card hover className="h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
            {getStatusIcon()}
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
          {target && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Target: {target}
            </p>
          )}
        </div>
        <div className="text-gray-400 dark:text-gray-500">
          {icon}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          {changeType === 'positive' ? (
            <TrendingUp className="w-4 h-4 text-success-600" />
          ) : changeType === 'negative' ? (
            <TrendingDown className="w-4 h-4 text-error-600" />
          ) : null}
          <span className={`text-sm font-medium ${
            changeType === 'positive' ? 'text-success-600' : 
            changeType === 'negative' ? 'text-error-600' : 
            'text-gray-600 dark:text-gray-400'
          }`}>
            {changeType !== 'neutral' && (changeType === 'positive' ? '+' : '')}{formatPercent(Math.abs(change))}
          </span>
        </div>
        {description && (
          <span className="text-xs text-gray-500 dark:text-gray-400">{description}</span>
        )}
      </div>
    </Card>
  );
};

export const FinancialMetrics: React.FC = () => {
  const metrics = [
    {
      title: 'Savings Rate',
      value: '32%',
      change: 5.2,
      changeType: 'positive' as const,
      target: '30%',
      status: 'good' as const,
      icon: <Target className="w-6 h-6" />,
      description: 'vs last month'
    },
    {
      title: 'Expense Ratio',
      value: '68%',
      change: -3.1,
      changeType: 'positive' as const,
      target: '70%',
      status: 'good' as const,
      icon: <TrendingDown className="w-6 h-6" />,
      description: 'of income'
    },
    {
      title: 'Budget Variance',
      value: '+R2,450',
      change: 8.7,
      changeType: 'negative' as const,
      status: 'warning' as const,
      icon: <AlertTriangle className="w-6 h-6" />,
      description: 'over budget'
    },
    {
      title: 'Emergency Fund',
      value: '4.2 months',
      change: 12.3,
      changeType: 'positive' as const,
      target: '6 months',
      status: 'warning' as const,
      icon: <CheckCircle className="w-6 h-6" />,
      description: 'of expenses'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </div>
  );
};