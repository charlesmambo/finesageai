import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, Phone, CheckCircle, ArrowRight, AlertCircle } from 'lucide-react';
import { AuthLayout } from './AuthLayout';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

interface SignUpFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  province: string;
  agreeToTerms: boolean;
  agreeToMarketing: boolean;
}

export const SignUpPage: React.FC = () => {
  const [formData, setFormData] = useState<SignUpFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    province: '',
    agreeToTerms: false,
    agreeToMarketing: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const provinces = [
    { value: 'gauteng', label: 'Gauteng' },
    { value: 'western-cape', label: 'Western Cape' },
    { value: 'kwazulu-natal', label: 'KwaZulu-Natal' },
    { value: 'eastern-cape', label: 'Eastern Cape' },
    { value: 'free-state', label: 'Free State' },
    { value: 'limpopo', label: 'Limpopo' },
    { value: 'mpumalanga', label: 'Mpumalanga' },
    { value: 'north-west', label: 'North West' },
    { value: 'northern-cape', label: 'Northern Cape' }
  ];

  const passwordRequirements = [
    { text: 'At least 8 characters', met: formData.password.length >= 8 },
    { text: 'Contains uppercase letter', met: /[A-Z]/.test(formData.password) },
    { text: 'Contains lowercase letter', met: /[a-z]/.test(formData.password) },
    { text: 'Contains number', met: /\d/.test(formData.password) },
    { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password) }
  ];

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^(\+27|0)[0-9]{9}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid South African phone number';
    }
    if (!formData.province) {
      newErrors.province = 'Please select your province';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!passwordRequirements.every(req => req.met)) {
      newErrors.password = 'Password does not meet all requirements';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the Terms of Service';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(1);
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep2()) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // TODO: Implement actual sign-up logic
      console.log('Sign up data:', formData);
      
      // Redirect to dashboard or verification page
      alert('Account created successfully! Please check your email for verification.');
      
    } catch (error) {
      console.error('Sign up error:', error);
      setErrors({ submit: 'Failed to create account. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const updateFormData = (field: keyof SignUpFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="First Name"
          placeholder="John"
          value={formData.firstName}
          onChange={(value) => updateFormData('firstName', value)}
          error={errors.firstName}
          required
          icon={<User className="w-4 h-4" />}
        />
        <Input
          label="Last Name"
          placeholder="Doe"
          value={formData.lastName}
          onChange={(value) => updateFormData('lastName', value)}
          error={errors.lastName}
          required
          icon={<User className="w-4 h-4" />}
        />
      </div>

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

      <Input
        label="Phone Number"
        type="tel"
        placeholder="+27 82 123 4567"
        value={formData.phone}
        onChange={(value) => updateFormData('phone', value)}
        error={errors.phone}
        required
        icon={<Phone className="w-4 h-4" />}
      />

      <Select
        label="Province"
        value={formData.province}
        onChange={(value) => updateFormData('province', value)}
        options={provinces}
        placeholder="Select your province"
        error={errors.province}
        required
      />

      <Button
        type="button"
        variant="primary"
        className="w-full"
        onClick={handleNextStep}
        icon={<ArrowRight className="w-4 h-4" />}
      >
        Continue
      </Button>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a strong password"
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

        {/* Password Requirements */}
        {formData.password && (
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Password Requirements</h4>
            <div className="space-y-2">
              {passwordRequirements.map((req, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className={`w-4 h-4 ${req.met ? 'text-success-600' : 'text-gray-300'}`} />
                  <span className={`text-sm ${req.met ? 'text-success-600' : 'text-gray-500 dark:text-gray-400'}`}>
                    {req.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="relative">
          <Input
            label="Confirm Password"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={(value) => updateFormData('confirmPassword', value)}
            error={errors.confirmPassword}
            required
            icon={<Lock className="w-4 h-4" />}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-8 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-400"
          >
            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={(e) => updateFormData('agreeToTerms', e.target.checked)}
            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 mt-1"
          />
          <label htmlFor="agreeToTerms" className="text-sm text-gray-700 dark:text-gray-300">
            I agree to the{' '}
            <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
              Privacy Policy
            </a>
            <span className="text-error-500 ml-1">*</span>
          </label>
        </div>
        {errors.agreeToTerms && (
          <p className="text-sm text-error-600 flex items-center">
            <AlertCircle className="w-4 h-4 mr-1" />
            {errors.agreeToTerms}
          </p>
        )}

        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="agreeToMarketing"
            checked={formData.agreeToMarketing}
            onChange={(e) => updateFormData('agreeToMarketing', e.target.checked)}
            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 mt-1"
          />
          <label htmlFor="agreeToMarketing" className="text-sm text-gray-700 dark:text-gray-300">
            I would like to receive financial tips, product updates, and promotional emails from FinanceAI
          </label>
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

      <div className="space-y-3">
        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={isLoading}
          icon={isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <CheckCircle className="w-4 h-4" />}
        >
          {isLoading ? 'Creating Account...' : 'Create Account'}
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handlePrevStep}
          disabled={isLoading}
        >
          Back
        </Button>
      </div>
    </div>
  );

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Join thousands of South Africans taking control of their financial future with AI-powered insights."
    >
      <form onSubmit={handleSubmit}>
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Step {currentStep} of 2
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {currentStep === 1 ? 'Personal Information' : 'Security & Terms'}
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 2) * 100}%` }}
            />
          </div>
        </div>

        {currentStep === 1 ? renderStep1() : renderStep2()}

        {/* Sign In Link */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{' '}
            <a href="/signin" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign in here
            </a>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
};