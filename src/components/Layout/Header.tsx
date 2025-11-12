import React, { useState } from 'react';
import { Bell, Settings, User, Search, Menu, X, LogOut, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';

interface HeaderProps {
  onSettingsClick?: () => void;
  onProfileClick?: () => void;
  onNotificationClick?: () => void;
  onMenuClick?: () => void;
  isSidebarOpen?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ 
  onSettingsClick, 
  onProfileClick,
  onNotificationClick,
  onMenuClick,
  isSidebarOpen = false
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    // TODO: Implement actual logout logic
    if (confirm('Are you sure you want to log out?')) {
      console.log('Logging out...');
      // Clear session, redirect to login, etc.
      alert('Logged out successfully! Redirecting to sign in page...');
      // In a real app, you would redirect to the sign-in page
      // window.location.href = '/signin';
    }
    setShowUserMenu(false);
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6 py-3 sm:py-4 transition-colors relative">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            icon={isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            onClick={onMenuClick}
            className="lg:hidden"
          >
            <span className="sr-only">Toggle menu</span>
          </Button>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">FS</span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">FineSageAI</h1>
          </div>
        </div>

        {/* Search Bar - Hidden on mobile, shown on tablet+ */}
        <div className="hidden md:flex flex-1 max-w-md mx-4 lg:mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search transactions, goals, insights..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors text-sm"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {/* Search Button - Mobile only */}
          <Button 
            variant="ghost" 
            size="sm" 
            icon={<Search className="w-4 h-4" />}
            className="md:hidden"
          >
            <span className="sr-only">Search</span>
          </Button>

          <Button 
            variant="ghost" 
            size="sm" 
            icon={<Bell className="w-4 h-4" />}
            onClick={onNotificationClick}
            title="Notifications"
          >
            <span className="sr-only">Notifications</span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            icon={<Settings className="w-4 h-4" />}
            onClick={onSettingsClick}
            title="Settings"
            className="hidden sm:inline-flex"
          >
            <span className="sr-only">Settings</span>
          </Button>

          {/* User Menu - Desktop */}
          <div className="relative hidden sm:block">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              </div>
              <span className="hidden lg:inline text-sm font-medium text-gray-700 dark:text-gray-300">
                John Doe
              </span>
              <ChevronDown className="w-3 h-3 text-gray-500" />
            </Button>

            {/* User Dropdown Menu */}
            {showUserMenu && (
              <>
                {/* Backdrop */}
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowUserMenu(false)}
                />
                
                {/* Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-20">
                  <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">John Doe</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">john.doe@example.com</p>
                  </div>
                  
                  <button
                    onClick={() => {
                      onProfileClick?.();
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                  >
                    <User className="w-4 h-4" />
                    <span>Profile & Settings</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      onSettingsClick?.();
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </button>
                  
                  <div className="border-t border-gray-100 dark:border-gray-700 my-1" />
                  
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20 flex items-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Mobile Profile Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            icon={<User className="w-4 h-4" />}
            onClick={onProfileClick}
            className="sm:hidden"
          >
            <span className="sr-only">Profile</span>
          </Button>
        </div>
      </div>
    </header>
  );
};