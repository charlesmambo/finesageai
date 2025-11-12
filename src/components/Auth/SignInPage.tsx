import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, AlertCircle, CheckCircle, Smartphone, ArrowRight } from 'lucide-react';
import { AuthLayout } from './AuthLayout';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface SignInFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export const SignInPage: React.FC = () => {
  const [formData, setFormData] = useState<SignInFormData>({
    email: '',
    password: '',
    rememberMe: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showTwoFactor, setShowTwoFactor] = useState(false);
  const [twoFactorCode, setTwoFactorCode] = useState('');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // TODO: Implement actual sign-in logic
      console.log('Sign in data:', formData);
      
      // Simulate 2FA requirement for demo
      if (formData.email === 'chylah11st@gmail.com') {
        setShowTwoFactor(true);
        setIsLoading(false);
        return;
      }
      
      // Redirect to dashboard
      alert('Sign in successful! Redirecting to dashboard...');
      
    } catch (error) {
      console.error('Sign in error:', error);
      setErrors({ submit: 'Invalid email or password. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTwoFactorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!twoFactorCode || twoFactorCode.length !== 6) {
      setErrors({ twoFactor: 'Please enter a valid 6-digit code' });
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate 2FA verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // TODO: Implement actual 2FA verification
      console.log('2FA code:', twoFactorCode);
      
      alert('Two-factor authentication successful! Redirecting to dashboard...');
      
    } catch (error) {
      console.error('2FA error:', error);
      setErrors({ twoFactor: 'Invalid verification code. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const updateFormData = (field: keyof SignInFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const renderSignInForm = () => (
    <div className="space-y-6">
      <Input
        label="Email Address"
        type="email"
        placeholder="john.doe@example.com"
        value={formData.email}
        onChange={(value) => updateFormData('email', value)}
        error={errors.email}
        required
        icon={<Mail className="w-4 h-4" />}
      />

      <div className="space-y-2">
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={formData.password}
            onChange={(value) => updateFormData('password', value)}
            error={errors.password}
            required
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
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="rememberMe"
              checked={formData.rememberMe}
              onChange={(e) => updateFormData('rememberMe', e.target.checked)}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="rememberMe" className="text-sm text-gray-700 dark:text-gray-300">
              Remember me
            </label>
          </div>
          <a 
            href="/forgot-password" 
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            Forgot password?
          </a>
        </div>
      </div>

      {errors.submit && (
        <div className="bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-800 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-error-600" />
            <p className="text-sm text-error-700 dark:text-error-300">{errors.submit}</p>
          </div>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        className="w-full"
        disabled={isLoading}
        icon={isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <ArrowRight className="w-4 h-4" />}
      >
        {isLoading ? 'Signing In...' : 'Sign In'}
      </Button>

      {/* Demo Account Info */}
      <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4">
        <div className="flex items-start space-x-2">
          <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-primary-900 dark:text-primary-100">
              Login to Your Account
            </p>
            <p className="text-sm text-primary-700 dark:text-primary-300 mt-1">
              Email: <code className="bg-primary-100 dark:bg-primary-800 px-1 rounded">chylah11st@gmail.com</code><br />
              Password: <code className="bg-primary-100 dark:bg-primary-800 px-1 rounded">chylah25#</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTwoFactorForm = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Smartphone className="w-8 h-8 text-primary-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Two-Factor Authentication
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Please enter the 6-digit verification code from your authenticator app.
        </p>
      </div>

      <div className="space-y-4">
        <Input
          label="Verification Code"
          placeholder="000000"
          value={twoFactorCode}
          onChange={setTwoFactorCode}
          error={errors.twoFactor}
          required
          className="text-center text-2xl tracking-widest"
          maxLength={6}
        />

        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Didn't receive a code?{' '}
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              Resend code
            </button>
          </p>
        </div>
      </div>

      {errors.twoFactor && (
        <div className="bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-800 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-error-600" />
            <p className="text-sm text-error-700 dark:text-error-300">{errors.twoFactor}</p>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={isLoading || twoFactorCode.length !== 6}
          icon={isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <CheckCircle className="w-4 h-4" />}
        >
          {isLoading ? 'Verifying...' : 'Verify & Sign In'}
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => {
            setShowTwoFactor(false);
            setTwoFactorCode('');
            setErrors({});
          }}
          disabled={isLoading}
        >
          Back to Sign In
        </Button>
      </div>
    </div>
  );

  return (
    <AuthLayout
      title={showTwoFactor ? "Verify Your Identity" : "Welcome Back"}
      subtitle={showTwoFactor ? 
        "We've sent a verification code to your registered device." : 
        "Sign in to your FinanceAI account to continue managing your financial wellness."
      }
    >
      <form onSubmit={showTwoFactor ? handleTwoFactorSubmit : handleSubmit}>
        {showTwoFactor ? renderTwoFactorForm() : renderSignInForm()}

        {/* Sign Up Link */}
        {!showTwoFactor && (
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Don't have an account?{' '}
              <a href="/signup" className="text-primary-600 hover:text-primary-700 font-medium">
                Create one here
              </a>
            </p>
          </div>
        )}
      </form>

      {/* Social Sign In */}
      {!showTwoFactor && (
        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300 dark:border-gray-600" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                Or continue with
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="outline"
              className="w-full"
              icon={
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              }
            >
              Google
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              icon={
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              }
            >
              Facebook
            </Button>
          </div>
        </div>
      )}
    </AuthLayout>
  );
};