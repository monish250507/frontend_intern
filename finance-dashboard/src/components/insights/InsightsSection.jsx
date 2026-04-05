import { TrendingUp, TrendingDown, Target, Repeat } from 'lucide-react';
import { useInsights } from '../../hooks/useInsights.js';
import { useTransactions } from '../../hooks/useTransactions.js';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Category icons mapping
const categoryIcons = {
  'Food': '🍔',
  'Rent': '🏠',
  'Transport': '🚗',
  'Entertainment': '🎬',
  'Shopping': '🛍️',
  'Health': '💊',
  'Salary': '💰',
  'Freelance': '💼'
};

export const InsightsSection = () => {
  const insights = useInsights();
  const { totalExpenses, totalIncome } = useTransactions();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#13131A] border border-[#1E1E2E] rounded-lg p-3">
          <p className="text-[#F0F0F5] font-medium mb-2" style={{ fontFamily: 'DM Sans' }}>
            {label}
          </p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 mb-1">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-[#6B6B80]" style={{ fontFamily: 'DM Sans' }}>
                {entry.name}:
              </span>
              <span 
                className="text-sm font-medium"
                style={{ 
                  fontFamily: 'JetBrains Mono',
                  color: entry.color 
                }}
              >
                {formatCurrency(entry.value)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const monthlyComparisonData = [
    {
      name: 'Last Month',
      expenses: totalExpenses * 0.9, // Mock calculation
      income: totalIncome * 0.9
    },
    {
      name: 'This Month',
      expenses: totalExpenses,
      income: totalIncome
    }
  ];

  const savingsRatePercentage = Math.round(insights.savingsRate);
  const savingsRateDegrees = (savingsRatePercentage / 100) * 360;

  const topCategoryPercentage = totalExpenses > 0 
    ? Math.round((insights.highestSpendingCategory.amount / totalExpenses) * 100)
    : 0;

  const mostFrequentPercentage = insights.mostFrequentCategory.count > 0
    ? Math.round((insights.mostFrequentCategory.count / 50) * 100) // Assuming 50 total transactions
    : 0;

  return (
    <div className="space-y-8">
      {/* 2x2 Grid of Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Card 1 - Top Spending Category */}
        <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#F0F0F5]" style={{ fontFamily: 'DM Sans' }}>
              Top Spending Category
            </h3>
            <span className="text-2xl">
              {categoryIcons[insights.highestSpendingCategory.name] || '📊'}
            </span>
          </div>
          
          <div className="mb-4">
            <p className="text-2xl font-bold text-[#FF4F6D]" style={{ fontFamily: 'DM Sans' }}>
              {insights.highestSpendingCategory.name}
            </p>
            <p className="text-lg text-[#6B6B80]" style={{ fontFamily: 'JetBrains Mono' }}>
              {formatCurrency(insights.highestSpendingCategory.amount)}
            </p>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-[#1E1E2E] rounded-full h-2">
            <div 
              className="bg-[#FF4F6D] h-2 rounded-full transition-all duration-500"
              style={{ width: `${topCategoryPercentage}%` }}
            />
          </div>
          <p className="text-xs text-[#6B6B80] mt-1" style={{ fontFamily: 'DM Sans' }}>
            {topCategoryPercentage}% of total expenses
          </p>
        </div>

        {/* Card 2 - Monthly Comparison */}
        <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-[#F0F0F5] mb-4" style={{ fontFamily: 'DM Sans' }}>
            Monthly Comparison
          </h3>
          
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-[#6B6B80]" style={{ fontFamily: 'DM Sans' }}>
                This Month
              </p>
              <p className="text-xl font-bold text-[#F0F0F5]" style={{ fontFamily: 'JetBrains Mono' }}>
                {formatCurrency(totalExpenses)}
              </p>
            </div>
            
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end mb-1">
                {insights.monthlyComparison.percentChange < 0 ? (
                  <TrendingDown size={16} className="text-[#00D4AA]" />
                ) : (
                  <TrendingUp size={16} className="text-[#FF4F6D]" />
                )}
                <span className={`text-sm font-medium ${
                  insights.monthlyComparison.percentChange < 0 ? 'text-[#00D4AA]' : 'text-[#FF4F6D]'
                }`} style={{ fontFamily: 'DM Sans' }}>
                  {Math.abs(insights.monthlyComparison.percentChange).toFixed(1)}%
                </span>
              </div>
              <p className="text-xs text-[#6B6B80]" style={{ fontFamily: 'DM Sans' }}>
                vs last month
              </p>
            </div>
          </div>
          
          {/* Mini Bar Chart */}
          <div className="h-20">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                <XAxis 
                  dataKey="name" 
                  stroke="#6B6B80"
                  style={{ fontFamily: 'DM Sans', fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6B6B80"
                  hide
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="expenses" 
                  fill="#FF4F6D"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Card 3 - Savings Rate */}
        <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#F0F0F5]" style={{ fontFamily: 'DM Sans' }}>
              Savings Rate
            </h3>
            <Target size={20} className="text-[#00D4AA]" />
          </div>
          
          <div className="flex items-center gap-4 mb-4">
            {/* Circular Progress */}
            <div className="relative w-20 h-20">
              <div 
                className="absolute inset-0 rounded-full"
                style={{
                  background: `conic-gradient(#00D4AA ${savingsRateDegrees}deg, #1E1E2E ${savingsRateDegrees}deg)`
                }}
              />
              <div className="absolute inset-2 bg-[#13131A] rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-[#00D4AA]" style={{ fontFamily: 'JetBrains Mono' }}>
                  {savingsRatePercentage}%
                </span>
              </div>
            </div>
            
            <div>
              <p className="text-sm text-[#6B6B80]" style={{ fontFamily: 'DM Sans' }}>
                of income saved this month
              </p>
            </div>
          </div>
        </div>

        {/* Card 4 - Most Frequent Category */}
        <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#F0F0F5]" style={{ fontFamily: 'DM Sans' }}>
              Most Frequent Category
            </h3>
            <Repeat size={20} className="text-[#8884d8]" />
          </div>
          
          <div className="mb-4">
            <p className="text-xl font-bold text-[#F0F0F5]" style={{ fontFamily: 'DM Sans' }}>
              {insights.mostFrequentCategory.name}
            </p>
            <p className="text-sm text-[#6B6B80]" style={{ fontFamily: 'DM Sans' }}>
              {insights.mostFrequentCategory.count} transactions
            </p>
          </div>
          
          {/* Frequency Bar */}
          <div className="w-full bg-[#1E1E2E] rounded-full h-2">
            <div 
              className="bg-[#8884d8] h-2 rounded-full transition-all duration-500"
              style={{ width: `${mostFrequentPercentage}%` }}
            />
          </div>
          <p className="text-xs text-[#6B6B80] mt-1" style={{ fontFamily: 'DM Sans' }}>
            {mostFrequentPercentage}% of all transactions
          </p>
        </div>
      </div>

      {/* Monthly Income vs Expenses Chart */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-[#F0F0F5] mb-6" style={{ fontFamily: 'DM Sans' }}>
          Monthly Income vs Expenses
        </h3>
        
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={insights.monthlyChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
              <XAxis 
                dataKey="month" 
                stroke="#6B6B80"
                style={{ fontFamily: 'DM Sans' }}
              />
              <YAxis 
                stroke="#6B6B80"
                style={{ fontFamily: 'JetBrains Mono' }}
                tickFormatter={formatCurrency}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="income" 
                fill="#00D4AA" 
                name="Income"
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="expenses" 
                fill="#FF4F6D" 
                name="Expenses"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
