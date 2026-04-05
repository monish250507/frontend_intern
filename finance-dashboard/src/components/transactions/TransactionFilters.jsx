import { Search, ArrowUpDown, RotateCcw } from 'lucide-react';
import useStore from '../../store/useStore.js';
import { categories } from '../../data/mockData.js';
import { useState, useEffect } from 'react';

export const TransactionFilters = () => {
  const { filters, setFilter, resetFilters } = useStore();
  const [sortOrder, setSortOrder] = useState(filters.sortOrder);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const hasActiveFilters = filters.search || filters.category !== 'all' || filters.type !== 'all';

  const handleSortOrderToggle = () => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    setSortOrder(newOrder);
    setFilter('sortOrder', newOrder);
  };

  const handleReset = () => {
    resetFilters();
    setSortOrder('desc');
  };

  return (
    <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6 mb-6">
      <div className={`grid gap-4 items-center ${isMobile ? 'grid-cols-2' : 'flex flex-wrap'}`}>
        {/* Search Input */}
        <div className={`relative ${isMobile ? 'col-span-2' : 'flex-1 min-w-[200px]'}`}>
          <Search 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6B6B80]"
          />
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilter('search', e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg
                     text-[#F0F0F5] placeholder-[#6B6B80] focus:outline-none focus:ring-2 
                     focus:ring-[#00D4AA]/50 transition-all duration-200"
            style={{ fontFamily: 'DM Sans' }}
          />
        </div>

        {/* Category Dropdown */}
        <select
          value={filters.category}
          onChange={(e) => setFilter('category', e.target.value)}
          className="px-4 py-2 bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg
                   text-[#F0F0F5] focus:outline-none focus:ring-2 focus:ring-[#00D4AA]/50
                   transition-all duration-200 min-w-[150px]"
          style={{ fontFamily: 'DM Sans' }}
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        {/* Type Dropdown */}
        <select
          value={filters.type}
          onChange={(e) => setFilter('type', e.target.value)}
          className="px-4 py-2 bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg
                   text-[#F0F0F5] focus:outline-none focus:ring-2 focus:ring-[#00D4AA]/50
                   transition-all duration-200 min-w-[120px]"
          style={{ fontFamily: 'DM Sans' }}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Sort By Dropdown */}
        <select
          value={filters.sortBy}
          onChange={(e) => setFilter('sortBy', e.target.value)}
          className="px-4 py-2 bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg
                   text-[#F0F0F5] focus:outline-none focus:ring-2 focus:ring-[#00D4AA]/50
                   transition-all duration-200 min-w-[120px]"
          style={{ fontFamily: 'DM Sans' }}
        >
          <option value="date">Date</option>
          <option value="amount">Amount</option>
          <option value="description">Description</option>
        </select>

        {/* Sort Order Toggle */}
        <button
          onClick={handleSortOrderToggle}
          className="p-2 bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg
                   text-[#6B6B80] hover:text-[#F0F0F5] hover:bg-[#1E1E2E]
                   transition-all duration-200"
          title={`Sort ${sortOrder === 'asc' ? 'Ascending' : 'Descending'}`}
        >
          <ArrowUpDown size={18} className={`transform ${sortOrder === 'asc' ? 'rotate-180' : ''}`} />
        </button>

        {/* Reset Filters Button */}
        {hasActiveFilters && (
          <button
            onClick={handleReset}
            className={`flex items-center gap-2 px-4 py-2 bg-[#FF4F6D]/20 border border-[#FF4F6D]/30 
                     text-[#FF4F6D] rounded-lg hover:bg-[#FF4F6D]/30 transition-all duration-200
                     ${isMobile ? 'col-span-2' : ''}`}
            style={{ fontFamily: 'DM Sans' }}
          >
            <RotateCcw size={16} />
            Reset Filters
          </button>
        )}
      </div>
    </div>
  );
};
