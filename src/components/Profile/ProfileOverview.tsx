import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  Shield, 
  Bell, 
  Eye, 
  EyeOff, 
  Edit, 
  Camera,
  Calendar,
  CreditCard,
  Settings,
  Lock,
  Smartphone,
  Globe,
  Download,
  Trash2,
  CheckCircle,
  AlertTriangle,
  Crown,
  Star,
  Save,
  X,
  Check,
  DollarSign
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { mockUserProfile } from '../../utils/mockData';
import { UserProfile } from '../../types';

interface ProfileOverviewProps {
  profile?: UserProfile;
}

export const ProfileOverview: React.FC<ProfileOverviewProps> = ({
  profile = mockUserProfile
}) => {
  const [activeTab, setActiveTab] = useState<'personal' | 'financial' | 'security' | 'preferences' | 'subscription'>('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [showSensitiveInfo, setShowSensitiveInfo] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'financial', label: 'Financial Profile', icon: Briefcase },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'subscription', label: 'Subscription', icon: Crown }
  ];

  const getSubscriptionBadge = (plan: string) => {
    const badges = {
      free: { color: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300', label: 'Free' },
      premium: { color: 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300', label: 'Premium' },
      pro: { color: 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/20 dark:text-secondary-300', label: 'Pro' }
    };
    return badges[plan as keyof typeof badges] || badges.free;
  };

  const getRiskToleranceColor = (risk: string) => {
    const colors = {
      conservative: 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-300',
      moderate: 'bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-300',
      aggressive: 'bg-error-100 text-error-700 dark:bg-error-900/20 dark:text-error-300'
    };
    return colors[risk as keyof typeof colors] || colors.moderate;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Personal Info Validation
    if (!editedProfile.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!editedProfile.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!editedProfile.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(editedProfile.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!editedProfile.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!editedProfile.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    // Address Validation
    if (!editedProfile.address.street.trim()) {
      newErrors.street = 'Street address is required';
    }
    if (!editedProfile.address.city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!editedProfile.address.province.trim()) {
      newErrors.province = 'Province is required';
    }
    if (!editedProfile.address.postalCode.trim()) {
      newErrors.postalCode = 'Postal code is required';
    }

    // Employment Validation
    if (editedProfile.employment.status === 'employed' || editedProfile.employment.status === 'self-employed') {
      if (!editedProfile.employment.company?.trim()) {
        newErrors.company = 'Company name is required';
      }
      if (!editedProfile.employment.position?.trim()) {
        newErrors.position = 'Position is required';
      }
      if (!editedProfile.employment.industry?.trim()) {
        newErrors.industry = 'Industry is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      // TODO: Implement actual save functionality
      console.log('Saving profile:', editedProfile);
      setIsEditing(false);
      setHasChanges(false);
      setErrors({});
      
      // Show success message (you could add a toast notification here)
      alert('Profile updated successfully!');
    }
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
    setHasChanges(false);
    setErrors({});
  };

  const updateProfile = (field: string, value: any) => {
    const keys = field.split('.');
    const newProfile = { ...editedProfile };
    
    let current: any = newProfile;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    
    setEditedProfile(newProfile);
    setHasChanges(true);
  };

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="relative">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
              {editedProfile.profilePicture ? (
                <img 
                  src={editedProfile.profilePicture} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400" />
                </div>
              )}
            </div>
            {isEditing && (
              <button className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors">
                <Camera className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            )}
          </div>
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3 mb-2">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {editedProfile.firstName} {editedProfile.lastName}
              </h2>
              <span className={`px-3 py-1 text-sm rounded-full self-start ${getSubscriptionBadge(editedProfile.subscription.plan).color}`}>
                {getSubscriptionBadge(editedProfile.subscription.plan).label}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-1">{editedProfile.employment.position} at {editedProfile.employment.company}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Member since {formatDate(editedProfile.createdAt)}</p>
          </div>
          <div className="flex space-x-2">
            {isEditing ? (
              <>
                <Button
                  variant="outline"
                  icon={<X className="w-4 h-4" />}
                  onClick={handleCancel}
                  size="sm"
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  icon={<Save className="w-4 h-4" />}
                  onClick={handleSave}
                  size="sm"
                >
                  Save Changes
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                icon={<Edit className="w-4 h-4" />}
                onClick={() => setIsEditing(true)}
                size="sm"
              >
                Edit Profile
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Contact Information */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h3>
        {isEditing ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="First Name"
              value={editedProfile.firstName}
              onChange={(value) => updateProfile('firstName', value)}
              error={errors.firstName}
              required
            />
            <Input
              label="Last Name"
              value={editedProfile.lastName}
              onChange={(value) => updateProfile('lastName', value)}
              error={errors.lastName}
              required
            />
            <Input
              label="Email Address"
              type="email"
              value={editedProfile.email}
              onChange={(value) => updateProfile('email', value)}
              error={errors.email}
              required
              icon={<Mail className="w-4 h-4" />}
            />
            <Input
              label="Phone Number"
              type="tel"
              value={editedProfile.phone}
              onChange={(value) => updateProfile('phone', value)}
              error={errors.phone}
              required
              icon={<Phone className="w-4 h-4" />}
            />
            <Input
              label="Date of Birth"
              type="date"
              value={editedProfile.dateOfBirth}
              onChange={(value) => updateProfile('dateOfBirth', value)}
              error={errors.dateOfBirth}
              required
              icon={<Calendar className="w-4 h-4" />}
            />
            <Input
              label="ID Number"
              value={editedProfile.idNumber}
              onChange={(value) => updateProfile('idNumber', value)}
              icon={<CreditCard className="w-4 h-4" />}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                  <p className="font-medium text-gray-900 dark:text-white">{editedProfile.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                  <p className="font-medium text-gray-900 dark:text-white">{editedProfile.phone}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Date of Birth</p>
                  <p className="font-medium text-gray-900 dark:text-white">{formatDate(editedProfile.dateOfBirth)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <CreditCard className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">ID Number</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {showSensitiveInfo ? editedProfile.idNumber : '••••••••••••'}
                    <button
                      onClick={() => setShowSensitiveInfo(!showSensitiveInfo)}
                      className="ml-2 text-primary-600 hover:text-primary-700"
                    >
                      {showSensitiveInfo ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Address Information */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Address</h3>
        {isEditing ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input
                label="Street Address"
                value={editedProfile.address.street}
                onChange={(value) => updateProfile('address.street', value)}
                error={errors.street}
                required
                icon={<MapPin className="w-4 h-4" />}
              />
            </div>
            <Input
              label="City"
              value={editedProfile.address.city}
              onChange={(value) => updateProfile('address.city', value)}
              error={errors.city}
              required
            />
            <Input
              label="Province"
              value={editedProfile.address.province}
              onChange={(value) => updateProfile('address.province', value)}
              error={errors.province}
              required
            />
            <Input
              label="Postal Code"
              value={editedProfile.address.postalCode}
              onChange={(value) => updateProfile('address.postalCode', value)}
              error={errors.postalCode}
              required
            />
            <Input
              label="Country"
              value={editedProfile.address.country}
              onChange={(value) => updateProfile('address.country', value)}
              required
            />
          </div>
        ) : (
          <div className="flex items-start space-x-3">
            <MapPin className="w-5 h-5 text-gray-400 mt-1" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">{editedProfile.address.street}</p>
              <p className="text-gray-600 dark:text-gray-400">
                {editedProfile.address.city}, {editedProfile.address.province} {editedProfile.address.postalCode}
              </p>
              <p className="text-gray-600 dark:text-gray-400">{editedProfile.address.country}</p>
            </div>
          </div>
        )}
      </Card>

      {/* Employment Information */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Employment</h3>
        {isEditing ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Employment Status"
              value={editedProfile.employment.status}
              onChange={(value) => updateProfile('employment.status', value)}
              options={[
                { value: 'employed', label: 'Employed' },
                { value: 'self-employed', label: 'Self-Employed' },
                { value: 'unemployed', label: 'Unemployed' },
                { value: 'retired', label: 'Retired' },
                { value: 'student', label: 'Student' }
              ]}
              required
            />
            <Input
              label="Monthly Income (ZAR)"
              type="number"
              value={editedProfile.employment.monthlyIncome?.toString() || ''}
              onChange={(value) => updateProfile('employment.monthlyIncome', value ? parseFloat(value) : undefined)}
              icon={<DollarSign className="w-4 h-4" />}
            />
            {(editedProfile.employment.status === 'employed' || editedProfile.employment.status === 'self-employed') && (
              <>
                <Input
                  label="Company"
                  value={editedProfile.employment.company || ''}
                  onChange={(value) => updateProfile('employment.company', value)}
                  error={errors.company}
                  required
                />
                <Input
                  label="Position"
                  value={editedProfile.employment.position || ''}
                  onChange={(value) => updateProfile('employment.position', value)}
                  error={errors.position}
                  required
                />
                <div className="md:col-span-2">
                  <Input
                    label="Industry"
                    value={editedProfile.employment.industry || ''}
                    onChange={(value) => updateProfile('employment.industry', value)}
                    error={errors.industry}
                    required
                  />
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Employment Status</p>
                <p className="font-medium text-gray-900 dark:text-white capitalize">{editedProfile.employment.status}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Company</p>
                <p className="font-medium text-gray-900 dark:text-white">{editedProfile.employment.company}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Position</p>
                <p className="font-medium text-gray-900 dark:text-white">{editedProfile.employment.position}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Industry</p>
                <p className="font-medium text-gray-900 dark:text-white">{editedProfile.employment.industry}</p>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );

  const renderFinancialProfile = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Investment Profile</h3>
        {isEditing ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Risk Tolerance"
              value={editedProfile.financialProfile.riskTolerance}
              onChange={(value) => updateProfile('financialProfile.riskTolerance', value)}
              options={[
                { value: 'conservative', label: 'Conservative' },
                { value: 'moderate', label: 'Moderate' },
                { value: 'aggressive', label: 'Aggressive' }
              ]}
              required
            />
            <Select
              label="Investment Experience"
              value={editedProfile.financialProfile.investmentExperience}
              onChange={(value) => updateProfile('financialProfile.investmentExperience', value)}
              options={[
                { value: 'beginner', label: 'Beginner' },
                { value: 'intermediate', label: 'Intermediate' },
                { value: 'advanced', label: 'Advanced' }
              ]}
              required
            />
            <Select
              label="Time Horizon"
              value={editedProfile.financialProfile.timeHorizon}
              onChange={(value) => updateProfile('financialProfile.timeHorizon', value)}
              options={[
                { value: 'short', label: 'Short-term (1-3 years)' },
                { value: 'medium', label: 'Medium-term (3-10 years)' },
                { value: 'long', label: 'Long-term (10+ years)' }
              ]}
              required
            />
            <Input
              label="Monthly Income (ZAR)"
              type="number"
              value={editedProfile.employment.monthlyIncome?.toString() || ''}
              onChange={(value) => updateProfile('employment.monthlyIncome', value ? parseFloat(value) : undefined)}
              icon={<DollarSign className="w-4 h-4" />}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Risk Tolerance</p>
                <span className={`inline-block px-3 py-1 text-sm rounded-full ${getRiskToleranceColor(editedProfile.financialProfile.riskTolerance)}`}>
                  {editedProfile.financialProfile.riskTolerance}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Investment Experience</p>
                <p className="font-medium text-gray-900 dark:text-white capitalize">{editedProfile.financialProfile.investmentExperience}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Time Horizon</p>
                <p className="font-medium text-gray-900 dark:text-white capitalize">{editedProfile.financialProfile.timeHorizon}-term</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Monthly Income</p>
                <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(editedProfile.employment.monthlyIncome || 0)}</p>
              </div>
            </div>
          </div>
        )}
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Financial Goals</h3>
        <div className="flex flex-wrap gap-2">
          {editedProfile.financialProfile.financialGoals.map((goal, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 rounded-full text-sm"
            >
              {goal}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Security Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-success-600" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Add an extra layer of security</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {editedProfile.security.twoFactorEnabled ? (
                <CheckCircle className="w-5 h-5 text-success-600" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-warning-600" />
              )}
              <span className={`text-sm font-medium ${
                editedProfile.security.twoFactorEnabled ? 'text-success-600' : 'text-warning-600'
              }`}>
                {editedProfile.security.twoFactorEnabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <Lock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Password</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Last changed {formatDate(editedProfile.security.lastPasswordChange)}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Change Password
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Login Activity</h3>
        <div className="space-y-3">
          {editedProfile.security.loginHistory.map((login, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-gray-100 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Smartphone className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="font-medium text-sm text-gray-900 dark:text-white">{login.device}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{login.location}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{formatDate(login.date)}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{login.ip}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderPreferences = () => (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          {Object.entries(editedProfile.preferences.notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bell className="w-4 h-4 text-gray-400" />
                <span className="font-medium text-gray-900 dark:text-white capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
              </div>
              <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                value ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-600'
              }`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  value ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">General Preferences</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Currency</p>
              <Select
                value={editedProfile.preferences.currency}
                onChange={() => {}}
                options={[
                  { value: 'ZAR', label: 'South African Rand (ZAR)' },
                  { value: 'USD', label: 'US Dollar (USD)' },
                  { value: 'EUR', label: 'Euro (EUR)' }
                ]}
              />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Language</p>
              <Select
                value={editedProfile.preferences.language}
                onChange={() => {}}
                options={[
                  { value: 'English', label: 'English' },
                  { value: 'Afrikaans', label: 'Afrikaans' },
                  { value: 'Zulu', label: 'isiZulu' }
                ]}
              />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Timezone</p>
              <Select
                value={editedProfile.preferences.timezone}
                onChange={() => {}}
                options={[
                  { value: 'Africa/Johannesburg', label: 'South Africa (SAST)' },
                  { value: 'UTC', label: 'UTC' }
                ]}
              />
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Privacy Settings</h3>
        <div className="space-y-4">
          {Object.entries(editedProfile.preferences.privacy).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Eye className="w-4 h-4 text-gray-400" />
                <span className="font-medium text-gray-900 dark:text-white capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
              </div>
              <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                value ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-600'
              }`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  value ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderSubscription = () => (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Current Plan</h3>
          <span className={`px-4 py-2 rounded-full text-sm font-medium ${getSubscriptionBadge(editedProfile.subscription.plan).color}`}>
            {getSubscriptionBadge(editedProfile.subscription.plan).label}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
            <div className="flex items-center space-x-2 mt-1">
              <CheckCircle className="w-4 h-4 text-success-600" />
              <span className="font-medium capitalize text-success-600">{editedProfile.subscription.status}</span>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Next Billing</p>
            <p className="font-medium text-gray-900 dark:text-white mt-1">{formatDate(editedProfile.subscription.nextBilling || '')}</p>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Plan Features</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {editedProfile.subscription.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-primary-600" />
                <span className="text-sm text-gray-900 dark:text-white">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex space-x-3">
          <Button variant="primary">
            Upgrade Plan
          </Button>
          <Button variant="outline">
            Manage Billing
          </Button>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Account Actions</h3>
        <div className="space-y-3">
          <Button
            variant="outline"
            className="w-full justify-start"
            icon={<Download className="w-4 h-4" />}
          >
            Export Account Data
          </Button>
          <Button
            variant="outline"
            className="w-full justify-start text-error-600 hover:text-error-700 hover:bg-error-50 dark:hover:bg-error-900/20"
            icon={<Trash2 className="w-4 h-4" />}
          >
            Delete Account
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'personal':
        return renderPersonalInfo();
      case 'financial':
        return renderFinancialProfile();
      case 'security':
        return renderSecurity();
      case 'preferences':
        return renderPreferences();
      case 'subscription':
        return renderSubscription();
      default:
        return renderPersonalInfo();
    }
  };

  return (
    <div className="space-y-6">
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

      {/* Unsaved Changes Banner */}
      {hasChanges && (
        <div className="bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-800 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-warning-600" />
              <span className="text-sm font-medium text-warning-800 dark:text-warning-200">
                You have unsaved changes
              </span>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={handleCancel}>
                Discard
              </Button>
              <Button variant="primary" size="sm" onClick={handleSave}>
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      {renderContent()}
    </div>
  );
};