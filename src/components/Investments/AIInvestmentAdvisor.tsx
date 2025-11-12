import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Zap, 
  AlertTriangle, 
  CheckCircle, 
  DollarSign,
  PieChart,
  BarChart3,
  Star,
  Eye,
  Shield,
  Clock,
  Lightbulb,
  ArrowRight,
  RefreshCw,
  Download,
  Share,
  Settings,
  Globe,
  Calendar,
  Award,
  Sparkles
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { formatCurrency, formatPercent } from '../../utils/helpers';

interface AIInvestmentSuggestion {
  id: string;
  type: 'buy' | 'sell' | 'rebalance' | 'optimize';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  title: string;
  description: string;
  reasoning: string[];
  expectedReturn: number;
  riskLevel: 'low' | 'moderate' | 'high';
  timeHorizon: string;
  confidence: number;
  potentialGain: number;
  currentAllocation?: number;
  suggestedAllocation?: number;
  marketTiming: 'excellent' | 'good' | 'fair' | 'poor';
  quickActions: Array<{
    label: string;
    action: string;
    type: 'primary' | 'secondary';
  }>;
}

interface PortfolioAnalysis {
  overallScore: number;
  diversificationScore: number;
  riskScore: number;
  performanceScore: number;
  costEfficiencyScore: number;
  taxEfficiencyScore: number;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

interface MarketInsight {
  id: string;
  type: 'trend' | 'opportunity' | 'warning' | 'news';
  title: string;
  description: string;
  impact: 'positive' | 'negative' | 'neutral';
  relevance: number;
  timeframe: string;
  actionable: boolean;
  relatedAssets: string[];
}

export const AIInvestmentAdvisor: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'suggestions' | 'analysis' | 'insights' | 'optimization'>('suggestions');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [riskTolerance, setRiskTolerance] = useState<'conservative' | 'moderate' | 'aggressive'>('moderate');

  // Mock AI investment suggestions
  const [aiSuggestions] = useState<AIInvestmentSuggestion[]>([
    {
      id: '1',
      type: 'rebalance',
      priority: 'high',
      title: 'Portfolio Rebalancing Opportunity',
      description: 'Your SA equity allocation is 76% - significantly above optimal. Rebalancing to 50% SA, 30% international, 20% bonds could reduce risk by 18% while maintaining similar returns.',
      reasoning: [
        'Current SA equity weighting creates concentration risk',
        'International diversification reduces volatility',
        'Bond allocation provides stability during market downturns',
        'Optimal allocation based on your moderate risk profile'
      ],
      expectedReturn: 8.7,
      riskLevel: 'moderate',
      timeHorizon: 'Long-term (5+ years)',
      confidence: 92,
      potentialGain: 12500,
      currentAllocation: 76,
      suggestedAllocation: 50,
      marketTiming: 'excellent',
      quickActions: [
        { label: 'Auto-Rebalance', action: 'auto_rebalance', type: 'primary' },
        { label: 'View Details', action: 'view_details', type: 'secondary' }
      ]
    },
    {
      id: '2',
      type: 'buy',
      priority: 'high',
      title: 'JSE Technology Sector Opportunity',
      description: 'AI analysis shows JSE technology stocks are 23% undervalued. Naspers (NPN) and Prosus (PRX) show strong recovery potential with 15-20% upside in next 12 months.',
      reasoning: [
        'Technology sector trading below historical averages',
        'Strong earnings growth expected in Q2-Q3',
        'Currency hedging provides additional protection',
        'Aligns with your growth investment strategy'
      ],
      expectedReturn: 17.5,
      riskLevel: 'moderate',
      timeHorizon: 'Medium-term (1-3 years)',
      confidence: 84,
      potentialGain: 8750,
      marketTiming: 'good',
      quickActions: [
        { label: 'Invest R5,000', action: 'invest_tech', type: 'primary' },
        { label: 'Research More', action: 'research', type: 'secondary' }
      ]
    },
    {
      id: '3',
      type: 'optimize',
      priority: 'medium',
      title: 'Tax-Free Savings Optimization',
      description: 'You have R12,600 remaining in your annual TFSA allowance. Investing this in a balanced fund could save R189,000 in taxes over 15 years.',
      reasoning: [
        'TFSA allowance expires at year-end',
        'Tax-free growth compounds significantly over time',
        'Balanced fund suits your risk profile',
        'No capital gains tax on withdrawals'
      ],
      expectedReturn: 9.2,
      riskLevel: 'low',
      timeHorizon: 'Long-term (15+ years)',
      confidence: 96,
      potentialGain: 189000,
      marketTiming: 'excellent',
      quickActions: [
        { label: 'Maximize TFSA', action: 'max_tfsa', type: 'primary' },
        { label: 'Learn More', action: 'learn_tfsa', type: 'secondary' }
      ]
    },
    {
      id: '4',
      type: 'sell',
      priority: 'medium',
      title: 'Reduce Single Stock Concentration',
      description: 'Shoprite Holdings represents 15% of your portfolio - above the recommended 5% single stock limit. Consider reducing position and diversifying.',
      reasoning: [
        'Single stock concentration increases portfolio risk',
        'Retail sector facing headwinds from economic pressure',
        'Better opportunities in diversified ETFs',
        'Reduces company-specific risk exposure'
      ],
      expectedReturn: 8.1,
      riskLevel: 'low',
      timeHorizon: 'Immediate',
      confidence: 88,
      potentialGain: 3200,
      currentAllocation: 15,
      suggestedAllocation: 5,
      marketTiming: 'fair',
      quickActions: [
        { label: 'Reduce Position', action: 'reduce_position', type: 'primary' },
        { label: 'Set Alert', action: 'set_alert', type: 'secondary' }
      ]
    },
    {
      id: '5',
      type: 'buy',
      priority: 'low',
      title: 'International Diversification',
      description: 'Consider adding Satrix MSCI World ETF for international exposure. Global markets offer better diversification and growth opportunities.',
      reasoning: [
        'International diversification reduces country risk',
        'Access to global growth companies',
        'Currency diversification benefits',
        'Low-cost ETF with broad market exposure'
      ],
      expectedReturn: 10.4,
      riskLevel: 'moderate',
      timeHorizon: 'Long-term (5+ years)',
      confidence: 79,
      potentialGain: 15600,
      marketTiming: 'good',
      quickActions: [
        { label: 'Add to Watchlist', action: 'add_watchlist', type: 'primary' },
        { label: 'Compare ETFs', action: 'compare_etfs', type: 'secondary' }
      ]
    }
  ]);

  // Mock portfolio analysis
  const [portfolioAnalysis] = useState<PortfolioAnalysis>({
    overallScore: 74,
    diversificationScore: 62,
    riskScore: 78,
    performanceScore: 81,
    costEfficiencyScore: 85,
    taxEfficiencyScore: 68,
    strengths: [
      'Strong performance in SA equity positions',
      'Low-cost ETF selection',
      'Good emergency fund coverage',
      'Consistent investment discipline'
    ],
    weaknesses: [
      'Over-concentration in SA market (76%)',
      'Limited international exposure',
      'Single stock concentration risk',
      'Underutilized TFSA allowance'
    ],
    opportunities: [
      'International diversification potential',
      'Tax-free savings optimization',
      'Sector rotation opportunities',
      'Alternative investment options'
    ],
    threats: [
      'SA economic uncertainty',
      'Currency volatility risk',
      'Interest rate changes',
      'Market concentration risk'
    ]
  });

  // Mock market insights
  const [marketInsights] = useState<MarketInsight[]>([
    {
      id: '1',
      type: 'opportunity',
      title: 'JSE Small Cap Value Opportunity',
      description: 'Small cap stocks are trading at 15-year lows relative to large caps. Historical data shows strong outperformance following such periods.',
      impact: 'positive',
      relevance: 87,
      timeframe: '6-18 months',
      actionable: true,
      relatedAssets: ['Small Cap ETFs', 'Value Stocks']
    },
    {
      id: '2',
      type: 'warning',
      title: 'Rising Interest Rate Environment',
      description: 'SARB likely to maintain higher rates through 2024. This could pressure high-dividend stocks and REITs while benefiting money market funds.',
      impact: 'negative',
      relevance: 92,
      timeframe: '12-24 months',
      actionable: true,
      relatedAssets: ['REITs', 'Dividend Stocks', 'Money Market']
    },
    {
      id: '3',
      type: 'trend',
      title: 'ESG Investment Growth',
      description: 'Environmental, Social, and Governance investing gaining momentum in SA. ESG funds showing strong inflows and performance.',
      impact: 'positive',
      relevance: 73,
      timeframe: '2-5 years',
      actionable: true,
      relatedAssets: ['ESG ETFs', 'Sustainable Funds']
    },
    {
      id: '4',
      type: 'news',
      title: 'Rand Strength vs Dollar',
      description: 'ZAR showing resilience against USD. This could impact returns from international investments and offshore exposure strategies.',
      impact: 'neutral',
      relevance: 68,
      timeframe: '3-6 months',
      actionable: false,
      relatedAssets: ['International ETFs', 'Currency Hedged Funds']
    }
  ]);

  const runPortfolioAnalysis = async () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsAnalyzing(false);
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'buy':
        return <TrendingUp className="w-5 h-5 text-success-600" />;
      case 'sell':
        return <TrendingDown className="w-5 h-5 text-error-600" />;
      case 'rebalance':
        return <PieChart className="w-5 h-5 text-primary-600" />;
      case 'optimize':
        return <Zap className="w-5 h-5 text-warning-600" />;
      default:
        return <Brain className="w-5 h-5 text-gray-600" />;
    }
  };

  const getSuggestionColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'border-error-200 bg-error-50 dark:border-error-800 dark:bg-error-900/20';
      case 'high':
        return 'border-warning-200 bg-warning-50 dark:border-warning-800 dark:bg-warning-900/20';
      case 'medium':
        return 'border-primary-200 bg-primary-50 dark:border-primary-800 dark:bg-primary-900/20';
      case 'low':
        return 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800';
      default:
        return 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800';
    }
  };

  const getMarketTimingColor = (timing: string) => {
    switch (timing) {
      case 'excellent':
        return 'text-success-600 bg-success-100 dark:bg-success-900/20';
      case 'good':
        return 'text-primary-600 bg-primary-100 dark:bg-primary-900/20';
      case 'fair':
        return 'text-warning-600 bg-warning-100 dark:bg-warning-900/20';
      case 'poor':
        return 'text-error-600 bg-error-100 dark:bg-error-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-700';
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'opportunity':
        return <Sparkles className="w-4 h-4 text-success-600" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-warning-600" />;
      case 'trend':
        return <TrendingUp className="w-4 h-4 text-primary-600" />;
      case 'news':
        return <Globe className="w-4 h-4 text-secondary-600" />;
      default:
        return <Eye className="w-4 h-4 text-gray-600" />;
    }
  };

  const handleQuickAction = (suggestionId: string, action: string) => {
    console.log(`Executing action: ${action} for suggestion: ${suggestionId}`);
    // TODO: Implement actual action logic
  };

  const renderSuggestions = () => (
    <div className="space-y-6">
      {/* Risk Tolerance Selector */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">Investment Profile</h3>
          <Button
            variant="outline"
            size="sm"
            icon={isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
            onClick={runPortfolioAnalysis}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? 'Analyzing...' : 'Refresh Analysis'}
          </Button>
        </div>
        <div className="flex space-x-4">
          {[
            { id: 'conservative', label: 'Conservative', desc: 'Capital preservation focus' },
            { id: 'moderate', label: 'Moderate', desc: 'Balanced growth approach' },
            { id: 'aggressive', label: 'Aggressive', desc: 'Maximum growth potential' }
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setRiskTolerance(option.id as any)}
              className={`flex-1 p-4 border-2 rounded-lg text-left transition-all ${
                riskTolerance === option.id
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className="font-medium text-gray-900 dark:text-white">{option.label}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{option.desc}</div>
            </button>
          ))}
        </div>
      </Card>

      {/* AI Suggestions */}
      <div className="space-y-4">
        {aiSuggestions.map((suggestion) => (
          <Card key={suggestion.id} className={`border-2 ${getSuggestionColor(suggestion.priority)}`}>
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {getSuggestionIcon(suggestion.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{suggestion.title}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        suggestion.priority === 'urgent' ? 'bg-error-100 text-error-700' :
                        suggestion.priority === 'high' ? 'bg-warning-100 text-warning-700' :
                        suggestion.priority === 'medium' ? 'bg-primary-100 text-primary-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {suggestion.priority} priority
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {suggestion.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full">
                    {suggestion.confidence}% confidence
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getMarketTimingColor(suggestion.marketTiming)}`}>
                    {suggestion.marketTiming} timing
                  </span>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Expected Return</p>
                  <p className="font-semibold text-success-600">{formatPercent(suggestion.expectedReturn)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Risk Level</p>
                  <p className="font-semibold text-gray-900 dark:text-white capitalize">{suggestion.riskLevel}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Time Horizon</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{suggestion.timeHorizon}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Potential Gain</p>
                  <p className="font-semibold text-success-600">{formatCurrency(suggestion.potentialGain)}</p>
                </div>
              </div>

              {/* Allocation Change */}
              {suggestion.currentAllocation && suggestion.suggestedAllocation && (
                <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">Allocation Change</h4>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Current: {suggestion.currentAllocation}%</span>
                        <span>Suggested: {suggestion.suggestedAllocation}%</span>
                      </div>
                      <ProgressBar
                        progress={suggestion.currentAllocation}
                        color="warning"
                        size="sm"
                      />
                      <ProgressBar
                        progress={suggestion.suggestedAllocation}
                        color="success"
                        size="sm"
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* AI Reasoning */}
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900 dark:text-white">AI Analysis</h4>
                <ul className="space-y-1">
                  {suggestion.reasoning.map((reason, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle className="w-4 h-4 text-success-600 mt-0.5 flex-shrink-0" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Actions */}
              <div className="flex space-x-3">
                {suggestion.quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant={action.type === 'primary' ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => handleQuickAction(suggestion.id, action.action)}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderAnalysis = () => (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Portfolio Health Score
            </h3>
            <div className="flex items-center space-x-4">
              <div className="text-4xl font-bold text-primary-600">{portfolioAnalysis.overallScore}</div>
              <div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-success-600" />
                  <span className="text-sm font-medium text-success-600">
                    Above Average
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Market Average: 65
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-24 h-24">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-gray-200 dark:text-gray-700"
              />
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - portfolioAnalysis.overallScore / 100)}`}
                className="text-primary-600"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Award className="w-8 h-8 text-primary-600" />
            </div>
          </div>
        </div>
      </Card>

      {/* Detailed Scores */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Detailed Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { label: 'Diversification', score: portfolioAnalysis.diversificationScore, icon: PieChart },
            { label: 'Risk Management', score: portfolioAnalysis.riskScore, icon: Shield },
            { label: 'Performance', score: portfolioAnalysis.performanceScore, icon: TrendingUp },
            { label: 'Cost Efficiency', score: portfolioAnalysis.costEfficiencyScore, icon: DollarSign },
            { label: 'Tax Efficiency', score: portfolioAnalysis.taxEfficiencyScore, icon: Target },
          ].map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Icon className="w-5 h-5 text-primary-600" />
                  <span className="font-medium text-gray-900 dark:text-white">{metric.label}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">{metric.score}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">/100</span>
                </div>
                <ProgressBar
                  progress={metric.score}
                  color={metric.score >= 80 ? 'success' : metric.score >= 60 ? 'warning' : 'error'}
                />
              </div>
            );
          })}
        </div>
      </Card>

      {/* SWOT Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-success-200 bg-success-50 dark:border-success-800 dark:bg-success-900/20">
          <h4 className="font-semibold text-success-900 dark:text-success-100 mb-3 flex items-center">
            <CheckCircle className="w-5 h-5 mr-2" />
            Strengths
          </h4>
          <ul className="space-y-2">
            {portfolioAnalysis.strengths.map((strength, index) => (
              <li key={index} className="text-sm text-success-800 dark:text-success-200 flex items-start">
                <span className="w-1.5 h-1.5 bg-success-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                {strength}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="border-warning-200 bg-warning-50 dark:border-warning-800 dark:bg-warning-900/20">
          <h4 className="font-semibold text-warning-900 dark:text-warning-100 mb-3 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Areas for Improvement
          </h4>
          <ul className="space-y-2">
            {portfolioAnalysis.weaknesses.map((weakness, index) => (
              <li key={index} className="text-sm text-warning-800 dark:text-warning-200 flex items-start">
                <span className="w-1.5 h-1.5 bg-warning-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                {weakness}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="border-primary-200 bg-primary-50 dark:border-primary-800 dark:bg-primary-900/20">
          <h4 className="font-semibold text-primary-900 dark:text-primary-100 mb-3 flex items-center">
            <Sparkles className="w-5 h-5 mr-2" />
            Opportunities
          </h4>
          <ul className="space-y-2">
            {portfolioAnalysis.opportunities.map((opportunity, index) => (
              <li key={index} className="text-sm text-primary-800 dark:text-primary-200 flex items-start">
                <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                {opportunity}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="border-error-200 bg-error-50 dark:border-error-800 dark:bg-error-900/20">
          <h4 className="font-semibold text-error-900 dark:text-error-100 mb-3 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Risk Factors
          </h4>
          <ul className="space-y-2">
            {portfolioAnalysis.threats.map((threat, index) => (
              <li key={index} className="text-sm text-error-800 dark:text-error-200 flex items-start">
                <span className="w-1.5 h-1.5 bg-error-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                {threat}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );

  const renderInsights = () => (
    <div className="space-y-4">
      {marketInsights.map((insight) => (
        <Card key={insight.id} className="border border-gray-200 dark:border-gray-700">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 p-2 rounded-full bg-gray-100 dark:bg-gray-800">
              {getInsightIcon(insight.type)}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-white">{insight.title}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full">
                    {insight.relevance}% relevant
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{insight.timeframe}</span>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-3">
                {insight.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {insight.relatedAssets.map((asset, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 rounded"
                    >
                      {asset}
                    </span>
                  ))}
                </div>
                {insight.actionable && (
                  <Button size="sm" variant="outline">
                    Take Action
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderOptimization = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Portfolio Optimization Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Auto-Rebalancing',
              description: 'Automatically maintain target allocation',
              icon: PieChart,
              status: 'Available',
              action: 'Setup Auto-Rebalance'
            },
            {
              title: 'Tax-Loss Harvesting',
              description: 'Optimize for tax efficiency',
              icon: Target,
              status: 'Premium Feature',
              action: 'Upgrade to Access'
            },
            {
              title: 'Dollar-Cost Averaging',
              description: 'Automated regular investments',
              icon: Calendar,
              status: 'Active',
              action: 'Manage Schedule'
            },
            {
              title: 'Risk Monitoring',
              description: '24/7 portfolio risk analysis',
              icon: Shield,
              status: 'Active',
              action: 'View Alerts'
            },
            {
              title: 'Performance Analytics',
              description: 'Advanced performance tracking',
              icon: BarChart3,
              status: 'Available',
              action: 'View Analytics'
            },
            {
              title: 'AI Recommendations',
              description: 'Personalized investment advice',
              icon: Brain,
              status: 'Active',
              action: 'View Suggestions'
            }
          ].map((tool, index) => (
            <Card key={index} className="border border-gray-200 dark:border-gray-700">
              <div className="flex items-start space-x-3">
                <tool.icon className="w-6 h-6 text-primary-600 mt-1" />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">{tool.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{tool.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      tool.status === 'Active' ? 'bg-success-100 text-success-700' :
                      tool.status === 'Available' ? 'bg-primary-100 text-primary-700' :
                      'bg-warning-100 text-warning-700'
                    }`}>
                      {tool.status}
                    </span>
                    <Button size="sm" variant="outline">
                      {tool.action}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-primary-600 via-secondary-600 to-purple-600 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-full">
              <Brain className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">AI Investment Advisor</h1>
              <p className="text-primary-100">
                Intelligent portfolio analysis and personalized investment recommendations
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-center">
              <div className="text-2xl font-bold">{aiSuggestions.length}</div>
              <div className="text-sm text-primary-100">AI Suggestions</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-success-700 dark:text-success-300">Optimization Potential</p>
              <p className="text-xl font-bold text-success-900 dark:text-success-100">+R37,050</p>
            </div>
            <Zap className="w-6 h-6 text-success-600" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-700 dark:text-primary-300">Portfolio Score</p>
              <p className="text-xl font-bold text-primary-900 dark:text-primary-100">{portfolioAnalysis.overallScore}/100</p>
            </div>
            <Award className="w-6 h-6 text-primary-600" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-warning-50 to-warning-100 dark:from-warning-900/20 dark:to-warning-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-warning-700 dark:text-warning-300">Risk Level</p>
              <p className="text-xl font-bold text-warning-900 dark:text-warning-100 capitalize">{riskTolerance}</p>
            </div>
            <Shield className="w-6 h-6 text-warning-600" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100 dark:from-secondary-900/20 dark:to-secondary-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Market Insights</p>
              <p className="text-xl font-bold text-secondary-900 dark:text-secondary-100">{marketInsights.length}</p>
            </div>
            <Eye className="w-6 h-6 text-secondary-600" />
          </div>
        </Card>
      </div>

      {/* Tab Navigation */}
      <Card padding="sm">
        <div className="flex space-x-1 overflow-x-auto">
          {[
            { id: 'suggestions', label: 'AI Suggestions', icon: Lightbulb },
            { id: 'analysis', label: 'Portfolio Analysis', icon: BarChart3 },
            { id: 'insights', label: 'Market Insights', icon: Eye },
            { id: 'optimization', label: 'Optimization Tools', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Content */}
      {activeTab === 'suggestions' && renderSuggestions()}
      {activeTab === 'analysis' && renderAnalysis()}
      {activeTab === 'insights' && renderInsights()}
      {activeTab === 'optimization' && renderOptimization()}
    </div>
  );
};