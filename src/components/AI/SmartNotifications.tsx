import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Target, 
  DollarSign, 
  Calendar, 
  Shield, 
  Zap,
  X,
  Check,
  Clock,
  Star,
  Lightbulb,
  Heart,
  Eye,
  Settings,
  Filter,
  MoreVertical
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { formatCurrency } from '../../utils/helpers';

interface SmartNotification {
  id: string;
  type: 'insight' | 'alert' | 'achievement' | 'reminder' | 'opportunity';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionable: boolean;
  category: string;
  data?: any;
  aiConfidence?: number;
  estimatedImpact?: string;
  quickActions?: Array<{
    label: string;
    action: string;
    type: 'primary' | 'secondary';
  }>;
}

export const SmartNotifications: React.FC = () => {
  const [notifications, setNotifications] = useState<SmartNotification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread' | 'actionable'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Mock smart notifications
  useEffect(() => {
    const mockNotifications: SmartNotification[] = [
      {
        id: '1',
        type: 'opportunity',
        priority: 'high',
        title: 'Investment Opportunity Detected',
        message: 'Market analysis shows JSE technology stocks are undervalued. Consider investing R5,000 in Satrix Top 40 ETF for potential 12% returns.',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 minutes ago
        isRead: false,
        actionable: true,
        category: 'Investment',
        aiConfidence: 87,
        estimatedImpact: 'R600 potential annual returns',
        quickActions: [
          { label: 'View Analysis', action: 'view_analysis', type: 'primary' },
          { label: 'Invest Now', action: 'invest', type: 'secondary' }
        ]
      },
      {
        id: '2',
        type: 'alert',
        priority: 'urgent',
        title: 'Budget Alert: Entertainment Overspend',
        message: 'You\'ve spent R1,850 on entertainment this month (123% of budget). Consider reducing dining out to stay on track.',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), // 15 minutes ago
        isRead: false,
        actionable: true,
        category: 'Budgeting',
        aiConfidence: 95,
        estimatedImpact: 'R350 monthly savings potential',
        quickActions: [
          { label: 'Adjust Budget', action: 'adjust_budget', type: 'primary' },
          { label: 'View Expenses', action: 'view_expenses', type: 'secondary' }
        ]
      },
      {
        id: '3',
        type: 'achievement',
        priority: 'medium',
        title: 'Savings Milestone Reached! 🎉',
        message: 'Congratulations! You\'ve saved R68,500 towards your emergency fund. You\'re 68.5% of the way to your R100,000 goal.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        isRead: true,
        actionable: false,
        category: 'Goals',
        quickActions: [
          { label: 'Celebrate', action: 'celebrate', type: 'primary' },
          { label: 'Share Achievement', action: 'share', type: 'secondary' }
        ]
      },
      {
        id: '4',
        type: 'insight',
        priority: 'medium',
        title: 'Smart Spending Pattern Detected',
        message: 'Your grocery spending is 15% below average for your income bracket. Great job! Consider redirecting R400 to investments.',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
        isRead: false,
        actionable: true,
        category: 'Optimization',
        aiConfidence: 92,
        estimatedImpact: 'R4,800 additional annual savings',
        quickActions: [
          { label: 'Auto-Invest', action: 'auto_invest', type: 'primary' },
          { label: 'Learn More', action: 'learn_more', type: 'secondary' }
        ]
      },
      {
        id: '5',
        type: 'reminder',
        priority: 'medium',
        title: 'Credit Card Payment Due',
        message: 'Your Absa Visa payment of R850 is due in 3 days. Set up auto-pay to avoid late fees and maintain your excellent credit score.',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
        isRead: false,
        actionable: true,
        category: 'Bills',
        quickActions: [
          { label: 'Pay Now', action: 'pay_bill', type: 'primary' },
          { label: 'Set Auto-Pay', action: 'auto_pay', type: 'secondary' }
        ]
      },
      {
        id: '6',
        type: 'opportunity',
        priority: 'low',
        title: 'Tax-Free Savings Opportunity',
        message: 'You have R12,600 remaining in your annual TFSA allowance. Consider maximizing this tax-free investment opportunity.',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
        isRead: true,
        actionable: true,
        category: 'Tax Planning',
        aiConfidence: 88,
        estimatedImpact: 'R189,000 tax-free growth over 15 years',
        quickActions: [
          { label: 'Contribute', action: 'contribute_tfsa', type: 'primary' },
          { label: 'Learn About TFSA', action: 'learn_tfsa', type: 'secondary' }
        ]
      }
    ];

    setNotifications(mockNotifications);
  }, []);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'insight':
        return <Brain className="w-5 h-5" />;
      case 'alert':
        return <AlertTriangle className="w-5 h-5" />;
      case 'achievement':
        return <Star className="w-5 h-5" />;
      case 'reminder':
        return <Clock className="w-5 h-5" />;
      case 'opportunity':
        return <Zap className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getNotificationColor = (type: string, priority: string) => {
    if (priority === 'urgent') {
      return 'border-error-200 bg-error-50 dark:border-error-800 dark:bg-error-900/20';
    }
    
    switch (type) {
      case 'insight':
        return 'border-primary-200 bg-primary-50 dark:border-primary-800 dark:bg-primary-900/20';
      case 'alert':
        return 'border-warning-200 bg-warning-50 dark:border-warning-800 dark:bg-warning-900/20';
      case 'achievement':
        return 'border-success-200 bg-success-50 dark:border-success-800 dark:bg-success-900/20';
      case 'reminder':
        return 'border-secondary-200 bg-secondary-50 dark:border-secondary-800 dark:bg-secondary-900/20';
      case 'opportunity':
        return 'border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-900/20';
      default:
        return 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800';
    }
  };

  const getIconColor = (type: string, priority: string) => {
    if (priority === 'urgent') {
      return 'text-error-600';
    }
    
    switch (type) {
      case 'insight':
        return 'text-primary-600';
      case 'alert':
        return 'text-warning-600';
      case 'achievement':
        return 'text-success-600';
      case 'reminder':
        return 'text-secondary-600';
      case 'opportunity':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      low: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
      medium: 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300',
      high: 'bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-300',
      urgent: 'bg-error-100 text-error-700 dark:bg-error-900/20 dark:text-error-300'
    };
    
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - time.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const handleQuickAction = (notificationId: string, action: string) => {
    console.log(`Executing action: ${action} for notification: ${notificationId}`);
    markAsRead(notificationId);
    // TODO: Implement actual action logic
  };

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'unread' && notif.isRead) return false;
    if (filter === 'actionable' && !notif.actionable) return false;
    if (categoryFilter !== 'all' && notif.category !== categoryFilter) return false;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const actionableCount = notifications.filter(n => n.actionable && !n.isRead).length;

  const categories = Array.from(new Set(notifications.map(n => n.category)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-full">
              <Bell className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Smart Notifications</h1>
              <p className="text-primary-100">
                AI-powered insights and alerts tailored to your financial journey
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{unreadCount}</div>
              <div className="text-sm text-primary-100">Unread</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{actionableCount}</div>
              <div className="text-sm text-primary-100">Actionable</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Filters and Actions */}
      <Card>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filter:</span>
            </div>
            <div className="flex space-x-2">
              {[
                { id: 'all', label: 'All', count: notifications.length },
                { id: 'unread', label: 'Unread', count: unreadCount },
                { id: 'actionable', label: 'Actionable', count: actionableCount }
              ].map((filterOption) => (
                <button
                  key={filterOption.id}
                  onClick={() => setFilter(filterOption.id as any)}
                  className={`px-3 py-1 text-sm rounded-full transition-colors ${
                    filter === filterOption.id
                      ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600'
                  }`}
                >
                  {filterOption.label} ({filterOption.count})
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            {unreadCount > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={markAllAsRead}
                icon={<Check className="w-4 h-4" />}
              >
                Mark All Read
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                No notifications found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {filter === 'unread' ? 'All caught up! No unread notifications.' :
                 filter === 'actionable' ? 'No actionable items at the moment.' :
                 'Your AI coach will notify you of important insights and opportunities.'}
              </p>
            </div>
          </Card>
        ) : (
          filteredNotifications.map((notification) => (
            <Card 
              key={notification.id} 
              className={`border-2 transition-all duration-200 ${
                getNotificationColor(notification.type, notification.priority)
              } ${!notification.isRead ? 'shadow-md' : ''}`}
            >
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 p-2 rounded-full ${getIconColor(notification.type, notification.priority)}`}>
                  {getNotificationIcon(notification.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <h3 className={`font-semibold ${!notification.isRead ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                        {notification.title}
                      </h3>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${getPriorityBadge(notification.priority)}`}>
                        {notification.priority}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatTimeAgo(notification.timestamp)}
                      </span>
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-400"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-3">
                    {notification.message}
                  </p>
                  
                  {/* AI Confidence and Impact */}
                  {(notification.aiConfidence || notification.estimatedImpact) && (
                    <div className="flex items-center space-x-4 mb-3 text-xs">
                      {notification.aiConfidence && (
                        <div className="flex items-center space-x-1">
                          <Brain className="w-3 h-3 text-primary-600" />
                          <span className="text-gray-600 dark:text-gray-400">
                            {notification.aiConfidence}% confidence
                          </span>
                        </div>
                      )}
                      {notification.estimatedImpact && (
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="w-3 h-3 text-success-600" />
                          <span className="text-success-600 font-medium">
                            {notification.estimatedImpact}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Quick Actions */}
                  {notification.quickActions && notification.quickActions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {notification.quickActions.map((action, index) => (
                        <Button
                          key={index}
                          variant={action.type === 'primary' ? 'primary' : 'outline'}
                          size="sm"
                          onClick={() => handleQuickAction(notification.id, action.action)}
                        >
                          {action.label}
                        </Button>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                      {notification.category}
                    </span>
                    {!notification.isRead && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Mark as read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Notification Settings */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              Notification Preferences
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Customize how and when you receive AI insights and alerts
            </p>
          </div>
          <Button
            variant="outline"
            icon={<Settings className="w-4 h-4" />}
          >
            Manage Settings
          </Button>
        </div>
      </Card>
    </div>
  );
};