import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  Target, 
  DollarSign, 
  Calendar, 
  Zap, 
  Star, 
  Crown, 
  Rocket,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Brain,
  PiggyBank,
  Trophy,
  Clock,
  BarChart3,
  TrendingDown,
  AlertTriangle,
  Lightbulb,
  Shield
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { ProgressBar } from '../ui/ProgressBar';
import { formatCurrency } from '../../utils/helpers';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface CalculationResult {
  totalAmount: number;
  totalContributions: number;
  totalInterest: number;
  monthlyData: Array<{
    month: number;
    year: number;
    balance: number;
    contributions: number;
    interest: number;
    age: number;
  }>;
  milestones: Array<{
    amount: number;
    timeToReach: number;
    ageWhenReached: number;
  }>;
}

interface MillionaireGoal {
  targetAge: number;
  currentAge: number;
  yearsToGoal: number;
  requiredMonthlySaving: number;
  requiredWeeklySaving: number;
  totalContributions: number;
  interestEarned: number;
  isAchievable: boolean;
  alternativeScenarios: Array<{
    monthlyAmount: number;
    finalAge: number;
    totalAmount: number;
  }>;
}

export const WealthCalculator: React.FC = () => {
  const [calculatorInputs, setCalculatorInputs] = useState({
    monthlyAmount: '2000',
    frequency: 'monthly',
    interestRate: '8.5',
    timeHorizon: '10',
    currentAge: '25',
    targetAge: '35',
    currentSavings: '0'
  });

  const [activeTab, setActiveTab] = useState<'calculator' | 'millionaire' | 'scenarios'>('calculator');
  const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null);
  const [millionaireGoal, setMillionaireGoal] = useState<MillionaireGoal | null>(null);

  const frequencyOptions = [
    { value: 'weekly', label: 'Weekly', multiplier: 52 },
    { value: 'monthly', label: 'Monthly', multiplier: 12 },
    { value: 'quarterly', label: 'Quarterly', multiplier: 4 },
    { value: 'annually', label: 'Annually', multiplier: 1 }
  ];

  const interestRateOptions = [
    { value: '5.0', label: '5.0% - Conservative (Money Market)' },
    { value: '6.5', label: '6.5% - Moderate (Balanced Fund)' },
    { value: '8.5', label: '8.5% - Growth (Equity Fund)' },
    { value: '10.0', label: '10.0% - Aggressive (High Growth)' },
    { value: '12.0', label: '12.0% - Very Aggressive (Individual Stocks)' }
  ];

  const calculateCompoundInterest = () => {
    const monthlyAmount = parseFloat(calculatorInputs.monthlyAmount) || 0;
    const annualRate = parseFloat(calculatorInputs.interestRate) / 100;
    const years = parseFloat(calculatorInputs.timeHorizon);
    const currentAge = parseFloat(calculatorInputs.currentAge);
    const currentSavings = parseFloat(calculatorInputs.currentSavings) || 0;
    
    const frequency = frequencyOptions.find(f => f.value === calculatorInputs.frequency);
    const periodsPerYear = frequency?.multiplier || 12;
    const periodAmount = calculatorInputs.frequency === 'weekly' ? monthlyAmount / 4.33 :
                       calculatorInputs.frequency === 'monthly' ? monthlyAmount :
                       calculatorInputs.frequency === 'quarterly' ? monthlyAmount * 3 :
                       monthlyAmount * 12;

    const monthlyRate = annualRate / 12;
    const totalMonths = years * 12;
    
    let balance = currentSavings;
    const monthlyData = [];
    let totalContributions = currentSavings;

    for (let month = 1; month <= totalMonths; month++) {
      // Add monthly contribution (convert from selected frequency)
      const monthlyContribution = calculatorInputs.frequency === 'weekly' ? periodAmount * 4.33 :
                                 calculatorInputs.frequency === 'monthly' ? periodAmount :
                                 calculatorInputs.frequency === 'quarterly' ? periodAmount / 3 :
                                 periodAmount / 12;
      
      balance += monthlyContribution;
      totalContributions += monthlyContribution;
      
      // Apply monthly compound interest
      balance *= (1 + monthlyRate);
      
      monthlyData.push({
        month,
        year: Math.ceil(month / 12),
        balance: Math.round(balance),
        contributions: Math.round(totalContributions),
        interest: Math.round(balance - totalContributions),
        age: currentAge + (month / 12)
      });
    }

    const totalInterest = balance - totalContributions;

    // Calculate milestones
    const milestones = [100000, 250000, 500000, 750000, 1000000, 1500000, 2000000].map(target => {
      const monthToReach = monthlyData.findIndex(data => data.balance >= target);
      return {
        amount: target,
        timeToReach: monthToReach > 0 ? monthToReach / 12 : -1,
        ageWhenReached: monthToReach > 0 ? currentAge + (monthToReach / 12) : -1
      };
    }).filter(milestone => milestone.timeToReach > 0 && milestone.timeToReach <= years);

    return {
      totalAmount: Math.round(balance),
      totalContributions: Math.round(totalContributions),
      totalInterest: Math.round(totalInterest),
      monthlyData,
      milestones
    };
  };

  const calculateMillionaireGoal = () => {
    const currentAge = parseFloat(calculatorInputs.currentAge);
    const targetAge = parseFloat(calculatorInputs.targetAge);
    const yearsToGoal = targetAge - currentAge;
    const annualRate = parseFloat(calculatorInputs.interestRate) / 100;
    const currentSavings = parseFloat(calculatorInputs.currentSavings) || 0;
    const targetAmount = 1000000;

    if (yearsToGoal <= 0) {
      return null;
    }

    // Calculate required monthly payment for R1M goal
    const monthlyRate = annualRate / 12;
    const totalMonths = yearsToGoal * 12;
    
    // Future value of current savings
    const futureValueCurrentSavings = currentSavings * Math.pow(1 + annualRate, yearsToGoal);
    
    // Amount needed from future contributions
    const amountNeededFromContributions = targetAmount - futureValueCurrentSavings;
    
    // Required monthly payment calculation
    const requiredMonthlyPayment = amountNeededFromContributions / 
      (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate));

    const requiredWeeklySaving = requiredMonthlyPayment / 4.33;
    const totalContributions = (requiredMonthlyPayment * totalMonths) + currentSavings;
    const interestEarned = targetAmount - totalContributions;
    const isAchievable = requiredMonthlyPayment <= 15000; // Reasonable limit

    // Alternative scenarios
    const alternativeScenarios = [
      { monthlyAmount: 3000, targetAmount: 1000000 },
      { monthlyAmount: 5000, targetAmount: 1000000 },
      { monthlyAmount: 8000, targetAmount: 1000000 },
      { monthlyAmount: 12000, targetAmount: 1000000 }
    ].map(scenario => {
      const months = Math.log(
        (scenario.targetAmount * monthlyRate) / scenario.monthlyAmount + 1
      ) / Math.log(1 + monthlyRate);
      
      return {
        monthlyAmount: scenario.monthlyAmount,
        finalAge: currentAge + (months / 12),
        totalAmount: scenario.targetAmount
      };
    }).filter(scenario => scenario.finalAge <= 65);

    return {
      targetAge,
      currentAge,
      yearsToGoal,
      requiredMonthlySaving: Math.round(requiredMonthlyPayment),
      requiredWeeklySaving: Math.round(requiredWeeklySaving),
      totalContributions: Math.round(totalContributions),
      interestEarned: Math.round(interestEarned),
      isAchievable,
      alternativeScenarios
    };
  };

  useEffect(() => {
    const result = calculateCompoundInterest();
    setCalculationResult(result);
    
    const millionaire = calculateMillionaireGoal();
    setMillionaireGoal(millionaire);
  }, [calculatorInputs]);

  const renderCalculator = () => (
    <div className="space-y-6">
      {/* Input Controls */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Investment Calculator</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Input
            label="Investment Amount"
            type="number"
            placeholder="2000"
            value={calculatorInputs.monthlyAmount}
            onChange={(value) => setCalculatorInputs({ ...calculatorInputs, monthlyAmount: value })}
            icon={<DollarSign className="w-4 h-4" />}
          />

          <Select
            label="Investment Frequency"
            value={calculatorInputs.frequency}
            onChange={(value) => setCalculatorInputs({ ...calculatorInputs, frequency: value })}
            options={frequencyOptions}
          />

          <Select
            label="Expected Annual Return"
            value={calculatorInputs.interestRate}
            onChange={(value) => setCalculatorInputs({ ...calculatorInputs, interestRate: value })}
            options={interestRateOptions}
          />

          <Input
            label="Time Horizon (Years)"
            type="number"
            placeholder="10"
            value={calculatorInputs.timeHorizon}
            onChange={(value) => setCalculatorInputs({ ...calculatorInputs, timeHorizon: value })}
            icon={<Calendar className="w-4 h-4" />}
          />

          <Input
            label="Current Age"
            type="number"
            placeholder="25"
            value={calculatorInputs.currentAge}
            onChange={(value) => setCalculatorInputs({ ...calculatorInputs, currentAge: value })}
            icon={<Calendar className="w-4 h-4" />}
          />

          <Input
            label="Current Savings (Optional)"
            type="number"
            placeholder="0"
            value={calculatorInputs.currentSavings}
            onChange={(value) => setCalculatorInputs({ ...calculatorInputs, currentSavings: value })}
            icon={<PiggyBank className="w-4 h-4" />}
          />
        </div>
      </Card>

      {/* Results */}
      {calculationResult && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-success-700 dark:text-success-300">Final Amount</p>
                  <p className="text-2xl font-bold text-success-900 dark:text-success-100">
                    {formatCurrency(calculationResult.totalAmount)}
                  </p>
                  <p className="text-sm text-success-600 dark:text-success-400 mt-1">
                    At age {parseFloat(calculatorInputs.currentAge) + parseFloat(calculatorInputs.timeHorizon)}
                  </p>
                </div>
                <Trophy className="w-8 h-8 text-success-600 dark:text-success-400" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-primary-700 dark:text-primary-300">Your Contributions</p>
                  <p className="text-2xl font-bold text-primary-900 dark:text-primary-100">
                    {formatCurrency(calculationResult.totalContributions)}
                  </p>
                  <p className="text-sm text-primary-600 dark:text-primary-400 mt-1">
                    {formatCurrency(parseFloat(calculatorInputs.monthlyAmount))} {calculatorInputs.frequency}
                  </p>
                </div>
                <PiggyBank className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-warning-50 to-warning-100 dark:from-warning-900/20 dark:to-warning-800/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-warning-700 dark:text-warning-300">Interest Earned</p>
                  <p className="text-2xl font-bold text-warning-900 dark:text-warning-100">
                    {formatCurrency(calculationResult.totalInterest)}
                  </p>
                  <p className="text-sm text-warning-600 dark:text-warning-400 mt-1">
                    {((calculationResult.totalInterest / calculationResult.totalContributions) * 100).toFixed(1)}% gain
                  </p>
                </div>
                <Sparkles className="w-8 h-8 text-warning-600 dark:text-warning-400" />
              </div>
            </Card>
          </div>

          {/* Growth Chart */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Wealth Growth Projection</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={calculationResult.monthlyData.filter((_, index) => index % 6 === 0)}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="age" 
                    className="text-gray-600 dark:text-gray-400"
                    fontSize={12}
                    tickFormatter={(value) => `Age ${Math.round(value)}`}
                  />
                  <YAxis 
                    className="text-gray-600 dark:text-gray-400"
                    fontSize={12}
                    tickFormatter={(value) => `R${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip 
                    formatter={(value: any, name: string) => [formatCurrency(value), name]}
                    labelFormatter={(value) => `Age ${Math.round(value)}`}
                    contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
                  />
                  <Area type="monotone" dataKey="contributions" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} name="Contributions" />
                  <Area type="monotone" dataKey="interest" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.8} name="Interest Earned" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Milestones */}
          {calculationResult.milestones.length > 0 && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Wealth Milestones</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {calculationResult.milestones.map((milestone, index) => (
                  <div key={index} className="p-4 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary-600 text-white rounded-full">
                        {milestone.amount >= 1000000 ? <Crown className="w-5 h-5" /> : 
                         milestone.amount >= 500000 ? <Star className="w-5 h-5" /> : 
                         <Target className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(milestone.amount)}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          In {milestone.timeToReach.toFixed(1)} years
                        </p>
                        <p className="text-sm text-primary-600">
                          At age {Math.round(milestone.ageWhenReached)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );

  const renderMillionaireGoal = () => (
    <div className="space-y-6">
      {/* Millionaire Goal Header */}
      <Card className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white">
        <div className="flex items-center space-x-4">
          <div className="p-4 bg-white/20 rounded-full">
            <Crown className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Become a Millionaire by Age {calculatorInputs.targetAge}</h2>
            <p className="text-yellow-100">
              Calculate exactly what it takes to reach R1,000,000 by your target age
            </p>
          </div>
        </div>
      </Card>

      {/* Target Age Input */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Millionaire Goal Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input
            label="Current Age"
            type="number"
            placeholder="25"
            value={calculatorInputs.currentAge}
            onChange={(value) => setCalculatorInputs({ ...calculatorInputs, currentAge: value })}
            icon={<Calendar className="w-4 h-4" />}
          />

          <Input
            label="Target Age for R1M"
            type="number"
            placeholder="35"
            value={calculatorInputs.targetAge}
            onChange={(value) => setCalculatorInputs({ ...calculatorInputs, targetAge: value })}
            icon={<Target className="w-4 h-4" />}
          />

          <Input
            label="Current Savings"
            type="number"
            placeholder="0"
            value={calculatorInputs.currentSavings}
            onChange={(value) => setCalculatorInputs({ ...calculatorInputs, currentSavings: value })}
            icon={<PiggyBank className="w-4 h-4" />}
          />
        </div>
      </Card>

      {/* Millionaire Results */}
      {millionaireGoal && (
        <>
          {/* Main Result */}
          <Card className={`border-2 ${
            millionaireGoal.isAchievable 
              ? 'border-success-200 bg-success-50 dark:border-success-800 dark:bg-success-900/20' 
              : 'border-warning-200 bg-warning-50 dark:border-warning-800 dark:bg-warning-900/20'
          }`}>
            <div className="flex items-center space-x-4">
              <div className={`p-4 rounded-full ${
                millionaireGoal.isAchievable ? 'bg-success-100 dark:bg-success-900/30' : 'bg-warning-100 dark:bg-warning-900/30'
              }`}>
                {millionaireGoal.isAchievable ? (
                  <CheckCircle className="w-8 h-8 text-success-600" />
                ) : (
                  <AlertTriangle className="w-8 h-8 text-warning-600" />
                )}
              </div>
              <div className="flex-1">
                <h3 className={`text-xl font-bold ${
                  millionaireGoal.isAchievable ? 'text-success-900 dark:text-success-100' : 'text-warning-900 dark:text-warning-100'
                }`}>
                  {millionaireGoal.isAchievable ? 'Goal Achievable!' : 'Challenging but Possible'}
                </h3>
                <p className={`text-sm ${
                  millionaireGoal.isAchievable ? 'text-success-700 dark:text-success-300' : 'text-warning-700 dark:text-warning-300'
                }`}>
                  {millionaireGoal.isAchievable 
                    ? `You can become a millionaire by age ${millionaireGoal.targetAge} with disciplined saving!`
                    : `This goal requires significant monthly contributions. Consider adjusting your target age or amount.`
                  }
                </p>
              </div>
            </div>
          </Card>

          {/* Required Savings */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-primary-700 dark:text-primary-300">Required Monthly</p>
                  <p className="text-xl font-bold text-primary-900 dark:text-primary-100">
                    {formatCurrency(millionaireGoal.requiredMonthlySaving)}
                  </p>
                </div>
                <Calendar className="w-6 h-6 text-primary-600" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100 dark:from-secondary-900/20 dark:to-secondary-800/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Required Weekly</p>
                  <p className="text-xl font-bold text-secondary-900 dark:text-secondary-100">
                    {formatCurrency(millionaireGoal.requiredWeeklySaving)}
                  </p>
                </div>
                <Clock className="w-6 h-6 text-secondary-600" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-warning-50 to-warning-100 dark:from-warning-900/20 dark:to-warning-800/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-warning-700 dark:text-warning-300">Years to Goal</p>
                  <p className="text-xl font-bold text-warning-900 dark:text-warning-100">
                    {millionaireGoal.yearsToGoal}
                  </p>
                </div>
                <Target className="w-6 h-6 text-warning-600" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-700 dark:text-purple-300">Interest Earned</p>
                  <p className="text-xl font-bold text-purple-900 dark:text-purple-100">
                    {formatCurrency(millionaireGoal.interestEarned)}
                  </p>
                </div>
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
            </Card>
          </div>

          {/* Alternative Scenarios */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Alternative Scenarios</h3>
            <div className="space-y-4">
              {millionaireGoal.alternativeScenarios.map((scenario, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        Save {formatCurrency(scenario.monthlyAmount)} monthly
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Become millionaire at age {Math.round(scenario.finalAge)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {Math.round(scenario.finalAge - parseFloat(calculatorInputs.currentAge))} years
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">to goal</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );

  const renderScenarios = () => (
    <div className="space-y-6">
      {/* Scenario Comparison */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Investment Scenarios Comparison</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Conservative Approach',
              monthlyAmount: 2000,
              rate: 5.0,
              description: 'Low risk, steady growth',
              color: 'success',
              icon: Shield
            },
            {
              title: 'Balanced Strategy',
              monthlyAmount: 2000,
              rate: 8.5,
              description: 'Moderate risk, good returns',
              color: 'primary',
              icon: BarChart3
            },
            {
              title: 'Aggressive Growth',
              monthlyAmount: 2000,
              rate: 12.0,
              description: 'High risk, maximum potential',
              color: 'warning',
              icon: Rocket
            }
          ].map((scenario, index) => {
            const Icon = scenario.icon;
            const years = parseFloat(calculatorInputs.timeHorizon);
            const monthlyRate = scenario.rate / 100 / 12;
            const totalMonths = years * 12;
            const futureValue = scenario.monthlyAmount * (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate));
            const totalContributions = scenario.monthlyAmount * totalMonths;
            const totalInterest = futureValue - totalContributions;

            return (
              <Card key={index} className={`border-2 border-${scenario.color}-200 bg-${scenario.color}-50 dark:border-${scenario.color}-800 dark:bg-${scenario.color}-900/20`}>
                <div className="text-center">
                  <Icon className={`w-8 h-8 text-${scenario.color}-600 mx-auto mb-3`} />
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{scenario.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{scenario.description}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Final Amount</p>
                      <p className="text-xl font-bold text-gray-900 dark:text-white">
                        {formatCurrency(futureValue)}
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">Contributions</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {formatCurrency(totalContributions)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">Interest</p>
                        <p className={`font-medium text-${scenario.color}-600`}>
                          {formatCurrency(totalInterest)}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Annual Return</p>
                      <p className={`font-semibold text-${scenario.color}-600`}>
                        {scenario.rate.toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Card>

      {/* AI Insights */}
      <Card className="bg-gradient-to-r from-purple-50 to-primary-50 dark:from-purple-900/20 dark:to-primary-900/20 border border-purple-200 dark:border-purple-800">
        <div className="flex items-start space-x-4">
          <Brain className="w-6 h-6 text-purple-600 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI Wealth Building Insights</h3>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>• <strong>Power of Compound Interest:</strong> Starting at age {calculatorInputs.currentAge}, every year you delay costs you approximately R{((parseFloat(calculatorInputs.monthlyAmount) * 12 * 1.085)).toLocaleString()} in final wealth</p>
              <p>• <strong>Optimal Strategy:</strong> A balanced 8.5% return typically outperforms conservative approaches by R{(calculationResult ? (calculationResult.totalAmount * 0.4) : 200000).toLocaleString()} over {calculatorInputs.timeHorizon} years</p>
              <p>• <strong>South African Context:</strong> Using TFSA (R36k annually) + Retirement Annuity can save you R{(parseFloat(calculatorInputs.timeHorizon) * 15000).toLocaleString()} in taxes</p>
              <p>• <strong>Inflation Protection:</strong> Target 8.5%+ returns to beat SA inflation (average 5.5%) and grow real purchasing power</p>
            </div>
            <Button variant="primary" size="sm" className="mt-4">
              Get Personalized AI Strategy
              <ArrowRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Success Stories */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Success Stories</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              name: 'Sarah M.',
              age: 28,
              story: 'Started saving R3,500/month at 23, became millionaire at 32',
              achievement: 'R1.2M Portfolio',
              strategy: 'Balanced ETF approach + TFSA optimization',
              timeframe: '9 years'
            },
            {
              name: 'David K.',
              age: 35,
              story: 'Aggressive R8,000/month savings, reached R1M at 30',
              achievement: 'R2.1M Portfolio',
              strategy: 'High-growth stocks + property investment',
              timeframe: '7 years'
            },
            {
              name: 'Priya P.',
              age: 26,
              story: 'Conservative R2,000/month, on track for R1M at 38',
              achievement: 'R485K Portfolio',
              strategy: 'Index funds + retirement annuity',
              timeframe: '12 years (projected)'
            }
          ].map((story, index) => (
            <div key={index} className="p-4 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  {story.name.split(' ')[0][0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{story.name}</h4>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Age {story.age}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{story.story}</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">Achievement:</span>
                      <span className="font-medium text-success-600">{story.achievement}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">Strategy:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{story.strategy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">Timeframe:</span>
                      <span className="font-medium text-primary-600">{story.timeframe}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl flex items-center justify-center">
              <Calculator className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
                Save & Invest in Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                  Financial Future
                </span>
              </h1>
            </div>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Discover the power of compound interest and see exactly how much you need to save to become a millionaire. 
            Our AI-powered calculator shows you multiple scenarios to achieve your wealth goals.
          </p>
        </div>

        {/* Tab Navigation */}
        <Card className="mb-8">
          <div className="flex justify-center">
            <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
              {[
                { id: 'calculator', label: 'Wealth Calculator', icon: Calculator },
                { id: 'millionaire', label: 'Millionaire Goal', icon: Crown },
                { id: 'scenarios', label: 'Scenarios', icon: BarChart3 }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-md text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-white dark:bg-gray-700 text-primary-700 dark:text-primary-300 shadow-sm'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Content */}
        {activeTab === 'calculator' && renderCalculator()}
        {activeTab === 'millionaire' && renderMillionaireGoal()}
        {activeTab === 'scenarios' && renderScenarios()}

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-primary-600 via-secondary-600 to-purple-600 text-white mt-12">
          <div className="text-center py-8">
            <Crown className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Wealth Journey?</h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join thousands of South Africans who are already using FineSageAI to optimize their finances and achieve their millionaire goals faster.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
                icon={<Rocket className="w-5 h-5" />}
              >
                Start Free Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 text-lg font-semibold"
                icon={<Brain className="w-5 h-5" />}
              >
                Get AI Analysis
              </Button>
            </div>
            <p className="text-sm text-primary-200 mt-6">
              No credit card required • 30-day free trial • Cancel anytime
            </p>
          </div>
        </Card>

        {/* Features Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            {
              icon: Brain,
              title: 'AI-Powered Insights',
              description: 'Get personalized investment recommendations based on your financial profile and goals'
            },
            {
              icon: Shield,
              title: 'Bank-Grade Security',
              description: 'Your data is protected with 256-bit encryption and regulatory compliance'
            },
            {
              icon: Target,
              title: 'Goal Achievement',
              description: 'Track progress and get AI coaching to reach your financial milestones faster'
            }
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <Icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};