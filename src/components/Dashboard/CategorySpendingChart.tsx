import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

// Enhanced mock data for category spending
const mockCategoryData = [
  { 
    category: 'Housing', 
    amount: 12000, 
    budget: 12000, 
    color: '#3b82f6',
    percentage: 35.3,
    trend: 'stable'
  },
  { 
    category: 'Food', 
    amount: 4200, 
    budget: 4000, 
    color: '#10b981',
    percentage: 12.4,
    trend: 'up'
  },
  { 
    category: 'Transport', 
    amount: 2800, 
    budget: 3000, 
    color: '#f59e0b',
    percentage: 8.2,
    trend: 'down'
  },
  { 
    category: 'Utilities', 
    amount: 1800, 
    budget: 2000, 
    color: '#8b5cf6',
    percentage: 5.3,
    trend: 'stable'
  },
  { 
    category: 'Entertainment', 
    amount: 1500, 
    budget: 1500, 
    color: '#ec4899',
    percentage: 4.4,
    trend: 'stable'
  },
  { 
    category: 'Healthcare', 
    amount: 1200, 
    budget: 1500, 
    color: '#ef4444',
    percentage: 3.5,
    trend: 'down'
  },
  { 
    category: 'Shopping', 
    amount: 2200, 
    budget: 2000, 
    color: '#06b6d4',
    percentage: 6.5,
    trend: 'up'
  },
  { 
    category: 'Savings', 
    amount: 8000, 
    budget: 8000, 
    color: '#059669',
    percentage: 23.5,
    trend: 'stable'
  },
  { 
    category: 'Other', 
    amount: 300, 
    budget: 500, 
    color: '#6b7280',
    percentage: 0.9,
    trend: 'down'
  }
];

export const CategorySpendingChart: React.FC = () => {
  const [chartType, setChartType] = useState<'bar' | 'pie'>('bar');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-4 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 dark:text-white mb-2">{label || data.category}</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between space-x-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Spent:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {formatCurrency(data.amount)}
              </span>
            </div>
            <div className="flex items-center justify-between space-x-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Budget:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {formatCurrency(data.budget)}
              </span>
            </div>
            <div className="flex items-center justify-between space-x-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Percentage:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {data.percentage}%
              </span>
            </div>
            <div className="flex items-center justify-between space-x-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">vs Budget:</span>
              <span className={`text-sm font-medium ${
                data.amount > data.budget ? 'text-error-600' : 'text-success-600'
              }`}>
                {data.amount > data.budget ? '+' : ''}{formatCurrency(data.amount - data.budget)}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 dark:text-white">{data.category}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {formatCurrency(data.amount)} ({data.percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const renderBarChart = () => (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={mockCategoryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
        <XAxis 
          dataKey="category" 
          className="text-gray-600 dark:text-gray-400"
          fontSize={12}
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis 
          className="text-gray-600 dark:text-gray-400"
          fontSize={12}
          tickFormatter={(value) => `R${(value / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar 
          dataKey="budget" 
          fill="#e5e7eb" 
          name="Budget"
          radius={[4, 4, 0, 0]}
        />
        <Bar 
          dataKey="amount" 
          fill="#3b82f6" 
          name="Spent"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );

  const renderPieChart = () => (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={mockCategoryData}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={140}
          paddingAngle={2}
          dataKey="amount"
        >
          {mockCategoryData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<PieTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Spending by Category</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {chartType === 'bar' ? 'Budget vs actual spending' : 'Spending distribution'}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={chartType === 'bar' ? 'primary' : 'outline'}
            size="sm"
            icon={<BarChart3 className="w-4 h-4" />}
            onClick={() => setChartType('bar')}
          >
            Bar
          </Button>
          <Button
            variant={chartType === 'pie' ? 'primary' : 'outline'}
            size="sm"
            icon={<PieChartIcon className="w-4 h-4" />}
            onClick={() => setChartType('pie')}
          >
            Pie
          </Button>
        </div>
      </div>
      
      <div className="h-96">
        {chartType === 'bar' ? renderBarChart() : renderPieChart()}
      </div>

      {/* Category Summary */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {mockCategoryData.slice(0, 8).map((category) => (
          <div key={category.category} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div 
              className="w-4 h-4 rounded-full flex-shrink-0"
              style={{ backgroundColor: category.color }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {category.category}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {formatCurrency(category.amount)}
              </p>
            </div>
            <div className={`text-xs px-2 py-1 rounded-full ${
              category.amount > category.budget 
                ? 'bg-error-100 text-error-700 dark:bg-error-900/20 dark:text-error-300'
                : category.amount < category.budget * 0.8
                ? 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-300'
                : 'bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-300'
            }`}>
              {((category.amount / category.budget) * 100).toFixed(0)}%
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};