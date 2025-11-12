import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { formatCurrency } from '../../utils/helpers';

// Mock data for spending trends over time
const mockSpendingTrends = [
  { week: 'Week 1', housing: 3000, food: 800, transport: 600, utilities: 400, entertainment: 200, other: 300 },
  { week: 'Week 2', housing: 3000, food: 900, transport: 700, utilities: 450, entertainment: 350, other: 250 },
  { week: 'Week 3', housing: 3000, food: 1100, transport: 650, utilities: 500, entertainment: 400, other: 400 },
  { week: 'Week 4', housing: 3000, food: 1300, transport: 850, utilities: 450, entertainment: 550, other: 350 },
];

const categories = [
  { key: 'housing', label: 'Housing', color: '#3b82f6' },
  { key: 'food', label: 'Food', color: '#10b981' },
  { key: 'transport', label: 'Transport', color: '#f59e0b' },
  { key: 'utilities', label: 'Utilities', color: '#8b5cf6' },
  { key: 'entertainment', label: 'Entertainment', color: '#ec4899' },
  { key: 'other', label: 'Other', color: '#6b7280' }
];

export const SpendingTrendsChart: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter'>('week');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((sum: number, entry: any) => sum + entry.value, 0);
      
      return (
        <div className="bg-white dark:bg-gray-800 p-4 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 dark:text-white mb-2">{label}</p>
          <div className="space-y-1">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex items-center justify-between space-x-4">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                    {entry.dataKey}:
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatCurrency(entry.value)}
                </span>
              </div>
            ))}
            <div className="pt-2 mt-2 border-t border-gray-200 dark:border-gray-600">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900 dark:text-white">Total:</span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Spending Trends</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Category spending over time</p>
        </div>
        <div className="flex items-center space-x-2">
          {[
            { id: 'week', label: 'Weekly' },
            { id: 'month', label: 'Monthly' },
            { id: 'quarter', label: 'Quarterly' }
          ].map((period) => (
            <Button
              key={period.id}
              variant={selectedPeriod === period.id ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedPeriod(period.id as any)}
            >
              {period.label}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockSpendingTrends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="week" 
              className="text-gray-600 dark:text-gray-400"
              fontSize={12}
            />
            <YAxis 
              className="text-gray-600 dark:text-gray-400"
              fontSize={12}
              tickFormatter={(value) => `R${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            {categories.map((category) => (
              <Area
                key={category.key}
                type="monotone"
                dataKey={category.key}
                stackId="1"
                stroke={category.color}
                fill={category.color}
                fillOpacity={0.6}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4">
        {categories.map((category) => (
          <div key={category.key} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: category.color }}
            />
            <span className="text-sm text-gray-600 dark:text-gray-400">{category.label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};