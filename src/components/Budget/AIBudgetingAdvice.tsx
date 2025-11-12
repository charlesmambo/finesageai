import React, { useState } from 'react';
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  AlertTriangle, 
  CheckCircle, 
  Lightbulb, 
  DollarSign, 
  PieChart, 
  Calendar, 
  ArrowRight, 
  Sparkles, 
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Star,
  Zap
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { formatCurrency } from '../../utils/helpers';

interface BudgetAdvice {
  id: string;
  type: 'optimization' | 'warning' | 'opportunity' | 'goal' | 'insight';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
  actionable: boolean;
  category?: string;
  currentAmount?: number;
  suggestedAmount?: number;
  potentialSavings?: number;
  confidence: number;
  reasoning: string[];
  quickActions?: Array<{
    label: string;
    action: string;
  }>;
}

interface BudgetAnalysis {
  overallScore: number;
  totalSavingsPotential: number;
  riskLevel: 'low' | 'medium' | 'high';
  budgetEfficiency: number;
  recommendations: BudgetAdvice[];
}

const mockBudgetAnalysis: BudgetAnalysis = {
  overallScore: 78,
  totalSavingsPotential: 3450,
  riskLevel: 'medium',
  budgetEfficiency: 82,
  recommendations: [
    {
      id: '1',
      type: 'optimization',
      priority: 'high',
      title: 'Optimize Entertainment Spending',
      description: 'You\'re spending 23% more on entertainment than similar users. Consider reducing streaming subscriptions and dining out frequency.',
      impact: 'Save R850/month',
      actionable: true,
      category: 'Entertainment',
      currentAmount: 2200,
      suggestedAmount: 1350,
      potentialSavings: 850,
      confidence: 92,
      reasoning: [
        'You have 4 active streaming subscriptions (Netflix, Disney+, Amazon Prime, Apple TV+)',
        'Dining out frequency increased 40% in the last 3 months',
        'Similar income users spend average R1,350 on entertainment'
      ],
      quickActions: [
        { label: 'Cancel unused subscriptions', action: 'cancel_subscriptions' },
        { label: 'Set dining out limit', action: 'set_dining_limit' }
      ]
    },
    {
      id: '2',
      type: 'opportunity',
      priority: 'high',
      title: 'Increase Emergency Fund Allocation',
      description: 'Your emergency fund is growing slowly. Redirect some entertainment savings to reach your 6-month goal faster.',
      impact: 'Reach goal 8 months earlier',
      actionable: true,
      category: 'Savings',
      currentAmount: 2000,
      suggestedAmount: 2850,
      potentialSavings: 0,
      confidence: 88,
      reasoning: [
        'Current emergency fund covers only 2.1 months of expenses',
        'Recommended target is 6 months (R180,000)',
        'Increasing monthly contribution by R850 accelerates timeline significantly'
      ],
      quickActions: [
        { label: 'Increase auto-transfer', action: 'increase_transfer' },
        { label: 'Set up goal tracking', action: 'setup_tracking' }
      ]
    },
    {
      id: '3',
      type: 'warning',
      priority: 'medium',
      title: 'Transportation Costs Rising',
      description: 'Your fuel and transport expenses have increased 18% over the last quarter. Consider carpooling or public transport alternatives.',
      impact: 'Potential R450/month savings',
      actionable: true,
      category: 'Transportation',
      currentAmount: 2800,
      suggestedAmount: 2350,
      potentialSavings: 450,
      confidence: 76,
      reasoning: [
        'Fuel costs increased due to more frequent office visits',
        'Uber usage up 35% compared to last quarter',
        'Public transport could save R15-25 per day'
      ],
      quickActions: [
        { label: 'Explore MyCiTi routes', action: 'explore_transport' },
        { label: 'Set up carpool group', action: 'setup_carpool' }
      ]
    },
    {
      id: '4',
      type: 'insight',
      priority: 'medium',
      title: 'Grocery Shopping Optimization',
      description: 'You\'re doing great with grocery spending! You\'re 15% below average. Consider meal planning to maintain this efficiency.',
      impact: 'Maintain R600/month savings',
      actionable: true,
      category: 'Groceries',
      currentAmount: 3400,
      suggestedAmount: 3400,
      potentialSavings: 0,
      confidence: 94,
      reasoning: [
        'Consistently shopping at cost-effective stores (Woolworths, Pick n Pay)',
        'Good balance between fresh and packaged goods',
        'Minimal food waste based on purchase patterns'
      ],
      quickActions: [
        { label: 'Create meal plan template', action: 'create_meal_plan' },
        { label: 'Set up shopping list automation', action: 'automate_shopping' }
      ]
    },
    {
      id: '5',
      type: 'goal',
      priority: 'low',
      title: 'Investment Opportunity',
      description: 'With your improved budget efficiency, consider increasing your investment contributions by R500/month.',
      impact: 'R180,000 additional growth over 10 years',
      actionable: true,
      category: 'Investments',
      currentAmount: 3000,
      suggestedAmount: 3500,
      potentialSavings: 0,
      confidence: 85,
      reasoning: [
        'Your debt-to-income ratio is healthy (12%)',
        'Emergency fund on track to reach target',
        'Market conditions favorable for long-term growth'
      ],
      quickActions: [
        { label: 'Increase TFSA contribution', action: 'increase_tfsa' },
        { label: 'Explore ETF options', action: 'explore_etfs' }
      ]
    }
  ]
};

export const AIBudgetingAdvice: React.FC = () => {
  const [analysis, setAnalysis] = useState<BudgetAnalysis>(mockBudgetAnalysis);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [expandedAdvice, setExpandedAdvice] = useState<string | null>(null);
  const [appliedActions, setAppliedActions] = useState<Set<string>>(new Set());

  const getAdviceIcon = (type: string) => {
    switch (type) {
      case 'optimization':
        return <TrendingUp className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'opportunity':
        return <Target className="w-5 h-5" />;
      case 'goal':
        return <Star className="w-5 h-5" />;
      case 'insight':
        return <Lightbulb className="w-5 h-5" />;
      default:
        return <Brain className="w-5 h-5" />;
    }
  };

  const getAdviceColor = (type: string) => {
    switch (type) {
      case 'optimization':
        return 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300';
      case 'warning':
        return 'bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-300';
      case 'opportunity':
        return 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-300';
      case 'goal':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300';
      case 'insight':
        return 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/20 dark:text-secondary-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-error-100 text-error-700 dark:bg-error-900/20 dark:text-error-300';
      case 'medium':
        return 'bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-300';
      case 'low':
        return 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getRiskLevelColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'text-success-600';
      case 'medium':
        return 'text-warning-600';
      case 'high':
        return 'text-error-600';
      default:
        return 'text-gray-600';
    }
  };

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // In a real app, this would call an AI service
    setAnalysis(mockBudgetAnalysis);
    setIsAnalyzing(false);
  };

  const applyQuickAction = (adviceId: string, action: string) => {
    setAppliedActions(prev => new Set([...prev, `${adviceId}-${action}`]));
    // TODO: Implement actual action logic
    console.log(`Applying action: ${action} for advice: ${adviceId}`);
  };

  const toggleAdviceExpansion = (adviceId: string) => {
    setExpandedAdvice(expandedAdvice === adviceId ? null : adviceId);
  };

  return (
    <div className="space-y-6">
      {/* AI Analysis Header */}
      <Card className="bg-gradient-to-r from-purple-600 to-primary-600 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-full">
              <Brain className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-bold">AI Budget Coach</h2>
              <p className="text-purple-100">
                Personalized insights and recommendations for your budget
              </p>
            </div>
          </div>
          <Button
            variant="secondary"
            icon={isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            onClick={runAnalysis}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? 'Analyzing...' : 'Refresh Analysis'}
          </Button>
        </div>
      </Card>

      {/* Budget Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-700 dark:text-primary-300">Budget Score</p>
              <p className="text-2xl font-bold text-primary-900 dark:text-primary-100">{analysis.overallScore}/100</p>
              <p className="text-sm text-primary-600 dark:text-primary-400 mt-1">
                {analysis.overallScore >= 80 ? 'Excellent' : analysis.overallScore >= 60 ? 'Good' : 'Needs Work'}
              </p>
            </div>
            <div className="relative">
              <svg className="w-16 h-16 transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                  className="text-primary-200 dark:text-primary-800"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 28}`}
                  strokeDashoffset={`${2 * Math.PI * 28 * (1 - analysis.overallScore / 100)}`}
                  className="text-primary-600 dark:text-primary-400"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-success-700 dark:text-success-300">Savings Potential</p>
              <p className="text-2xl font-bold text-success-900 dark:text-success-100">
                {formatCurrency(analysis.totalSavingsPotential)}
              </p>
              <p className="text-sm text-success-600 dark:text-success-400 mt-1">per month</p>
            </div>
            <DollarSign className="w-8 h-8 text-success-600 dark:text-success-400" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100 dark:from-secondary-900/20 dark:to-secondary-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Budget Efficiency</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-secondary-100">{analysis.budgetEfficiency}%</p>
              <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-1">vs optimal</p>
            </div>
            <PieChart className="w-8 h-8 text-secondary-600 dark:text-secondary-400" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-warning-50 to-warning-100 dark:from-warning-900/20 dark:to-warning-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-warning-700 dark:text-warning-300">Risk Level</p>
              <p className={`text-2xl font-bold capitalize ${getRiskLevelColor(analysis.riskLevel)}`}>
                {analysis.riskLevel}
              </p>
              <p className="text-sm text-warning-600 dark:text-warning-400 mt-1">financial risk</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-warning-600 dark:text-warning-400" />
          </div>
        </Card>
      </div>

      {/* AI Recommendations */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI Recommendations</h3>
            <p className="text-gray-600 dark:text-gray-400">Personalized advice based on your spending patterns</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {analysis.recommendations.length} insights
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {analysis.recommendations.map((advice) => (
            <Card key={advice.id} className="border border-gray-200 dark:border-gray-700">
              <div className="space-y-4">
                {/* Advice Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className={`p-2 rounded-full ${getAdviceColor(advice.type)}`}>
                      {getAdviceIcon(advice.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white">{advice.title}</h4>
                        <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(advice.priority)}`}>
                          {advice.priority} priority
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {advice.confidence}% confidence
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                        {advice.description}
                      </p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-sm font-medium text-success-600">
                          {advice.impact}
                        </span>
                        {advice.category && (
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            Category: {advice.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={expandedAdvice === advice.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    onClick={() => toggleAdviceExpansion(advice.id)}
                  />
                </div>

                {/* Budget Comparison */}
                {advice.currentAmount && advice.suggestedAmount && (
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Current</p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(advice.currentAmount)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Suggested</p>
                        <p className="font-semibold text-primary-600">
                          {formatCurrency(advice.suggestedAmount)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Monthly Impact</p>
                        <p className="font-semibold text-success-600">
                          {advice.potentialSavings ? `+${formatCurrency(advice.potentialSavings)}` : 'Maintained'}
                        </p>
                      </div>
                    </div>
                    {advice.currentAmount !== advice.suggestedAmount && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                          <span>Adjustment needed</span>
                          <span>
                            {((advice.suggestedAmount - advice.currentAmount) / advice.currentAmount * 100).toFixed(1)}%
                          </span>
                        </div>
                        <ProgressBar
                          progress={Math.abs((advice.suggestedAmount - advice.currentAmount) / advice.currentAmount * 100)}
                          color={advice.suggestedAmount < advice.currentAmount ? 'success' : 'warning'}
                          size="sm"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Quick Actions */}
                {advice.quickActions && advice.quickActions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {advice.quickActions.map((action, index) => (
                      <Button
                        key={index}
                        variant={appliedActions.has(`${advice.id}-${action.action}`) ? 'secondary' : 'outline'}
                        size="sm"
                        icon={appliedActions.has(`${advice.id}-${action.action}`) ? 
                          <CheckCircle className="w-3 h-3" /> : 
                          <ArrowRight className="w-3 h-3" />
                        }
                        onClick={() => applyQuickAction(advice.id, action.action)}
                        disabled={appliedActions.has(`${advice.id}-${action.action}`)}
                      >
                        {appliedActions.has(`${advice.id}-${action.action}`) ? 'Applied' : action.label}
                      </Button>
                    ))}
                  </div>
                )}

                {/* Expanded Details */}
                {expandedAdvice === advice.id && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <h5 className="font-medium text-gray-900 dark:text-white mb-3">AI Reasoning</h5>
                    <ul className="space-y-2">
                      {advice.reasoning.map((reason, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400">
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mt-4 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <Lightbulb className="w-4 h-4 text-primary-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-primary-900 dark:text-primary-100">
                            Pro Tip
                          </p>
                          <p className="text-sm text-primary-700 dark:text-primary-300 mt-1">
                            {advice.type === 'optimization' && 'Start with small changes and gradually adjust your spending habits for sustainable results.'}
                            {advice.type === 'warning' && 'Address this issue early to prevent it from becoming a larger financial problem.'}
                            {advice.type === 'opportunity' && 'This is a great chance to accelerate your financial goals with minimal lifestyle impact.'}
                            {advice.type === 'goal' && 'Consider this recommendation as part of your long-term financial strategy.'}
                            {advice.type === 'insight' && 'Keep up the good work! Maintaining these positive habits will benefit your long-term financial health.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Implementation Timeline */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Implementation Roadmap</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
            <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
              1
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 dark:text-white">Week 1-2: Quick Wins</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Cancel unused subscriptions, set up automated transfers, review and optimize recurring expenses
              </p>
            </div>
            <span className="text-sm font-medium text-success-600">~R850/month savings</span>
          </div>

          <div className="flex items-center space-x-4 p-4 bg-secondary-50 dark:bg-secondary-900/20 rounded-lg">
            <div className="w-8 h-8 bg-secondary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
              2
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 dark:text-white">Month 1-2: Habit Changes</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Implement transportation alternatives, establish meal planning routine, adjust entertainment budget
              </p>
            </div>
            <span className="text-sm font-medium text-success-600">~R1,300/month savings</span>
          </div>

          <div className="flex items-center space-x-4 p-4 bg-success-50 dark:bg-success-900/20 rounded-lg">
            <div className="w-8 h-8 bg-success-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
              3
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 dark:text-white">Month 3+: Long-term Optimization</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Increase investment contributions, optimize insurance policies, review and adjust all categories
              </p>
            </div>
            <span className="text-sm font-medium text-success-600">Full R3,450/month potential</span>
          </div>
        </div>
      </Card>
    </div>
  );
};