import { Plus, FileSearch, Receipt } from 'lucide-react';
import { useTransactions } from '../../hooks/useTransactions.js';
import useStore from '../../store/useStore.js';
import { TransactionRow } from './TransactionRow.jsx';
import { AddEditTransactionModal } from './AddEditTransactionModal.jsx';
import { useState, useEffect } from 'react';

export const TransactionTable = () => {
  const { filteredTransactions } = useTransactions();
  const { role, setFilter, filters } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSort = (sortBy) => {
    // Toggle sort order if same field, otherwise default to desc
    const newSortOrder = filters.sortBy === sortBy 
      ? (filters.sortOrder === 'desc' ? 'asc' : 'desc')
      : 'desc';
    
    setFilter('sortBy', sortBy);
    setFilter('sortOrder', newSortOrder);
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const handleResetFilters = () => {
    setFilter('search', '');
    setFilter('category', 'all');
    setFilter('type', 'all');
  };

  if (filteredTransactions.length === 0) {
    return (
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-12 text-center">
        <Receipt size={48} className="mx-auto text-[#6B6B80] mb-4" />
        <h3 className="text-xl font-semibold text-[#F0F0F5] mb-2" style={{ fontFamily: 'DM Sans' }}>
          No transactions found
        </h3>
        <p className="text-[#6B6B80] mb-4" style={{ fontFamily: 'DM Sans' }}>
          Try adjusting your filters or add a new transaction to get started.
        </p>
        <button
          onClick={handleResetFilters}
          className="px-4 py-2 bg-[#00D4AA] text-[#0A0A0F] rounded-lg hover:bg-[#00D4AA]/80 transition-colors font-medium"
          style={{ fontFamily: 'DM Sans' }}
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Table Header with Add Button */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-[#F0F0F5]" style={{ fontFamily: 'DM Sans' }}>
              Transactions
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[#6B6B80]" style={{ fontFamily: 'DM Sans' }}>
                Total:
              </span>
              <span className="px-2 py-1 bg-[#00D4AA]/20 text-[#00D4AA] rounded-full text-sm font-medium" style={{ fontFamily: 'DM Sans' }}>
                {filteredTransactions.length}
              </span>
            </div>
          </div>
          
          {role === 'admin' && (
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 px-4 py-2 bg-[#00D4AA] text-[#0A0A0F] rounded-lg
                       hover:bg-[#00D4AA]/80 transition-colors font-medium"
              style={{ fontFamily: 'DM Sans' }}
            >
              <Plus size={18} />
              Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1E1E2E] bg-[#1E1E2E]/30">
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('date')}
                    className="flex items-center gap-2 text-[#F0F0F5] font-medium hover:text-[#00D4AA] 
                             transition-colors"
                    style={{ fontFamily: 'DM Sans' }}
                  >
                    Date
                    {filters.sortBy === 'date' && (
                      <span className="text-xs">
                        {filters.sortOrder === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </button>
                </th>
                
                <th className={`px-6 py-4 text-left ${isMobile ? 'hidden' : ''}`}>
                  <span className="text-[#F0F0F5] font-medium" style={{ fontFamily: 'DM Sans' }}>
                    Category
                  </span>
                </th>
                
                <th className={`px-6 py-4 text-left ${isMobile ? 'hidden' : ''}`}>
                  <span className="text-[#F0F0F5] font-medium" style={{ fontFamily: 'DM Sans' }}>
                    Description
                  </span>
                </th>
                
                <th className="px-6 py-4 text-left">
                  <span className="text-[#F0F0F5] font-medium" style={{ fontFamily: 'DM Sans' }}>
                    Type
                  </span>
                </th>
                
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('amount')}
                    className="flex items-center gap-2 text-[#F0F0F5] font-medium hover:text-[#00D4AA] 
                             transition-colors"
                    style={{ fontFamily: 'DM Sans' }}
                  >
                    Amount
                    {filters.sortBy === 'amount' && (
                      <span className="text-xs">
                        {filters.sortOrder === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </button>
                </th>
                
                {role === 'admin' && (
                  <th className="px-6 py-4 text-left">
                    <span className="text-[#F0F0F5] font-medium" style={{ fontFamily: 'DM Sans' }}>
                      Actions
                    </span>
                  </th>
                )}
              </tr>
            </thead>
            
            <tbody>
              {filteredTransactions.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                  onEdit={handleEdit}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {role === 'admin' && (
        <AddEditTransactionModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          transaction={editingTransaction}
        />
      )}
    </>
  );
};
