import SummaryCards from './SummaryCards.jsx';
import BalanceTrendChart from './BalanceTrendChart.jsx';
import SpendingBreakdownChart from './SpendingBreakdownChart.jsx';
import { SkeletonCard } from '../ui/SkeletonCard.jsx';
import { useState, useEffect } from 'react';

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading for 800ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  return (
    <div>
      {/* Summary Cards */}
      <SummaryCards />
      
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Balance Trend Chart - Full width on mobile, takes 2 columns on desktop */}
        <div className="lg:col-span-2">
          <BalanceTrendChart />
        </div>
        
        {/* Spending Breakdown Chart */}
        <div className="lg:col-span-1">
          <SpendingBreakdownChart />
        </div>
      </div>
    </div>
  );
}
