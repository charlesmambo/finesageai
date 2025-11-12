import React, { useState, useEffect } from 'react';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { OverviewStats } from './components/Dashboard/OverviewStats';
import { RecentTransactions } from './components/Dashboard/RecentTransactions';
import { SpendingChart } from './components/Dashboard/SpendingChart';
import { IncomeVsExpensesChart } from './components/Dashboard/IncomeVsExpensesChart';
import { CategorySpendingChart } from './components/Dashboard/CategorySpendingChart';
import { SpendingTrendsChart } from './components/Dashboard/SpendingTrendsChart';
import { FinancialMetrics } from './components/Dashboard/FinancialMetrics';
import { RealTimeUpdates } from './components/Dashboard/RealTimeUpdates';
import { LiveDataIndicator } from './components/Dashboard/LiveDataIndicator';
import { BudgetOverview } from './components/Budget/BudgetOverview';
import { PortfolioOverview } from './components/Investments/PortfolioOverview';
import { GoalsOverview } from './components/Goals/GoalsOverview';
import { AIInsights } from './components/Insights/AIInsights';
import { EducationModules } from './components/Education/EducationModules';
import { IncomeOverview } from './components/Income/IncomeOverview';
import { ExpenseOverview } from './components/Expenses/ExpenseOverview';
import { AccountsOverview } from './components/Accounts/AccountsOverview';
import { ProfileOverview } from './components/Profile/ProfileOverview';
import { HelpOverview } from './components/Help/HelpOverview';
import { SettingsOverview } from './components/Settings/SettingsOverview';
import { WealthCalculator } from './components/Landing/WealthCalculator';
import { Alert } from './components/ui/Alert';
import { mockIncomeSources, mockExpenses } from './utils/mockData';
import { IncomeSource, Expense } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [settingsTab, setSettingsTab] = useState('appearance');
  const [incomeSources, setIncomeSources] = useState<IncomeSource[]>(mockIncomeSources);
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [showExpensePrompt, setShowExpensePrompt] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Check if user has income but no expenses to show prompt
  useEffect(() => {
    const hasIncome = incomeSources.length > 0;
    const hasExpenses = expenses.length > 0;
    
    if (hasIncome && !hasExpenses && activeTab === 'dashboard') {
      setShowExpensePrompt(true);
    }
  }, [incomeSources, expenses, activeTab]);

  const handleAddIncome = (newIncome: Omit<IncomeSource, 'id'>) => {
    const income: IncomeSource = {
      ...newIncome,
      id: Date.now().toString()
    };
    setIncomeSources(prev => [...prev, income]);
  };

  const handleUpdateIncome = (id: string, updates: Partial<IncomeSource>) => {
    setIncomeSources(prev => 
      prev.map(income => 
        income.id === id ? { ...income, ...updates } : income
      )
    );
  };

  const handleDeleteIncome = (id: string) => {
    setIncomeSources(prev => prev.filter(income => income.id !== id));
  };

  const handleAddExpense = (newExpense: Omit<Expense, 'id'>) => {
    const expense: Expense = {
      ...newExpense,
      id: Date.now().toString()
    };
    setExpenses(prev => [...prev, expense]);
    setShowExpensePrompt(false);
  };

  const handleUpdateExpense = (id: string, updates: Partial<Expense>) => {
    setExpenses(prev => 
      prev.map(expense => 
        expense.id === id ? { ...expense, ...updates } : expense
      )
    );
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  const handleSettingsClick = () => {
    setActiveTab('settings');
    setSettingsTab('appearance');
  };

  const handleProfileClick = () => {
    setActiveTab('profile');
  };

  const handleNotificationClick = () => {
    setActiveTab('settings');
    setSettingsTab('notifications');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setIsSidebarOpen(false); // Close sidebar on mobile after selection
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'wealth-calculator':
        return <WealthCalculator />;
      case 'dashboard':
        return (
          <div className="space-y-6 lg:space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Financial Dashboard</h1>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Welcome back! Here's your financial overview.</p>
              </div>
              <div className="hidden sm:block">
                <LiveDataIndicator />
              </div>
            </div>
            
            {showExpensePrompt && (
              <Alert
                type="info"
                title="Complete Your Financial Profile"
                message="Great! You've added your income sources. Now let's track your expenses to get a complete picture of your finances."
                onClose={() => setShowExpensePrompt(false)}
              />
            )}
            
            <OverviewStats incomeSources={incomeSources} />
            
            {/* Financial Metrics */}
            <FinancialMetrics />
            
            {/* Main Charts Row */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
              <IncomeVsExpensesChart incomeSources={incomeSources} />
              <CategorySpendingChart />
            </div>
            
            {/* Secondary Charts Row */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
              <SpendingTrendsChart />
              <SpendingChart />
            </div>

            {/* Recent Transactions - Full Width at Bottom */}
            <RecentTransactions />
          </div>
        );
      case 'income':
        return (
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Income Management</h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Track and manage all your income sources.</p>
            </div>
            <IncomeOverview
              incomeSources={incomeSources}
              onAddIncome={handleAddIncome}
              onUpdateIncome={handleUpdateIncome}
              onDeleteIncome={handleDeleteIncome}
            />
          </div>
        );
      case 'expenses':
        return (
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Expense Tracking</h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Monitor and categorize your spending to stay on budget.</p>
            </div>
            <ExpenseOverview
              expenses={expenses}
              onAddExpense={handleAddExpense}
              onUpdateExpense={handleUpdateExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          </div>
        );
      case 'budget':
        return (
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Budget & Expenses</h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Track your spending and manage your budget categories.</p>
            </div>
            <BudgetOverview />
          </div>
        );
      case 'investments':
        return (
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Investment Portfolio</h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Monitor your investments and track performance.</p>
            </div>
            <PortfolioOverview />
          </div>
        );
      case 'goals':
        return (
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Financial Goals</h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Set, track, and achieve your financial objectives.</p>
            </div>
            <GoalsOverview />
          </div>
        );
      case 'insights':
        return (
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">AI-Powered Insights</h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Personalized recommendations from your AI financial coach.</p>
            </div>
            <AIInsights />
          </div>
        );
      case 'education':
        return (
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Financial Education</h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Learn and master financial concepts with interactive modules.</p>
            </div>
            <EducationModules />
          </div>
        );
      case 'accounts':
        return (
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Account Management</h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Manage all your financial accounts in one place.</p>
            </div>
            <AccountsOverview />
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Profile & Settings</h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Manage your personal information and account preferences.</p>
            </div>
            <ProfileOverview />
          </div>
        );
      case 'settings':
        return <SettingsOverview initialTab={settingsTab} />;
      case 'help':
        return (
          <div className="space-y-6 lg:space-y-8">
            <HelpOverview />
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2">Coming Soon</h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">This feature is under development.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors overflow-hidden">
      <Header 
        onSettingsClick={handleSettingsClick}
        onProfileClick={handleProfileClick}
        onNotificationClick={handleNotificationClick}
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar 
          activeTab={activeTab} 
          onTabChange={handleTabChange}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
      
      {/* Real-time Updates Component */}
      <RealTimeUpdates />
    </div>
  );
}

export default App;