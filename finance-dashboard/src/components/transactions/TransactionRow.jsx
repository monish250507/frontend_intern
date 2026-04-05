import { Edit, Trash2 } from 'lucide-react';
import useStore from '../../store/useStore.js';
import { format } from 'date-fns';
import { useState } from 'react';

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

// Category colors mapping
const categoryColors = {
  'Food': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  'Rent': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'Transport': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'Entertainment': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'Shopping': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  'Health': 'bg-green-500/20 text-green-400 border-green-500/30',
  'Salary': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'Freelance': 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
};

export const TransactionRow = ({ transaction, onEdit }) => {
  const { role, deleteTransaction } = useStore();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    deleteTransaction(transaction.id);
    setShowDeleteConfirm(false);
  };

  const formatCurrency = (amount, isIncome) => {
    const prefix = isIncome ? '+' : '−';
    const color = isIncome ? 'text-[#00D4AA]' : 'text-[#FF4F6D]';
    
    return (
      <span className={`font-medium ${color}`} style={{ fontFamily: 'JetBrains Mono' }}>
        {prefix}₹{amount.toLocaleString('en-IN')}
      </span>
    );
  };

  return (
    <tr className="border-b border-[#1E1E2E] hover:bg-[#1E1E2E]/50 transition-colors">
      {/* Date */}
      <td className="px-6 py-4 text-[#F0F0F5]" style={{ fontFamily: 'DM Sans' }}>
        {format(new Date(transaction.date), 'dd MMM yyyy')}
      </td>

      {/* Category */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className={`
            px-2 py-1 rounded-full text-xs font-medium border flex items-center gap-1
            ${categoryColors[transaction.category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}
          `} style={{ fontFamily: 'DM Sans' }}>
            <span>{categoryIcons[transaction.category] || '📊'}</span>
            {transaction.category}
          </div>
        </div>
      </td>

      {/* Description */}
      <td className="px-6 py-4 text-[#F0F0F5]" style={{ fontFamily: 'DM Sans' }}>
        {transaction.description}
      </td>

      {/* Type */}
      <td className="px-6 py-4">
        <div className={`
          px-2 py-1 rounded-full text-xs font-medium border
          ${transaction.type === 'income' 
            ? 'bg-[#00D4AA]/20 text-[#00D4AA] border-[#00D4AA]/30'
            : 'bg-[#FF4F6D]/20 text-[#FF4F6D] border-[#FF4F6D]/30'
          }
        `} style={{ fontFamily: 'DM Sans' }}>
          {transaction.type === 'income' ? 'Income' : 'Expense'}
        </div>
      </td>

      {/* Amount */}
      <td className="px-6 py-4">
        {formatCurrency(transaction.amount, transaction.type === 'income')}
      </td>

      {/* Actions - Admin only */}
      {role === 'admin' && (
        <td className="px-6 py-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(transaction)}
              className="p-2 text-[#6B6B80] hover:text-[#00D4AA] hover:bg-[#00D4AA]/10 
                       rounded-lg transition-all duration-200"
              title="Edit transaction"
            >
              <Edit size={16} />
            </button>
            
            <div className="relative">
              <button
                onClick={() => setShowDeleteConfirm(!showDeleteConfirm)}
                className="p-2 text-[#6B6B80] hover:text-[#FF4F6D] hover:bg-[#FF4F6D]/10 
                         rounded-lg transition-all duration-200"
                title="Delete transaction"
              >
                <Trash2 size={16} />
              </button>
              
              {/* Delete Confirmation */}
              {showDeleteConfirm && (
                <div className="absolute right-0 top-full mt-2 z-10 bg-[#13131A] border border-[#1E1E2E] 
                            rounded-lg p-3 shadow-lg min-w-[200px]">
                  <p className="text-[#F0F0F5] text-sm mb-3" style={{ fontFamily: 'DM Sans' }}>
                    Are you sure you want to delete this transaction?
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={handleDelete}
                      className="px-3 py-1 bg-[#FF4F6D] text-white rounded text-sm 
                               hover:bg-[#FF4F6D]/80 transition-colors"
                      style={{ fontFamily: 'DM Sans' }}
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="px-3 py-1 bg-[#1E1E2E] text-[#F0F0F5] rounded text-sm 
                               hover:bg-[#1E1E2E]/80 transition-colors"
                      style={{ fontFamily: 'DM Sans' }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </td>
      )}
    </tr>
  );
};
