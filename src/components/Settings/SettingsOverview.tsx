import React, { useState } from 'react';
import { 
  Settings, 
  Moon, 
  Sun, 
  Bell, 
  Shield, 
  User, 
  CreditCard, 
  Globe, 
  Smartphone, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Download, 
  Trash2, 
  RefreshCw, 
  Save, 
  Check, 
  AlertTriangle,
  Monitor,
  Palette,
  Volume2,
  VolumeX,
  Calendar,
  DollarSign,
  Languages,
  MapPin,
  Clock,
  Database,
  Wifi,
  WifiOff,
  Fingerprint,
  Key,
  Camera,
  Mic,
  MicOff
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

interface SettingsOverviewProps {
  initialTab?: string;
}

interface SettingsState {
  theme: 'light' | 'dark' | 'system';
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
    budgetAlerts: boolean;
    goalReminders: boolean;
    investmentUpdates: boolean;
    weeklyReports: boolean;
    monthlyStatements: boolean;
    securityAlerts: boolean;
    marketingEmails: boolean;
  };
  privacy: {
    showBalances: boolean;
    shareAnalytics: boolean;
    personalizedAds: boolean;
    dataCollection: boolean;
    locationTracking: boolean;
  };
  security: {
    twoFactorAuth: boolean;
    biometricLogin: boolean;
    sessionTimeout: number;
    loginNotifications: boolean;
    deviceTrust: boolean;
    autoLogout: boolean;
  };
  preferences: {
    currency: string;
    language: string;
    timezone: string;
    dateFormat: string;
    numberFormat: string;
    soundEffects: boolean;
    animations: boolean;
    compactView: boolean;
  };
  accessibility: {
    highContrast: boolean;
    largeText: boolean;
    reducedMotion: boolean;
    screenReader: boolean;
    keyboardNavigation: boolean;
  };
  integrations: {
    bankSync: boolean;
    calendarSync: boolean;
    emailSync: boolean;
    cloudBackup: boolean;
    apiAccess: boolean;
  };
}

export const SettingsOverview: React.FC<SettingsOverviewProps> = ({ initialTab = 'appearance' }) => {
  const [activeTab, setActiveTab] = useState<'appearance' | 'notifications' | 'privacy' | 'security' | 'preferences' | 'accessibility' | 'integrations' | 'account'>(initialTab as any);
  const [hasChanges, setHasChanges] = useState(false);
  const [settings, setSettings] = useState<SettingsState>({
    theme: 'light',
    notifications: {
      email: true,
      push: true,
      sms: false,
      budgetAlerts: true,
      goalReminders: true,
      investmentUpdates: true,
      weeklyReports: true,
      monthlyStatements: true,
      securityAlerts: true,
      marketingEmails: false
    },
    privacy: {
      showBalances: true,
      shareAnalytics: false,
      personalizedAds: false,
      dataCollection: true,
      locationTracking: false
    },
    security: {
      twoFactorAuth: true,
      biometricLogin: false,
      sessionTimeout: 30,
      loginNotifications: true,
      deviceTrust: true,
      autoLogout: true
    },
    preferences: {
      currency: 'ZAR',
      language: 'English',
      timezone: 'Africa/Johannesburg',
      dateFormat: 'DD/MM/YYYY',
      numberFormat: 'en-ZA',
      soundEffects: true,
      animations: true,
      compactView: false
    },
    accessibility: {
      highContrast: false,
      largeText: false,
      reducedMotion: false,
      screenReader: false,
      keyboardNavigation: true
    },
    integrations: {
      bankSync: true,
      calendarSync: false,
      emailSync: false,
      cloudBackup: true,
      apiAccess: false
    }
  });

  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Eye },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'accessibility', label: 'Accessibility', icon: User },
    { id: 'integrations', label: 'Integrations', icon: Wifi },
    { id: 'account', label: 'Account', icon: CreditCard }
  ];

  const updateSetting = (category: keyof SettingsState, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
    setHasChanges(true);
  };

  const updateTheme = (theme: 'light' | 'dark' | 'system') => {
    setSettings(prev => ({ ...prev, theme }));
    setHasChanges(true);
    
    // Apply theme immediately
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      // System theme
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  };

  const saveSettings = () => {
    // TODO: Implement settings save functionality
    console.log('Saving settings:', settings);
    setHasChanges(false);
  };

  const resetSettings = () => {
    // TODO: Implement settings reset functionality
    console.log('Resetting settings to defaults');
    setHasChanges(false);
  };

  const ToggleSwitch: React.FC<{ 
    enabled: boolean; 
    onChange: (enabled: boolean) => void;
    disabled?: boolean;
  }> = ({ enabled, onChange, disabled = false }) => (
    <button
      onClick={() => !disabled && onChange(!enabled)}
      disabled={disabled}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
        enabled ? 'bg-primary-600' : 'bg-gray-300'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Theme Settings</h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
              Choose your preferred theme
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: 'light', label: 'Light', icon: Sun, description: 'Clean and bright interface' },
                { id: 'dark', label: 'Dark', icon: Moon, description: 'Easy on the eyes' },
                { id: 'system', label: 'System', icon: Monitor, description: 'Matches your device' }
              ].map((theme) => {
                const Icon = theme.icon;
                return (
                  <button
                    key={theme.id}
                    onClick={() => updateTheme(theme.id as any)}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      settings.theme === theme.id
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-2 ${
                      settings.theme === theme.id ? 'text-primary-600' : 'text-gray-600 dark:text-gray-400'
                    }`} />
                    <h4 className="font-medium text-gray-900 dark:text-white">{theme.label}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{theme.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Sound Effects</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Play sounds for interactions</p>
              </div>
              <ToggleSwitch
                enabled={settings.preferences.soundEffects}
                onChange={(value) => updateSetting('preferences', 'soundEffects', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Animations</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Enable smooth transitions</p>
              </div>
              <ToggleSwitch
                enabled={settings.preferences.animations}
                onChange={(value) => updateSetting('preferences', 'animations', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Compact View</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Show more content in less space</p>
              </div>
              <ToggleSwitch
                enabled={settings.preferences.compactView}
                onChange={(value) => updateSetting('preferences', 'compactView', value)}
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Notification Preferences</h3>
        <div className="space-y-6">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-4">Delivery Methods</h4>
            <div className="space-y-4">
              {[
                { key: 'email', label: 'Email Notifications', icon: Mail, description: 'Receive notifications via email' },
                { key: 'push', label: 'Push Notifications', icon: Bell, description: 'Browser and mobile notifications' },
                { key: 'sms', label: 'SMS Notifications', icon: Smartphone, description: 'Text message alerts' }
              ].map((method) => {
                const Icon = method.icon;
                return (
                  <div key={method.key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{method.label}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{method.description}</p>
                      </div>
                    </div>
                    <ToggleSwitch
                      enabled={settings.notifications[method.key as keyof typeof settings.notifications]}
                      onChange={(value) => updateSetting('notifications', method.key, value)}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-4">Notification Types</h4>
            <div className="space-y-4">
              {[
                { key: 'budgetAlerts', label: 'Budget Alerts', description: 'When you approach budget limits' },
                { key: 'goalReminders', label: 'Goal Reminders', description: 'Progress updates on financial goals' },
                { key: 'investmentUpdates', label: 'Investment Updates', description: 'Portfolio performance changes' },
                { key: 'weeklyReports', label: 'Weekly Reports', description: 'Summary of your financial activity' },
                { key: 'monthlyStatements', label: 'Monthly Statements', description: 'Comprehensive monthly overview' },
                { key: 'securityAlerts', label: 'Security Alerts', description: 'Login attempts and security events' },
                { key: 'marketingEmails', label: 'Marketing Emails', description: 'Product updates and tips' }
              ].map((type) => (
                <div key={type.key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{type.label}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{type.description}</p>
                  </div>
                  <ToggleSwitch
                    enabled={settings.notifications[type.key as keyof typeof settings.notifications]}
                    onChange={(value) => updateSetting('notifications', type.key, value)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Privacy Controls</h3>
        <div className="space-y-6">
          {[
            { 
              key: 'showBalances', 
              label: 'Show Account Balances', 
              description: 'Display actual amounts in your dashboard',
              icon: Eye
            },
            { 
              key: 'shareAnalytics', 
              label: 'Share Usage Analytics', 
              description: 'Help improve the app with anonymous usage data',
              icon: Database
            },
            { 
              key: 'personalizedAds', 
              label: 'Personalized Advertisements', 
              description: 'Show ads based on your financial profile',
              icon: User
            },
            { 
              key: 'dataCollection', 
              label: 'Enhanced Data Collection', 
              description: 'Collect additional data for better insights',
              icon: Database
            },
            { 
              key: 'locationTracking', 
              label: 'Location Tracking', 
              description: 'Use location for expense categorization',
              icon: MapPin
            }
          ].map((setting) => {
            const Icon = setting.icon;
            return (
              <div key={setting.key} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{setting.label}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{setting.description}</p>
                  </div>
                </div>
                <ToggleSwitch
                  enabled={settings.privacy[setting.key as keyof typeof settings.privacy]}
                  onChange={(value) => updateSetting('privacy', setting.key, value)}
                />
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Data Management</h3>
        <div className="space-y-4">
          <Button variant="outline" className="w-full justify-start" icon={<Download className="w-4 h-4" />}>
            Export My Data
          </Button>
          <Button variant="outline" className="w-full justify-start" icon={<RefreshCw className="w-4 h-4" />}>
            Clear Cache & Cookies
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start text-error-600 hover:text-error-700 hover:bg-error-50 dark:hover:bg-error-900/20" 
            icon={<Trash2 className="w-4 h-4" />}
          >
            Delete All Data
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Authentication</h3>
        <div className="space-y-6">
          {[
            { 
              key: 'twoFactorAuth', 
              label: 'Two-Factor Authentication', 
              description: 'Add an extra layer of security to your account',
              icon: Shield,
              recommended: true
            },
            { 
              key: 'biometricLogin', 
              label: 'Biometric Login', 
              description: 'Use fingerprint or face recognition',
              icon: Fingerprint
            },
            { 
              key: 'loginNotifications', 
              label: 'Login Notifications', 
              description: 'Get notified of new login attempts',
              icon: Bell
            },
            { 
              key: 'deviceTrust', 
              label: 'Device Trust', 
              description: 'Remember trusted devices',
              icon: Smartphone
            },
            { 
              key: 'autoLogout', 
              label: 'Auto Logout', 
              description: 'Automatically log out after inactivity',
              icon: Clock
            }
          ].map((setting) => {
            const Icon = setting.icon;
            return (
              <div key={setting.key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium text-gray-900 dark:text-white">{setting.label}</p>
                      {setting.recommended && (
                        <span className="px-2 py-1 text-xs bg-success-100 text-success-700 rounded-full">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{setting.description}</p>
                  </div>
                </div>
                <ToggleSwitch
                  enabled={settings.security[setting.key as keyof typeof settings.security]}
                  onChange={(value) => updateSetting('security', setting.key, value)}
                />
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Session Management</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Session Timeout (minutes)
            </label>
            <Select
              value={settings.security.sessionTimeout.toString()}
              onChange={(value) => updateSetting('security', 'sessionTimeout', parseInt(value))}
              options={[
                { value: '15', label: '15 minutes' },
                { value: '30', label: '30 minutes' },
                { value: '60', label: '1 hour' },
                { value: '120', label: '2 hours' },
                { value: '480', label: '8 hours' }
              ]}
            />
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Security Actions</h3>
        <div className="space-y-4">
          <Button variant="outline" className="w-full justify-start" icon={<Key className="w-4 h-4" />}>
            Change Password
          </Button>
          <Button variant="outline" className="w-full justify-start" icon={<RefreshCw className="w-4 h-4" />}>
            Revoke All Sessions
          </Button>
          <Button variant="outline" className="w-full justify-start" icon={<Download className="w-4 h-4" />}>
            Download Security Report
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderPreferencesSettings = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Regional Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Currency"
            value={settings.preferences.currency}
            onChange={(value) => updateSetting('preferences', 'currency', value)}
            options={[
              { value: 'ZAR', label: 'South African Rand (ZAR)' },
              { value: 'USD', label: 'US Dollar (USD)' },
              { value: 'EUR', label: 'Euro (EUR)' },
              { value: 'GBP', label: 'British Pound (GBP)' }
            ]}
          />

          <Select
            label="Language"
            value={settings.preferences.language}
            onChange={(value) => updateSetting('preferences', 'language', value)}
            options={[
              { value: 'English', label: 'English' },
              { value: 'Afrikaans', label: 'Afrikaans' },
              { value: 'Zulu', label: 'isiZulu' },
              { value: 'Xhosa', label: 'isiXhosa' }
            ]}
          />

          <Select
            label="Timezone"
            value={settings.preferences.timezone}
            onChange={(value) => updateSetting('preferences', 'timezone', value)}
            options={[
              { value: 'Africa/Johannesburg', label: 'South Africa (SAST)' },
              { value: 'UTC', label: 'UTC' },
              { value: 'Europe/London', label: 'London (GMT)' },
              { value: 'America/New_York', label: 'New York (EST)' }
            ]}
          />

          <Select
            label="Date Format"
            value={settings.preferences.dateFormat}
            onChange={(value) => updateSetting('preferences', 'dateFormat', value)}
            options={[
              { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
              { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
              { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
              { value: 'DD MMM YYYY', label: 'DD MMM YYYY' }
            ]}
          />
        </div>
      </Card>
    </div>
  );

  const renderAccessibilitySettings = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Accessibility Options</h3>
        <div className="space-y-6">
          {[
            { 
              key: 'highContrast', 
              label: 'High Contrast Mode', 
              description: 'Increase contrast for better visibility',
              icon: Eye
            },
            { 
              key: 'largeText', 
              label: 'Large Text', 
              description: 'Increase font size throughout the app',
              icon: User
            },
            { 
              key: 'reducedMotion', 
              label: 'Reduced Motion', 
              description: 'Minimize animations and transitions',
              icon: Settings
            },
            { 
              key: 'screenReader', 
              label: 'Screen Reader Support', 
              description: 'Optimize for screen reading software',
              icon: Volume2
            },
            { 
              key: 'keyboardNavigation', 
              label: 'Enhanced Keyboard Navigation', 
              description: 'Improve keyboard-only navigation',
              icon: Settings
            }
          ].map((setting) => {
            const Icon = setting.icon;
            return (
              <div key={setting.key} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{setting.label}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{setting.description}</p>
                  </div>
                </div>
                <ToggleSwitch
                  enabled={settings.accessibility[setting.key as keyof typeof settings.accessibility]}
                  onChange={(value) => updateSetting('accessibility', setting.key, value)}
                />
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );

  const renderIntegrationsSettings = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Connected Services</h3>
        <div className="space-y-6">
          {[
            { 
              key: 'bankSync', 
              label: 'Bank Account Sync', 
              description: 'Automatically sync transactions from your bank',
              icon: CreditCard,
              status: 'connected'
            },
            { 
              key: 'calendarSync', 
              label: 'Calendar Integration', 
              description: 'Sync payment due dates with your calendar',
              icon: Calendar,
              status: 'disconnected'
            },
            { 
              key: 'emailSync', 
              label: 'Email Receipt Scanning', 
              description: 'Automatically scan receipts from email',
              icon: Mail,
              status: 'disconnected'
            },
            { 
              key: 'cloudBackup', 
              label: 'Cloud Backup', 
              description: 'Backup your data to the cloud',
              icon: Database,
              status: 'connected'
            },
            { 
              key: 'apiAccess', 
              label: 'API Access', 
              description: 'Allow third-party apps to access your data',
              icon: Wifi,
              status: 'disconnected'
            }
          ].map((integration) => {
            const Icon = integration.icon;
            return (
              <div key={integration.key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium text-gray-900 dark:text-white">{integration.label}</p>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        integration.status === 'connected' 
                          ? 'bg-success-100 text-success-700' 
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {integration.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{integration.description}</p>
                  </div>
                </div>
                <ToggleSwitch
                  enabled={settings.integrations[integration.key as keyof typeof settings.integrations]}
                  onChange={(value) => updateSetting('integrations', integration.key, value)}
                />
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );

  const renderAccountSettings = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Account Information</h3>
        <div className="space-y-4">
          <Input
            label="Full Name"
            value="John Doe"
            onChange={() => {}}
            disabled
          />
          <Input
            label="Email Address"
            value="john.doe@example.com"
            onChange={() => {}}
            disabled
          />
          <Input
            label="Phone Number"
            value="+27 82 123 4567"
            onChange={() => {}}
            disabled
          />
        </div>
        <div className="mt-6">
          <Button variant="outline" icon={<User className="w-4 h-4" />}>
            Edit Profile
          </Button>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Subscription</h3>
        <div className="flex items-center justify-between p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg mb-4">
          <div>
            <p className="font-medium text-primary-900 dark:text-primary-100">Premium Plan</p>
            <p className="text-sm text-primary-700 dark:text-primary-300">Next billing: February 15, 2024</p>
          </div>
          <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
            Active
          </span>
        </div>
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            Manage Subscription
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Billing History
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Cancel Subscription
          </Button>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Danger Zone</h3>
        <div className="space-y-4">
          <div className="p-4 border border-error-200 dark:border-error-800 rounded-lg bg-error-50 dark:bg-error-900/20">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-error-600 mt-0.5" />
              <div>
                <p className="font-medium text-error-900 dark:text-error-100">Delete Account</p>
                <p className="text-sm text-error-700 dark:text-error-300 mt-1">
                  Permanently delete your account and all associated data. This action cannot be undone.
                </p>
                <Button 
                  variant="outline" 
                  className="mt-3 text-error-600 border-error-600 hover:bg-error-600 hover:text-white"
                  icon={<Trash2 className="w-4 h-4" />}
                >
                  Delete Account
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'appearance':
        return renderAppearanceSettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'privacy':
        return renderPrivacySettings();
      case 'security':
        return renderSecuritySettings();
      case 'preferences':
        return renderPreferencesSettings();
      case 'accessibility':
        return renderAccessibilitySettings();
      case 'integrations':
        return renderIntegrationsSettings();
      case 'account':
        return renderAccountSettings();
      default:
        return renderAppearanceSettings();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-full">
              <Settings className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Settings</h1>
              <p className="text-primary-100">
                Customize your FinanceAI experience
              </p>
            </div>
          </div>
          {hasChanges && (
            <div className="flex space-x-2">
              <Button
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-primary-600"
                onClick={resetSettings}
              >
                Reset
              </Button>
              <Button
                variant="secondary"
                icon={<Save className="w-4 h-4" />}
                onClick={saveSettings}
              >
                Save Changes
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Tab Navigation */}
      <Card padding="sm">
        <div className="flex space-x-1 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800'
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
      {renderContent()}

      {/* Save Banner */}
      {hasChanges && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
          <Card className="bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-warning-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  You have unsaved changes
                </span>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={resetSettings}>
                  Discard
                </Button>
                <Button variant="primary" size="sm" icon={<Save className="w-4 h-4" />} onClick={saveSettings}>
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};