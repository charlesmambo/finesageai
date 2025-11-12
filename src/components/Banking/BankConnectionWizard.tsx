import React, { useState } from 'react';
import { 
  CreditCard, 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  Eye, 
  EyeOff, 
  Lock, 
  Smartphone, 
  Key,
  ArrowRight,
  ArrowLeft,
  Wifi,
  Building,
  User,
  Phone,
  Mail,
  Calendar,
  Hash,
  Globe,
  Fingerprint,
  Clock,
  Star,
  Zap
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';

interface BankConnectionWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (bankData: any) => void;
}

interface BankAccount {
  bankName: string;
  accountType: string;
  accountNumber: string;
  branchCode: string;
  accountHolder: string;
  idNumber: string;
  phoneNumber: string;
  email: string;
  monthlyIncome?: number;
}

interface AuthenticationData {
  method: 'online-banking' | 'mobile-app' | 'manual-verification';
  credentials?: {
    username: string;
    password: string;
    pin?: string;
  };
  otp?: string;
  verificationCode?: string;
}

const southAfricanBanks = [
  { 
    value: 'standard-bank', 
    label: 'Standard Bank', 
    logo: '🏦',
    openBankingSupported: true,
    connectionMethods: ['online-banking', 'mobile-app', 'manual-verification']
  },
  { 
    value: 'fnb', 
    label: 'First National Bank (FNB)', 
    logo: '🏛️',
    openBankingSupported: true,
    connectionMethods: ['online-banking', 'mobile-app', 'manual-verification']
  },
  { 
    value: 'absa', 
    label: 'Absa Bank', 
    logo: '🏪',
    openBankingSupported: true,
    connectionMethods: ['online-banking', 'mobile-app', 'manual-verification']
  },
  { 
    value: 'nedbank', 
    label: 'Nedbank', 
    logo: '🏢',
    openBankingSupported: true,
    connectionMethods: ['online-banking', 'mobile-app', 'manual-verification']
  },
  { 
    value: 'capitec', 
    label: 'Capitec Bank', 
    logo: '💳',
    openBankingSupported: true,
    connectionMethods: ['mobile-app', 'manual-verification']
  },
  { 
    value: 'investec', 
    label: 'Investec', 
    logo: '💎',
    openBankingSupported: true,
    connectionMethods: ['online-banking', 'manual-verification']
  },
  { 
    value: 'discovery-bank', 
    label: 'Discovery Bank', 
    logo: '🔍',
    openBankingSupported: true,
    connectionMethods: ['mobile-app', 'manual-verification']
  },
  { 
    value: 'african-bank', 
    label: 'African Bank', 
    logo: '🌍',
    openBankingSupported: false,
    connectionMethods: ['manual-verification']
  },
  { 
    value: 'other', 
    label: 'Other Bank', 
    logo: '🏦',
    openBankingSupported: false,
    connectionMethods: ['manual-verification']
  }
];

const accountTypes = [
  { value: 'checking', label: 'Cheque Account' },
  { value: 'savings', label: 'Savings Account' },
  { value: 'credit', label: 'Credit Card' },
  { value: 'investment', label: 'Investment Account' },
  { value: 'business', label: 'Business Account' }
];

export const BankConnectionWizard: React.FC<BankConnectionWizardProps> = ({
  isOpen,
  onClose,
  onComplete
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedBank, setSelectedBank] = useState<any>(null);
  const [connectionMethod, setConnectionMethod] = useState<string>('');
  const [bankAccount, setBankAccount] = useState<BankAccount>({
    bankName: '',
    accountType: '',
    accountNumber: '',
    branchCode: '',
    accountHolder: '',
    idNumber: '',
    phoneNumber: '',
    email: '',
    monthlyIncome: undefined
  });
  const [authData, setAuthData] = useState<AuthenticationData>({
    method: 'online-banking'
  });
  const [isConnecting, setIsConnecting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'success' | 'error'>('idle');

  const steps = [
    { id: 1, title: 'Select Bank', description: 'Choose your bank' },
    { id: 2, title: 'Connection Method', description: 'How to connect' },
    { id: 3, title: 'Account Details', description: 'Verify information' },
    { id: 4, title: 'Authentication', description: 'Secure connection' },
    { id: 5, title: 'Verification', description: 'Confirm connection' }
  ];

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!selectedBank) {
          newErrors.bank = 'Please select your bank';
        }
        break;
      case 2:
        if (!connectionMethod) {
          newErrors.method = 'Please select a connection method';
        }
        break;
      case 3:
        if (!bankAccount.accountNumber) {
          newErrors.accountNumber = 'Account number is required';
        }
        if (!bankAccount.accountHolder) {
          newErrors.accountHolder = 'Account holder name is required';
        }
        if (!bankAccount.idNumber) {
          newErrors.idNumber = 'ID number is required';
        }
        if (!bankAccount.phoneNumber) {
          newErrors.phoneNumber = 'Phone number is required';
        }
        if (!bankAccount.email) {
          newErrors.email = 'Email address is required';
        }
        break;
      case 4:
        if (connectionMethod === 'online-banking') {
          if (!authData.credentials?.username) {
            newErrors.username = 'Username is required';
          }
          if (!authData.credentials?.password) {
            newErrors.password = 'Password is required';
          }
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 5));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleBankSelect = (bank: any) => {
    setSelectedBank(bank);
    setBankAccount(prev => ({ ...prev, bankName: bank.label }));
    setConnectionMethod('');
  };

  const simulateConnection = async () => {
    setIsConnecting(true);
    setConnectionStatus('connecting');

    // Simulate connection process
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate OTP verification for online banking
    if (connectionMethod === 'online-banking') {
      setConnectionStatus('idle');
      setIsConnecting(false);
      // In real implementation, this would trigger OTP
      return;
    }

    // Simulate successful connection
    setConnectionStatus('success');
    setIsConnecting(false);

    // Complete the process
    setTimeout(() => {
      const completeAccountData = {
        ...bankAccount,
        bank: selectedBank,
        connectionMethod,
        connectedAt: new Date().toISOString(),
        status: 'active'
      };
      onComplete(completeAccountData);
      onClose();
    }, 1500);
  };

  const renderStepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
              currentStep >= step.id 
                ? 'bg-primary-600 border-primary-600 text-white' 
                : 'border-gray-300 text-gray-400'
            }`}>
              {currentStep > step.id ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <span className="text-sm font-medium">{step.id}</span>
              )}
            </div>
            {index < steps.length - 1 && (
              <div className={`w-16 h-0.5 mx-2 ${
                currentStep > step.id ? 'bg-primary-600' : 'bg-gray-300'
              }`} />
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 text-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {steps[currentStep - 1].title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          {steps[currentStep - 1].description}
        </p>
      </div>
    </div>
  );

  const renderBankSelection = () => (
    <div className="space-y-6">
      <div className="text-center">
        <Building className="w-16 h-16 text-primary-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Select Your Bank
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Choose your bank to connect your account securely
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {southAfricanBanks.map((bank) => (
          <button
            key={bank.value}
            onClick={() => handleBankSelect(bank)}
            className={`p-4 border-2 rounded-lg text-left transition-all hover:shadow-md ${
              selectedBank?.value === bank.value
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{bank.logo}</span>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white">{bank.label}</h4>
                <div className="flex items-center space-x-2 mt-1">
                  {bank.openBankingSupported ? (
                    <span className="text-xs bg-success-100 text-success-700 px-2 py-1 rounded-full flex items-center">
                      <Wifi className="w-3 h-3 mr-1" />
                      Open Banking
                    </span>
                  ) : (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      Manual Setup
                    </span>
                  )}
                </div>
              </div>
              {selectedBank?.value === bank.value && (
                <CheckCircle className="w-5 h-5 text-primary-600" />
              )}
            </div>
          </button>
        ))}
      </div>

      {errors.bank && (
        <p className="text-sm text-error-600 flex items-center">
          <AlertTriangle className="w-4 h-4 mr-1" />
          {errors.bank}
        </p>
      )}
    </div>
  );

  const renderConnectionMethod = () => (
    <div className="space-y-6">
      <div className="text-center">
        <Shield className="w-16 h-16 text-primary-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Choose Connection Method
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Select how you'd like to connect your {selectedBank?.label} account
        </p>
      </div>

      <div className="space-y-4">
        {selectedBank?.connectionMethods.includes('online-banking') && (
          <button
            onClick={() => setConnectionMethod('online-banking')}
            className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
              connectionMethod === 'online-banking'
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start space-x-3">
              <Globe className="w-6 h-6 text-primary-600 mt-1" />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white">Online Banking</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Connect instantly using your online banking credentials
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-xs bg-success-100 text-success-700 px-2 py-1 rounded-full">
                    Instant
                  </span>
                  <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                    Most Secure
                  </span>
                </div>
              </div>
              {connectionMethod === 'online-banking' && (
                <CheckCircle className="w-5 h-5 text-primary-600" />
              )}
            </div>
          </button>
        )}

        {selectedBank?.connectionMethods.includes('mobile-app') && (
          <button
            onClick={() => setConnectionMethod('mobile-app')}
            className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
              connectionMethod === 'mobile-app'
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start space-x-3">
              <Smartphone className="w-6 h-6 text-primary-600 mt-1" />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white">Mobile App Authentication</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Use your bank's mobile app to authorize the connection
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-xs bg-success-100 text-success-700 px-2 py-1 rounded-full">
                    Fast
                  </span>
                  <span className="text-xs bg-secondary-100 text-secondary-700 px-2 py-1 rounded-full">
                    Convenient
                  </span>
                </div>
              </div>
              {connectionMethod === 'mobile-app' && (
                <CheckCircle className="w-5 h-5 text-primary-600" />
              )}
            </div>
          </button>
        )}

        <button
          onClick={() => setConnectionMethod('manual-verification')}
          className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
            connectionMethod === 'manual-verification'
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
          }`}
        >
          <div className="flex items-start space-x-3">
            <User className="w-6 h-6 text-primary-600 mt-1" />
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 dark:text-white">Manual Verification</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Provide account details for manual verification (1-2 business days)
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-xs bg-warning-100 text-warning-700 px-2 py-1 rounded-full">
                  1-2 Days
                </span>
                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                  All Banks
                </span>
              </div>
            </div>
            {connectionMethod === 'manual-verification' && (
              <CheckCircle className="w-5 h-5 text-primary-600" />
            )}
          </div>
        </button>
      </div>

      {errors.method && (
        <p className="text-sm text-error-600 flex items-center">
          <AlertTriangle className="w-4 h-4 mr-1" />
          {errors.method}
        </p>
      )}
    </div>
  );

  const renderAccountDetails = () => (
    <div className="space-y-6">
      <div className="text-center">
        <CreditCard className="w-16 h-16 text-primary-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Account Information
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Please provide your account details for verification
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select
          label="Account Type"
          value={bankAccount.accountType}
          onChange={(value) => setBankAccount({ ...bankAccount, accountType: value })}
          options={accountTypes}
          placeholder="Select account type"
          required
        />

        <Input
          label="Account Number"
          placeholder="Enter your account number"
          value={bankAccount.accountNumber}
          onChange={(value) => setBankAccount({ ...bankAccount, accountNumber: value })}
          required
          error={errors.accountNumber}
          icon={<Hash className="w-4 h-4" />}
        />

        <Input
          label="Branch Code"
          placeholder="6-digit branch code"
          value={bankAccount.branchCode}
          onChange={(value) => setBankAccount({ ...bankAccount, branchCode: value })}
          icon={<Building className="w-4 h-4" />}
        />

        <Input
          label="Account Holder Name"
          placeholder="Full name as on account"
          value={bankAccount.accountHolder}
          onChange={(value) => setBankAccount({ ...bankAccount, accountHolder: value })}
          required
          error={errors.accountHolder}
          icon={<User className="w-4 h-4" />}
        />

        <Input
          label="ID Number"
          placeholder="South African ID number"
          value={bankAccount.idNumber}
          onChange={(value) => setBankAccount({ ...bankAccount, idNumber: value })}
          required
          error={errors.idNumber}
          icon={<CreditCard className="w-4 h-4" />}
        />

        <Input
          label="Phone Number"
          placeholder="+27 82 123 4567"
          value={bankAccount.phoneNumber}
          onChange={(value) => setBankAccount({ ...bankAccount, phoneNumber: value })}
          required
          error={errors.phoneNumber}
          icon={<Phone className="w-4 h-4" />}
        />

        <div className="md:col-span-2">
          <Input
            label="Email Address"
            type="email"
            placeholder="your.email@example.com"
            value={bankAccount.email}
            onChange={(value) => setBankAccount({ ...bankAccount, email: value })}
            required
            error={errors.email}
            icon={<Mail className="w-4 h-4" />}
          />
        </div>

        <Input
          label="Monthly Income (Optional)"
          type="number"
          placeholder="0"
          value={bankAccount.monthlyIncome?.toString() || ''}
          onChange={(value) => setBankAccount({ ...bankAccount, monthlyIncome: value ? parseFloat(value) : undefined })}
          icon={<DollarSign className="w-4 h-4" />}
        />
      </div>

      <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Shield className="w-5 h-5 text-primary-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-primary-900 dark:text-primary-100">Security Notice</h4>
            <p className="text-sm text-primary-700 dark:text-primary-300 mt-1">
              Your information is encrypted and protected by bank-grade security. We never store your banking passwords.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAuthentication = () => {
    if (connectionMethod === 'manual-verification') {
      return (
        <div className="space-y-6">
          <div className="text-center">
            <Clock className="w-16 h-16 text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Manual Verification
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              We'll verify your account details within 1-2 business days
            </p>
          </div>

          <Card className="bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-800">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-warning-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-warning-900 dark:text-warning-100">Verification Process</h4>
                <ul className="text-sm text-warning-700 dark:text-warning-300 mt-2 space-y-1">
                  <li>• We'll send a small test deposit to your account</li>
                  <li>• You'll need to verify the amount in 1-2 business days</li>
                  <li>• Once verified, your account will be connected</li>
                  <li>• You'll receive email updates on the verification status</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="text-center">
          <Lock className="w-16 h-16 text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Secure Authentication
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {connectionMethod === 'online-banking' 
              ? 'Enter your online banking credentials to connect securely'
              : 'Use your mobile app to authorize the connection'
            }
          </p>
        </div>

        {connectionMethod === 'online-banking' && (
          <div className="space-y-4">
            <Input
              label="Online Banking Username"
              placeholder="Enter your username"
              value={authData.credentials?.username || ''}
              onChange={(value) => setAuthData({
                ...authData,
                credentials: { ...authData.credentials, username: value, password: authData.credentials?.password || '' }
              })}
              required
              error={errors.username}
              icon={<User className="w-4 h-4" />}
            />

            <div className="relative">
              <Input
                label="Online Banking Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={authData.credentials?.password || ''}
                onChange={(value) => setAuthData({
                  ...authData,
                  credentials: { ...authData.credentials, username: authData.credentials?.username || '', password: value }
                })}
                required
                error={errors.password}
                icon={<Lock className="w-4 h-4" />}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-8 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-400"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-800 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Shield className="w-5 h-5 text-error-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-error-900 dark:text-error-100">Security Guarantee</h4>
                  <p className="text-sm text-error-700 dark:text-error-300 mt-1">
                    Your credentials are encrypted and never stored. We use them only once to establish a secure connection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {connectionMethod === 'mobile-app' && (
          <div className="text-center space-y-4">
            <div className="w-32 h-32 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto">
              <Smartphone className="w-16 h-16 text-primary-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Open Your Banking App</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                1. Open your {selectedBank?.label} mobile app<br />
                2. Look for "Connect to Third Party" or "Open Banking"<br />
                3. Authorize FinanceAI to access your account<br />
                4. Return here to complete the connection
              </p>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderVerification = () => {
    if (connectionStatus === 'connecting') {
      return (
        <div className="text-center space-y-6">
          <div className="w-32 h-32 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto">
            <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Connecting Your Account
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Establishing secure connection with {selectedBank?.label}...
            </p>
          </div>
          <ProgressBar progress={75} color="primary" />
        </div>
      );
    }

    if (connectionStatus === 'success') {
      return (
        <div className="text-center space-y-6">
          <div className="w-32 h-32 bg-success-100 dark:bg-success-900/20 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-16 h-16 text-success-600" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Account Connected Successfully!
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Your {selectedBank?.label} account has been securely connected to FinanceAI.
            </p>
          </div>
          <div className="bg-success-50 dark:bg-success-900/20 border border-success-200 dark:border-success-800 rounded-lg p-4">
            <h4 className="font-medium text-success-900 dark:text-success-100 mb-2">What happens next?</h4>
            <ul className="text-sm text-success-700 dark:text-success-300 space-y-1 text-left">
              <li>• Your transactions will sync automatically</li>
              <li>• AI insights will be generated from your data</li>
              <li>• You'll receive personalized financial recommendations</li>
              <li>• Your data remains secure and encrypted</li>
            </ul>
          </div>
        </div>
      );
    }

    // OTP verification for online banking
    return (
      <div className="space-y-6">
        <div className="text-center">
          <Smartphone className="w-16 h-16 text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Verify Your Identity
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Enter the OTP sent to your registered mobile number
          </p>
        </div>

        <div className="max-w-sm mx-auto">
          <Input
            label="One-Time Password (OTP)"
            placeholder="000000"
            value={authData.otp || ''}
            onChange={(value) => setAuthData({ ...authData, otp: value })}
            className="text-center text-2xl tracking-widest"
            maxLength={6}
          />
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Didn't receive the OTP?
          </p>
          <Button variant="outline" size="sm">
            Resend OTP
          </Button>
        </div>
      </div>
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Connect Bank Account" size="xl">
      <div className="space-y-8">
        {renderStepIndicator()}

        <div className="min-h-[400px]">
          {currentStep === 1 && renderBankSelection()}
          {currentStep === 2 && renderConnectionMethod()}
          {currentStep === 3 && renderAccountDetails()}
          {currentStep === 4 && renderAuthentication()}
          {currentStep === 5 && renderVerification()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
          <Button
            variant="outline"
            onClick={currentStep === 1 ? onClose : handlePrevious}
            icon={currentStep === 1 ? undefined : <ArrowLeft className="w-4 h-4" />}
            disabled={isConnecting || connectionStatus === 'success'}
          >
            {currentStep === 1 ? 'Cancel' : 'Previous'}
          </Button>

          {currentStep < 4 && (
            <Button
              variant="primary"
              onClick={handleNext}
              icon={<ArrowRight className="w-4 h-4" />}
              disabled={!selectedBank && currentStep === 1}
            >
              Next
            </Button>
          )}

          {currentStep === 4 && connectionMethod !== 'manual-verification' && (
            <Button
              variant="primary"
              onClick={simulateConnection}
              disabled={isConnecting}
              icon={isConnecting ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Zap className="w-4 h-4" />}
            >
              {isConnecting ? 'Connecting...' : 'Connect Account'}
            </Button>
          )}

          {currentStep === 4 && connectionMethod === 'manual-verification' && (
            <Button
              variant="primary"
              onClick={() => {
                setCurrentStep(5);
                simulateConnection();
              }}
              icon={<CheckCircle className="w-4 h-4" />}
            >
              Submit for Verification
            </Button>
          )}

          {currentStep === 5 && connectionStatus === 'success' && (
            <Button
              variant="primary"
              onClick={() => {
                onComplete({
                  ...bankAccount,
                  bank: selectedBank,
                  connectionMethod,
                  connectedAt: new Date().toISOString(),
                  status: 'active'
                });
                onClose();
              }}
              icon={<CheckCircle className="w-4 h-4" />}
            >
              Complete Setup
            </Button>
          )}

          {currentStep === 5 && authData.otp && connectionStatus === 'idle' && (
            <Button
              variant="primary"
              onClick={simulateConnection}
              disabled={isConnecting}
              icon={<Fingerprint className="w-4 h-4" />}
            >
              Verify OTP
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};