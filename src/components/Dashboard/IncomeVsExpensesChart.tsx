import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card } from '../ui/Card';
import { formatCurrency, calculateMonthlyIncome } from '../../utils/helpers';
import { IncomeSource } from '../../types';

interface IncomeVsExpensesChartProps {
  incomeSources?: IncomeSource[];
}

export const IncomeVsExpensesChart: React.FC<IncomeVsExpensesChartProps> = ({ incomeSources = [] }) => {
  const currentMonthlyIncome = calculateMonthlyIncome(incomeSources);
  
  // Mock data for income vs expenses over time - using actual income for current month
  const mockIncomeExpenseData = [
    { month: 'Jan', income: 45000, expenses: 32000, savings: 13000 },
    { month: 'Feb', income: 47000, expenses: 29000, savings: 18000 },
    { month: 'Mar', income: 45000, expenses: 35000, savings: 10000 },
    { month: 'Apr', income: 48000, expenses: 31000, savings: 17000 },
    { month: 'May', income: 45000, expenses: 28000, savings: 17000 },
    { month: 'Jun', income: 50000, expenses: 33000, savings: 17000 },
    { month: 'Jul', income: 45000, expenses: 30000, savings: 15000 },
    { month: 'Aug', income: 47000, expenses: 34000, savings: 13000 },
    { month: 'Sep', income: 45000, expenses: 29000, savings: 16000 },
    { month: 'Oct', income: 48000, expenses: 31000, savings: 17000 },
    { month: 'Nov', income: 45000, expenses: 32000, savings: 13000 },
    { month: 'Dec', income: currentMonthlyIncome || 52000, expenses: 35000, savings: Math.max(0, (currentMonthlyIncome || 52000) - 35000) }
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-4 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 dark:text-white mb-2">{label} 2024</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center space-x-2 mb-1">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                {entry.dataKey}:
              </span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {formatCurrency(entry.value)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Income vs Expenses</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Monthly financial flow over the past year</p>
        </div>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success-500 rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">Income</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-error-500 rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">Expenses</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">Savings</span>
          </div>
        </div>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockIncomeExpenseData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="month" 
              className="text-gray-600 dark:text-gray-400"
              fontSize={12}
            />
            <YAxis 
              className="text-gray-600 dark:text-gray-400"
              fontSize={12}
              tickFormatter={(value) => `R${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="income" 
              stroke="#10b981" 
              strokeWidth={3}
              dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="expenses" 
              stroke="#ef4444" 
              strokeWidth={3}
              dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#ef4444', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="savings" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};