import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Calendar, 
  Target, 
  DollarSign, 
  Brain,
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
  ArrowRight,
  Eye,
  Settings,
  Download,
  Share,
  RefreshCw
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { formatCurrency } from '../../utils/helpers';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface PredictionModel {
  id: string;
  name: string;
  description: string;
  accuracy: number;
  timeframe: string;
  category: string;
  predictions: Array<{
    metric: string;
    current: number;
    predicted: number;
    confidence: number;
    trend: 'up' | 'down' | 'stable';
    impact: string;
  }>;
}

interface ScenarioAnalysis {
  id: string;
  name: string;
  description: string;
  probability: number;
  impact: 'positive' | 'negative' | 'neutral';
  financialImpact: number;
  timeframe: string;
  recommendations: string[];
}

export const PredictiveAnalytics: React.FC = () => {
  const [activeModel, setActiveModel] = useState<string>('financial-health');
  const [timeHorizon, setTimeHorizon] = useState<'3m' | '6m' | '1y' | '5y'>('6m');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Mock prediction models
  const predictionModels: PredictionModel[] = [
    {
      id: 'financial-health',
      name: 'Financial Health Forecast',
      description: 'Predicts your overall financial wellness score and key metrics',
      accuracy: 89,
      timeframe: '6 months',
      category: 'Health',
      predictions: [
        {
          metric: 'Financial Health Score',
          current: 78,
          predicted: 85,
          confidence: 92,
          trend: 'up',
          impact: '+7 points improvement'
        },
        {
          metric: 'Emergency Fund (months)',
          current: 2.1,
          predicted: 4.8,
          confidence: 88,
          trend: 'up',
          impact: '+2.7 months coverage'
        },
        {
          metric: 'Debt-to-Income Ratio',
          current: 12,
          predicted: 8,
          confidence: 85,
          trend: 'down',
          impact: '-4% improvement'
        },
        {
          metric: 'Investment Allocation',
          current: 68,
          predicted: 78,
          confidence: 82,
          trend: 'up',
          impact: '+10% optimized'
        }
      ]
    },
    {
      id: 'cash-flow',
      name: 'Cash Flow Prediction',
      description: 'Forecasts income, expenses, and net cash flow patterns',
      accuracy: 94,
      timeframe: '12 months',
      category: 'Cash Flow',
      predictions: [
        {
          metric: 'Monthly Income',
          current: 65500,
          predicted: 72000,
          confidence: 87,
          trend: 'up',
          impact: '+R6,500 increase'
        },
        {
          metric: 'Monthly Expenses',
          current: 34000,
          predicted: 31500,
          confidence: 91,
          trend: 'down',
          impact: '-R2,500 optimization'
        },
        {
          metric: 'Net Savings Rate',
          current: 48,
          predicted: 56,
          confidence: 89,
          trend: 'up',
          impact: '+8% improvement'
        },
        {
          metric: 'Discretionary Spending',
          current: 8500,
          predicted: 7200,
          confidence: 83,
          trend: 'down',
          impact: '-R1,300 optimization'
        }
      ]
    },
    {
      id: 'investment-growth',
      name: 'Investment Growth Model',
      description: 'Projects portfolio performance and optimization opportunities',
      accuracy: 76,
      timeframe: '5 years',
      category: 'Investments',
      predictions: [
        {
          metric: 'Portfolio Value',
          current: 108000,
          predicted: 285000,
          confidence: 78,
          trend: 'up',
          impact: '+164% growth'
        },
        {
          metric: 'Annual Returns',
          current: 6.8,
          predicted: 9.2,
          confidence: 72,
          trend: 'up',
          impact: '+2.4% optimization'
        },
        {
          metric: 'Risk Score',
          current: 65,
          predicted: 58,
          confidence: 81,
          trend: 'down',
          impact: '-7 points reduction'
        },
        {
          metric: 'Diversification Index',
          current: 42,
          predicted: 78,
          confidence: 85,
          trend: 'up',
          impact: '+36 points improvement'
        }
      ]
    },
    {
      id: 'goal-achievement',
      name: 'Goal Achievement Probability',
      description: 'Calculates likelihood of reaching financial goals on time',
      accuracy: 91,
      timeframe: 'Variable',
      category: 'Goals',
      predictions: [
        {
          metric: 'Emergency Fund Goal',
          current: 68.5,
          predicted: 100,
          confidence: 94,
          trend: 'up',
          impact: 'On track for Aug 2024'
        },
        {
          metric: 'Retirement Readiness',
          current: 73,
          predicted: 92,
          confidence: 82,
          trend: 'up',
          impact: '3 years early retirement'
        },
        {
          metric: 'Home Deposit Goal',
          current: 29,
          predicted: 85,
          confidence: 76,
          trend: 'up',
          impact: 'Achievable by 2026'
        },
        {
          metric: 'Education Fund',
          current: 15,
          predicted: 78,
          confidence: 88,
          trend: 'up',
          impact: 'On track for 2030'
        }
      ]
    }
  ];

  // Mock scenario analyses
  const scenarioAnalyses: ScenarioAnalysis[] = [
    {
      id: '1',
      name: 'Economic Recession Impact',
      description: 'Analysis of how a potential economic downturn could affect your finances',
      probability: 25,
      impact: 'negative',
      financialImpact: -45000,
      timeframe: '12-18 months',
      recommendations: [
        'Increase emergency fund to 8 months of expenses',
        'Reduce high-risk investments by 15%',
        'Consider recession-proof income streams',
        'Review and optimize all recurring expenses'
      ]
    },
    {
      id: '2',
      name: 'Career Advancement Opportunity',
      description: 'Potential promotion or job change increasing income by 25%',
      probability: 68,
      impact: 'positive',
      financialImpact: 135000,
      timeframe: '6-12 months',
      recommendations: [
        'Increase retirement contributions to 15%',
        'Accelerate emergency fund completion',
        'Consider upgrading investment strategy',
        'Plan for lifestyle inflation management'
      ]
    },
    {
      id: '3',
      name: 'Property Investment Opportunity',
      description: 'Favorable market conditions for real estate investment',
      probability: 42,
      impact: 'positive',
      financialImpact: 89000,
      timeframe: '2-3 years',
      recommendations: [
        'Build property investment fund',
        'Research high-growth areas',
        'Consider REIT investments as alternative',
        'Optimize current property portfolio'
      ]
    },
    {
      id: '4',
      name: 'Healthcare Cost Increase',
      description: 'Rising medical costs and potential health issues',
      probability: 35,
      impact: 'negative',
      financialImpact: -28000,
      timeframe: '3-5 years',
      recommendations: [
        'Increase health savings contributions',
        'Review medical aid coverage',
        'Invest in preventive healthcare',
        'Consider health insurance upgrades'
      ]
    }
  ];

  // Mock forecast data for charts
  const forecastData = [
    { month: 'Jan', actual: 31500, predicted: 31500, optimized: 31500 },
    { month: 'Feb', actual: 33200, predicted: 32800, optimized: 30500 },
    { month: 'Mar', actual: null, predicted: 34100, optimized: 29800 },
    { month: 'Apr', actual: null, predicted: 35200, optimized: 29200 },
    { month: 'May', actual: null, predicted: 36800, optimized: 28800 },
    { month: 'Jun', actual: null, predicted: 38500, optimized: 28500 },
  ];

  const currentModel = predictionModels.find(m => m.id === activeModel) || predictionModels[0];

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsAnalyzing(false);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-success-600" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-error-600" />;
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'positive':
        return 'text-success-600 bg-success-50 dark:bg-success-900/20';
      case 'negative':
        return 'text-error-600 bg-error-50 dark:bg-error-900/20';
      default:
        return 'text-gray-600 bg-gray-50 dark:bg-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-purple-600 via-primary-600 to-secondary-600 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-full">
              <Brain className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Predictive Analytics</h1>
              <p className="text-purple-100">
                AI-powered financial forecasting and scenario analysis
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="secondary"
              icon={isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
              onClick={runAnalysis}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing...' : 'Run Analysis'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Model Selection */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Prediction Models</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Time Horizon:</span>
            <select
              value={timeHorizon}
              onChange={(e) => setTimeHorizon(e.target.value as any)}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="3m">3 Months</option>
              <option value="6m">6 Months</option>
              <option value="1y">1 Year</option>
              <option value="5y">5 Years</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {predictionModels.map((model) => (
            <button
              key={model.id}
              onClick={() => setActiveModel(model.id)}
              className={`p-4 border-2 rounded-lg text-left transition-all ${
                activeModel === model.id
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900 dark:text-white">{model.name}</h4>
                <span className="text-xs bg-success-100 text-success-700 px-2 py-1 rounded-full">
                  {model.accuracy}% accurate
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{model.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>{model.category}</span>
                <span>{model.timeframe}</span>
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Current Model Predictions */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{currentModel.name}</h3>
            <p className="text-gray-600 dark:text-gray-400">{currentModel.description}</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm bg-success-100 text-success-700 px-3 py-1 rounded-full">
              {currentModel.accuracy}% Accuracy
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentModel.predictions.map((prediction, index) => (
            <Card key={index} className="border border-gray-200 dark:border-gray-700">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">{prediction.metric}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    {getTrendIcon(prediction.trend)}
                    <span className="text-sm text-gray-600 dark:text-gray-400">{prediction.impact}</span>
                  </div>
                </div>
                <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full">
                  {prediction.confidence}% confidence
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Current</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {prediction.metric.includes('Value') || prediction.metric.includes('Income') || prediction.metric.includes('Expenses') 
                      ? formatCurrency(prediction.current)
                      : `${prediction.current}${prediction.metric.includes('Ratio') || prediction.metric.includes('Rate') || prediction.metric.includes('Score') || prediction.metric.includes('Index') ? '%' : ''}`
                    }
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Predicted</span>
                  <span className="font-semibold text-primary-600">
                    {prediction.metric.includes('Value') || prediction.metric.includes('Income') || prediction.metric.includes('Expenses')
                      ? formatCurrency(prediction.predicted)
                      : `${prediction.predicted}${prediction.metric.includes('Ratio') || prediction.metric.includes('Rate') || prediction.metric.includes('Score') || prediction.metric.includes('Index') ? '%' : ''}`
                    }
                  </span>
                </div>

                <ProgressBar
                  progress={Math.min((prediction.predicted / Math.max(prediction.current, prediction.predicted)) * 100, 100)}
                  color={prediction.trend === 'up' ? 'success' : prediction.trend === 'down' ? 'warning' : 'primary'}
                  size="sm"
                />
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Forecast Chart */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Financial Forecast</h3>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />}>
              Export
            </Button>
            <Button variant="outline" size="sm" icon={<Share className="w-4 h-4" />}>
              Share
            </Button>
          </div>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" className="text-gray-600 dark:text-gray-400" fontSize={12} />
              <YAxis className="text-gray-600 dark:text-gray-400" fontSize={12} tickFormatter={(value) => `R${(value / 1000).toFixed(0)}k`} />
              <Tooltip 
                formatter={(value: any, name: string) => [formatCurrency(value), name]}
                labelStyle={{ color: '#374151' }}
                contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
              />
              <Area type="monotone" dataKey="actual" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} name="Actual" />
              <Area type="monotone" dataKey="predicted" stackId="2" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} name="Predicted" />
              <Area type="monotone" dataKey="optimized" stackId="3" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} name="Optimized" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Scenario Analysis */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Scenario Analysis</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {scenarioAnalyses.map((scenario) => (
            <Card key={scenario.id} className="border border-gray-200 dark:border-gray-700">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">{scenario.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{scenario.description}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${getImpactColor(scenario.impact)}`}>
                  {scenario.impact}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Probability</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{scenario.probability}%</span>
                </div>
                
                <ProgressBar progress={scenario.probability} color="primary" size="sm" />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Financial Impact</span>
                  <span className={`font-semibold ${scenario.financialImpact > 0 ? 'text-success-600' : 'text-error-600'}`}>
                    {scenario.financialImpact > 0 ? '+' : ''}{formatCurrency(scenario.financialImpact)}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Timeframe</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{scenario.timeframe}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="text-sm font-medium text-gray-900 dark:text-white">Recommendations:</h5>
                <ul className="space-y-1">
                  {scenario.recommendations.slice(0, 2).map((rec, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle className="w-4 h-4 text-success-600 mt-0.5 flex-shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
                {scenario.recommendations.length > 2 && (
                  <Button variant="ghost" size="sm" className="mt-2">
                    View All Recommendations
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* AI Insights */}
      <Card className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20">
        <div className="flex items-start space-x-4">
          <Brain className="w-6 h-6 text-primary-600 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI Insights Summary</h3>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>• Your financial trajectory shows strong improvement potential with 89% confidence</p>
              <p>• Implementing AI recommendations could accelerate goal achievement by 18 months</p>
              <p>• Current risk exposure is moderate; diversification could reduce volatility by 23%</p>
              <p>• Emergency fund completion is critical - prioritize this over discretionary investments</p>
            </div>
            <Button variant="primary" size="sm" className="mt-4">
              Get Detailed Action Plan
              <ArrowRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};