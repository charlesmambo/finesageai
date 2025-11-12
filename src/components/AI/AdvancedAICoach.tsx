import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  MessageCircle, 
  Mic, 
  MicOff, 
  Send, 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  Target, 
  DollarSign,
  Heart,
  Zap,
  Eye,
  BarChart3,
  Calendar,
  Shield,
  Lightbulb,
  Star,
  ArrowRight,
  Clock,
  CheckCircle,
  Camera,
  FileText,
  Smartphone
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { formatCurrency } from '../../utils/helpers';

interface AIMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
  metadata?: {
    confidence: number;
    actionable: boolean;
    category: string;
    impact?: string;
  };
}

interface AIInsight {
  id: string;
  type: 'opportunity' | 'warning' | 'achievement' | 'prediction';
  title: string;
  description: string;
  impact: string;
  confidence: number;
  actionSteps: string[];
  timeframe: string;
  category: string;
}

interface FinancialHealthScore {
  overall: number;
  categories: {
    budgeting: number;
    saving: number;
    investing: number;
    debt: number;
    planning: number;
  };
  trend: 'improving' | 'stable' | 'declining';
  nextMilestone: string;
}

export const AdvancedAICoach: React.FC = () => {
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'insights' | 'health' | 'predictions'>('chat');

  // Mock AI insights
  const [aiInsights] = useState<AIInsight[]>([
    {
      id: '1',
      type: 'opportunity',
      title: 'Investment Opportunity Detected',
      description: 'Based on your spending patterns and savings rate, you have R8,500 available for investment this month. The JSE is showing strong momentum in the technology sector.',
      impact: 'Potential R2,100 annual returns',
      confidence: 94,
      actionSteps: [
        'Consider investing R5,000 in Satrix Top 40 ETF',
        'Allocate R3,500 to your Tax-Free Savings Account',
        'Set up automatic monthly investments'
      ],
      timeframe: 'Next 7 days',
      category: 'Investment'
    },
    {
      id: '2',
      type: 'warning',
      title: 'Spending Pattern Alert',
      description: 'Your entertainment spending has increased 35% over the last 3 weeks. At this rate, you\'ll exceed your monthly budget by R1,200.',
      impact: 'Budget overrun risk',
      confidence: 87,
      actionSteps: [
        'Review recent entertainment expenses',
        'Set weekly spending limits',
        'Consider free entertainment alternatives'
      ],
      timeframe: 'Immediate action needed',
      category: 'Budgeting'
    },
    {
      id: '3',
      type: 'achievement',
      title: 'Savings Milestone Reached!',
      description: 'Congratulations! You\'ve successfully saved R68,500 towards your emergency fund goal. You\'re now 68.5% of the way to your target.',
      impact: 'Emergency fund progress',
      confidence: 100,
      actionSteps: [
        'Celebrate this achievement!',
        'Maintain current savings rate',
        'Consider increasing target to 8 months of expenses'
      ],
      timeframe: 'Ongoing',
      category: 'Goals'
    },
    {
      id: '4',
      type: 'prediction',
      title: 'Retirement Readiness Forecast',
      description: 'Based on your current savings rate and investment performance, you\'re on track to retire comfortably at age 62, 3 years earlier than the national average.',
      impact: 'Early retirement possible',
      confidence: 82,
      actionSteps: [
        'Continue current investment strategy',
        'Consider increasing retirement contributions by 2%',
        'Review and optimize investment fees'
      ],
      timeframe: 'Long-term planning',
      category: 'Retirement'
    }
  ]);

  // Mock financial health score
  const [healthScore] = useState<FinancialHealthScore>({
    overall: 78,
    categories: {
      budgeting: 85,
      saving: 92,
      investing: 68,
      debt: 75,
      planning: 70
    },
    trend: 'improving',
    nextMilestone: 'Reach 80+ overall score by optimizing investment allocation'
  });

  // Initialize with welcome message
  useEffect(() => {
    const welcomeMessage: AIMessage = {
      id: '1',
      type: 'ai',
      content: `Hello! I'm your AI Financial Coach. I've been analyzing your financial data and I'm excited to help you optimize your financial future. 

Your current financial health score is ${healthScore.overall}/100, which is excellent! I've identified several opportunities to help you save an additional R3,450 per month and optimize your investment strategy.

What would you like to focus on today? I can help with:
• Investment opportunities and portfolio optimization
• Budget analysis and spending optimization  
• Goal planning and achievement strategies
• Debt management and payoff strategies
• Retirement and long-term planning

Just ask me anything about your finances!`,
      timestamp: new Date().toISOString(),
      metadata: {
        confidence: 100,
        actionable: true,
        category: 'welcome'
      }
    };
    setMessages([welcomeMessage]);
  }, [healthScore.overall]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: AIMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): AIMessage => {
    const responses = [
      {
        trigger: ['invest', 'investment', 'portfolio'],
        response: `Great question about investments! Based on your current portfolio and risk profile, I recommend:

🎯 **Immediate Actions:**
• Increase your TFSA contribution to R3,000/month (you're currently at R1,950)
• Consider adding international exposure through Satrix MSCI World ETF
• Your current 76% SA equity weighting is high - let's diversify

📊 **Portfolio Optimization:**
• Target allocation: 40% SA equity, 30% international equity, 20% bonds, 10% cash
• Expected annual return: 8-12% vs your current 6.8%
• Potential additional returns: R18,000+ annually

Would you like me to create a detailed rebalancing plan for you?`,
        confidence: 92,
        category: 'Investment'
      },
      {
        trigger: ['budget', 'spending', 'expenses'],
        response: `I've analyzed your spending patterns and found some optimization opportunities:

💡 **Smart Savings Identified:**
• Entertainment: You're spending 23% above average - potential savings R850/month
• Transportation: Consider MyCiTi bus pass - save R450/month
• Subscriptions: You have 4 streaming services - consolidate to save R300/month

📈 **Budget Optimization:**
• Redirect savings to emergency fund (currently 68.5% complete)
• Automate savings transfers on payday
• Set up spending alerts at 75% of category limits

Your disciplined approach to groceries is excellent - you're 15% below average! Keep that up.

Want me to create an optimized budget plan?`,
        confidence: 89,
        category: 'Budgeting'
      },
      {
        trigger: ['retire', 'retirement', 'pension'],
        response: `Excellent timing to discuss retirement! Your current trajectory is impressive:

🎯 **Retirement Forecast:**
• Projected retirement age: 62 (3 years early!)
• Monthly retirement income: R45,000 (inflation-adjusted)
• Retirement readiness: 82% on track

🚀 **Acceleration Opportunities:**
• Increase RA contribution by 2% → retire at 60
• Maximize TFSA (R36k annually) → additional R2.1M at retirement
• Consider preservation fund optimization

📊 **Current Status:**
• RA balance: R485,000 (excellent for your age)
• TFSA: R23,400 (room for growth)
• Discretionary investments: R108,000

Want me to model different retirement scenarios for you?`,
        confidence: 85,
        category: 'Retirement'
      }
    ];

    // Find matching response
    const matchedResponse = responses.find(r => 
      r.trigger.some(trigger => userInput.toLowerCase().includes(trigger))
    );

    if (matchedResponse) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: matchedResponse.response,
        timestamp: new Date().toISOString(),
        metadata: {
          confidence: matchedResponse.confidence,
          actionable: true,
          category: matchedResponse.category
        }
      };
    }

    // Default response
    return {
      id: Date.now().toString(),
      type: 'ai',
      content: `I understand you're asking about "${userInput}". Let me analyze your financial data to provide personalized advice...

Based on your current financial profile, here are some general recommendations:

💰 **Financial Health:** Your score of ${healthScore.overall}/100 is excellent
📈 **Next Steps:** Focus on investment diversification and goal acceleration
🎯 **Opportunities:** I've identified R3,450 in monthly optimization potential

Could you be more specific about what aspect of your finances you'd like to focus on? I can provide detailed analysis on:
• Investment strategy and portfolio optimization
• Budget analysis and expense reduction
• Goal planning and achievement timelines
• Debt management strategies
• Tax optimization opportunities`,
      timestamp: new Date().toISOString(),
      metadata: {
        confidence: 75,
        actionable: true,
        category: 'General'
      }
    };
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    // TODO: Implement actual voice recognition
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setInputMessage("How can I optimize my investment portfolio?");
      }, 3000);
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'opportunity':
        return <Sparkles className="w-5 h-5 text-success-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-warning-600" />;
      case 'achievement':
        return <Star className="w-5 h-5 text-primary-600" />;
      case 'prediction':
        return <TrendingUp className="w-5 h-5 text-secondary-600" />;
      default:
        return <Brain className="w-5 h-5 text-gray-600" />;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'opportunity':
        return 'border-success-200 bg-success-50 dark:border-success-800 dark:bg-success-900/20';
      case 'warning':
        return 'border-warning-200 bg-warning-50 dark:border-warning-800 dark:bg-warning-900/20';
      case 'achievement':
        return 'border-primary-200 bg-primary-50 dark:border-primary-800 dark:bg-primary-900/20';
      case 'prediction':
        return 'border-secondary-200 bg-secondary-50 dark:border-secondary-800 dark:bg-secondary-900/20';
      default:
        return 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800';
    }
  };

  const renderChatInterface = () => (
    <div className="flex flex-col h-[600px]">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] rounded-lg p-4 ${
              message.type === 'user'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
            }`}>
              {message.type === 'ai' && (
                <div className="flex items-center space-x-2 mb-2">
                  <Brain className="w-4 h-4 text-primary-600" />
                  <span className="text-sm font-medium text-primary-600">AI Coach</span>
                  {message.metadata && (
                    <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                      {message.metadata.confidence}% confidence
                    </span>
                  )}
                </div>
              )}
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {message.content}
              </div>
              <div className="text-xs opacity-70 mt-2">
                {new Date(message.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 max-w-[80%]">
              <div className="flex items-center space-x-2">
                <Brain className="w-4 h-4 text-primary-600" />
                <span className="text-sm font-medium text-primary-600">AI Coach is thinking...</span>
              </div>
              <div className="flex space-x-1 mt-2">
                <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            icon={<Camera className="w-4 h-4" />}
            title="Upload receipt or document"
          />
          <Button
            variant="outline"
            size="sm"
            icon={isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            onClick={toggleVoiceInput}
            className={isListening ? 'bg-error-100 text-error-600' : ''}
            title="Voice input"
          />
          <div className="flex-1">
            <Input
              placeholder={isListening ? "Listening..." : "Ask me anything about your finances..."}
              value={inputMessage}
              onChange={setInputMessage}
              disabled={isListening}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
          </div>
          <Button
            variant="primary"
            size="sm"
            icon={<Send className="w-4 h-4" />}
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isListening}
          />
        </div>
        
        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mt-3">
          {[
            "Optimize my investments",
            "Reduce my expenses", 
            "Plan for retirement",
            "Improve credit score",
            "Emergency fund strategy"
          ].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInputMessage(suggestion)}
              className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderInsights = () => (
    <div className="space-y-4">
      {aiInsights.map((insight) => (
        <Card key={insight.id} className={`border-2 ${getInsightColor(insight.type)}`}>
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              {getInsightIcon(insight.type)}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-white">{insight.title}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full">
                    {insight.confidence}% confidence
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{insight.timeframe}</span>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 leading-relaxed">
                {insight.description}
              </p>
              
              <div className="mb-3">
                <span className="text-sm font-medium text-success-600">
                  Impact: {insight.impact}
                </span>
              </div>
              
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">Recommended Actions:</h4>
                <ul className="space-y-1">
                  {insight.actionSteps.map((step, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle className="w-4 h-4 text-success-600 mt-0.5 flex-shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                  {insight.category}
                </span>
                <Button size="sm" variant="primary">
                  Take Action
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderHealthScore = () => (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Financial Health Score
            </h3>
            <div className="flex items-center space-x-4">
              <div className="text-4xl font-bold text-primary-600">{healthScore.overall}</div>
              <div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-success-600" />
                  <span className="text-sm font-medium text-success-600 capitalize">
                    {healthScore.trend}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Above average (National: 65)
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
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - healthScore.overall / 100)}`}
                className="text-primary-600"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Heart className="w-8 h-8 text-primary-600" />
            </div>
          </div>
        </div>
      </Card>

      {/* Category Breakdown */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Category Breakdown
        </h3>
        <div className="space-y-4">
          {Object.entries(healthScore.categories).map(([category, score]) => (
            <div key={category} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                  {category}
                </span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {score}/100
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    score >= 80 ? 'bg-success-600' :
                    score >= 60 ? 'bg-warning-600' : 'bg-error-600'
                  }`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Next Milestone */}
      <Card>
        <div className="flex items-start space-x-4">
          <Target className="w-6 h-6 text-primary-600 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Next Milestone
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              {healthScore.nextMilestone}
            </p>
            <Button size="sm" variant="primary" className="mt-3">
              Get Action Plan
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderPredictions = () => (
    <div className="space-y-6">
      {/* Financial Forecast */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          6-Month Financial Forecast
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-success-50 dark:bg-success-900/20 rounded-lg">
              <div>
                <p className="text-sm font-medium text-success-700 dark:text-success-300">
                  Projected Savings
                </p>
                <p className="text-xl font-bold text-success-900 dark:text-success-100">
                  {formatCurrency(89500)}
                </p>
              </div>
              <TrendingUp className="w-6 h-6 text-success-600" />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <div>
                <p className="text-sm font-medium text-primary-700 dark:text-primary-300">
                  Investment Growth
                </p>
                <p className="text-xl font-bold text-primary-900 dark:text-primary-100">
                  {formatCurrency(125000)}
                </p>
              </div>
              <BarChart3 className="w-6 h-6 text-primary-600" />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-warning-50 dark:bg-warning-900/20 rounded-lg">
              <div>
                <p className="text-sm font-medium text-warning-700 dark:text-warning-300">
                  Goal Completion
                </p>
                <p className="text-xl font-bold text-warning-900 dark:text-warning-100">
                  85%
                </p>
              </div>
              <Target className="w-6 h-6 text-warning-600" />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-secondary-50 dark:bg-secondary-900/20 rounded-lg">
              <div>
                <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                  Net Worth Growth
                </p>
                <p className="text-xl font-bold text-secondary-900 dark:text-secondary-100">
                  +12.5%
                </p>
              </div>
              <Zap className="w-6 h-6 text-secondary-600" />
            </div>
          </div>
        </div>
      </Card>

      {/* Predictive Insights */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Predictive Insights
        </h3>
        <div className="space-y-4">
          {[
            {
              title: "Emergency Fund Completion",
              prediction: "You'll reach your R100,000 emergency fund goal by August 2024",
              confidence: 92,
              icon: Shield,
              color: "success"
            },
            {
              title: "Investment Milestone",
              prediction: "Your portfolio will likely reach R150,000 by December 2024",
              confidence: 78,
              icon: TrendingUp,
              color: "primary"
            },
            {
              title: "Spending Optimization",
              prediction: "Implementing AI suggestions could save you R41,400 annually",
              confidence: 85,
              icon: Lightbulb,
              color: "warning"
            },
            {
              title: "Retirement Readiness",
              prediction: "At current pace, you'll be retirement-ready 3 years early",
              confidence: 73,
              icon: Calendar,
              color: "secondary"
            }
          ].map((insight, index) => {
            const Icon = insight.icon;
            return (
              <div key={index} className="flex items-start space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <Icon className={`w-6 h-6 text-${insight.color}-600 mt-1`} />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                    {insight.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {insight.prediction}
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full">
                      {insight.confidence}% confidence
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );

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
              <h1 className="text-2xl font-bold">Advanced AI Financial Coach</h1>
              <p className="text-purple-100">
                Your personal AI advisor with emotional intelligence and predictive insights
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 bg-white/20 rounded-full px-3 py-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">AI Active</span>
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
              <p className="text-xl font-bold text-success-900 dark:text-success-100">R3,450/mo</p>
            </div>
            <Sparkles className="w-6 h-6 text-success-600" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-700 dark:text-primary-300">Health Score</p>
              <p className="text-xl font-bold text-primary-900 dark:text-primary-100">{healthScore.overall}/100</p>
            </div>
            <Heart className="w-6 h-6 text-primary-600" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-warning-50 to-warning-100 dark:from-warning-900/20 dark:to-warning-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-warning-700 dark:text-warning-300">Active Insights</p>
              <p className="text-xl font-bold text-warning-900 dark:text-warning-100">{aiInsights.length}</p>
            </div>
            <Eye className="w-6 h-6 text-warning-600" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100 dark:from-secondary-900/20 dark:to-secondary-800/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Predictions</p>
              <p className="text-xl font-bold text-secondary-900 dark:text-secondary-100">4</p>
            </div>
            <BarChart3 className="w-6 h-6 text-secondary-600" />
          </div>
        </Card>
      </div>

      {/* Tab Navigation */}
      <Card padding="sm">
        <div className="flex space-x-1 overflow-x-auto">
          {[
            { id: 'chat', label: 'AI Chat', icon: MessageCircle },
            { id: 'insights', label: 'Smart Insights', icon: Lightbulb },
            { id: 'health', label: 'Health Score', icon: Heart },
            { id: 'predictions', label: 'Predictions', icon: BarChart3 }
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
      <Card>
        {activeTab === 'chat' && renderChatInterface()}
        {activeTab === 'insights' && renderInsights()}
        {activeTab === 'health' && renderHealthScore()}
        {activeTab === 'predictions' && renderPredictions()}
      </Card>
    </div>
  );
};