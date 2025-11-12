import React, { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, PieChart, Plus, Brain, Zap, Target, BarChart3, Eye, Settings } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { formatCurrency, formatPercent } from '../../utils/helpers';
import { mockInvestments } from '../../utils/mockData';
import { AIInvestmentAdvisor } from './AIInvestmentAdvisor';

export const PortfolioOverview: React.FC = () => {
  const [activeView, setActiveView] = useState<'overview' | 'ai-advisor'>('overview');
  
  const totalValue = mockInvestments.reduce((sum, inv) => sum + inv.totalValue, 0);
  const totalDayChange = mockInvestments.reduce((sum, inv) => sum + (inv.dayChange * inv.shares), 0);
  const totalDayChangePercent = (totalDayChange / (totalValue - totalDayChange)) * 100;

  const portfolioStats = [
    {
      title: 'Total Portfolio Value',
      value: totalValue,
      icon: DollarSign,
      color: 'primary'
    },
    {
      title: 'Today\'s Change',
      value: totalDayChange,
      percentage: totalDayChangePercent,
      icon: totalDayChange >= 0 ? TrendingUp : TrendingDown,
      color: totalDayChange >= 0 ? 'success' : 'error'
    },
    {
      title: 'Total Holdings',
      value: mockInvestments.length,
      suffix: ' stocks',
      icon: PieChart,
      color: 'secondary'
    }
  ];

  if (activeView === 'ai-advisor') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">AI Investment Advisor</h2>
            <p className="text-gray-600 dark:text-gray-400">Intelligent portfolio optimization and recommendations</p>
          </div>
          <Button
            variant="outline"
            onClick={() => setActiveView('overview')}
          >
            Back to Portfolio
          </Button>
        </div>
        <AIInvestmentAdvisor />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {portfolioStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} hover>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {typeof stat.value === 'number' && stat.title.includes('Value') || stat.title.includes('Change') 
                        ? formatCurrency(stat.value)
                        : stat.value}
                    </span>
                    {stat.suffix && (
                      <span className="text-lg font-medium text-gray-600 dark:text-gray-400">{stat.suffix}</span>
                    )}
                  </div>
                  {stat.percentage && (
                    <p className={`text-sm font-medium mt-1 ${
                      stat.percentage >= 0 ? 'text-success-600' : 'text-error-600'
                    }`}>
                      {stat.percentage >= 0 ? '+' : ''}{formatPercent(stat.percentage)}
                    </p>
                  )}
                </div>
                <div className={`p-3 rounded-full bg-${stat.color}-100 dark:bg-${stat.color}-900/20`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* AI Investment Advisor Banner */}
      <Card className="bg-gradient-to-r from-purple-50 to-primary-50 dark:from-purple-900/20 dark:to-primary-900/20 border border-purple-200 dark:border-purple-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
              <Brain className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">AI Investment Analysis Available</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get personalized investment recommendations and portfolio optimization insights powered by AI
              </p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              icon={<Eye className="w-4 h-4" />}
            >
              Quick Insights
            </Button>
            <Button
              variant="primary"
              icon={<Brain className="w-4 h-4" />}
              onClick={() => setActiveView('ai-advisor')}
            >
              Open AI Advisor
            </Button>
          </div>
        </div>
      </Card>

      {/* Quick AI Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-warning-200 bg-warning-50 dark:border-warning-800 dark:bg-warning-900/20">
          <div className="flex items-start space-x-3">
            <Zap className="w-5 h-5 text-warning-600 mt-1" />
            <div>
              <h4 className="font-medium text-warning-900 dark:text-warning-100 mb-1">
                Rebalancing Opportunity
              </h4>
              <p className="text-sm text-warning-700 dark:text-warning-300">
                Your SA equity allocation is 76% - consider diversifying internationally
              </p>
              <Button size="sm" variant="outline" className="mt-2">
                View Details
              </Button>
            </div>
          </div>
        </Card>

        <Card className="border-success-200 bg-success-50 dark:border-success-800 dark:bg-success-900/20">
          <div className="flex items-start space-x-3">
            <Target className="w-5 h-5 text-success-600 mt-1" />
            <div>
              <h4 className="font-medium text-success-900 dark:text-success-100 mb-1">
                TFSA Optimization
              </h4>
              <p className="text-sm text-success-700 dark:text-success-300">
                R12,600 remaining allowance - potential R189k tax savings
              </p>
              <Button size="sm" variant="outline" className="mt-2">
                Optimize Now
              </Button>
            </div>
          </div>
        </Card>

        <Card className="border-primary-200 bg-primary-50 dark:border-primary-800 dark:bg-primary-900/20">
          <div className="flex items-start space-x-3">
            <BarChart3 className="w-5 h-5 text-primary-600 mt-1" />
            <div>
              <h4 className="font-medium text-primary-900 dark:text-primary-100 mb-1">
                Performance Analysis
              </h4>
              <p className="text-sm text-primary-700 dark:text-primary-300">
                Portfolio score: 74/100 - above market average
              </p>
              <Button size="sm" variant="outline" className="mt-2">
                Full Analysis
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Holdings */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Your Holdings</h3>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              icon={<Settings className="w-4 h-4" />}
            >
              Manage
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={<Plus className="w-4 h-4" />}
            >
              Add Investment
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {mockInvestments.map((investment) => (
            <div key={investment.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                  <span className="text-primary-700 dark:text-primary-300 font-bold text-sm">
                    {investment.symbol.split(':')[1].slice(0, 2)}
                  </span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">{investment.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{investment.symbol}</p>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{investment.shares} shares</p>
                    <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(investment.currentPrice)}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{formatCurrency(investment.totalValue)}</p>
                    <div className="flex items-center">
                      {investment.dayChangePercent >= 0 ? (
                        <TrendingUp className="w-3 h-3 text-success-600 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-error-600 mr-1" />
                      )}
                      <span className={`text-sm font-medium ${
                        investment.dayChangePercent >= 0 ? 'text-success-600' : 'text-error-600'
                      }`}>
                        {investment.dayChangePercent >= 0 ? '+' : ''}{formatPercent(investment.dayChangePercent)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};