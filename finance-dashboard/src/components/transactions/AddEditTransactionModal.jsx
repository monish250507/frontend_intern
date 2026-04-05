import { X, Plus } from 'lucide-react';
import useStore from '../../store/useStore.js';
import { categories } from '../../data/mockData.js';
import { useState, useEffect } from 'react';

export const AddEditTransactionModal = ({ isOpen, onClose, transaction = null }) => {
  const { addTransaction, editTransaction } = useStore();
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food',
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  });
  const [errors, setErrors] = useState({});

  const isEditing = !!transaction;

  useEffect(() => {
    if (transaction) {
      setFormData({
        description: transaction.description,
        amount: transaction.amount.toString(),
        category: transaction.category,
        type: transaction.type,
        date: transaction.date
      });
    }
  }, [transaction]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const transactionData = {
      description: formData.description.trim(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      type: formData.type,
      date: formData.date
    };

    if (isEditing) {
      editTransaction(transaction.id, transactionData);
    } else {
      addTransaction(transactionData);
    }

    handleClose();
  };

  const handleClose = () => {
    setFormData({
      description: '',
      amount: '',
      category: 'Food',
      type: 'expense',
      date: new Date().toISOString().split('T')[0]
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6 w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-[#F0F0F5]" style={{ fontFamily: 'DM Sans' }}>
            {isEditing ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 text-[#6B6B80] hover:text-[#F0F0F5] hover:bg-[#1E1E2E] 
                     rounded-lg transition-all duration-200"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-[#F0F0F5] mb-2" style={{ fontFamily: 'DM Sans' }}>
              Description
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg
                       text-[#F0F0F5] focus:outline-none focus:ring-2 focus:ring-[#00D4AA]/50
                       transition-all duration-200"
              style={{ fontFamily: 'DM Sans' }}
              placeholder="Enter description"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-[#FF4F6D]" style={{ fontFamily: 'DM Sans' }}>
                {errors.description}
              </p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-[#F0F0F5] mb-2" style={{ fontFamily: 'DM Sans' }}>
              Amount (₹)
            </label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="w-full px-4 py-2 bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg
                       text-[#F0F0F5] focus:outline-none focus:ring-2 focus:ring-[#00D4AA]/50
                       transition-all duration-200"
              style={{ fontFamily: 'JetBrains Mono' }}
              placeholder="0.00"
              step="0.01"
              min="0"
            />
            {errors.amount && (
              <p className="mt-1 text-sm text-[#FF4F6D]" style={{ fontFamily: 'DM Sans' }}>
                {errors.amount}
              </p>
            )}
          </div>

          {/* Category and Type Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-[#F0F0F5] mb-2" style={{ fontFamily: 'DM Sans' }}>
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg
                         text-[#F0F0F5] focus:outline-none focus:ring-2 focus:ring-[#00D4AA]/50
                         transition-all duration-200"
                style={{ fontFamily: 'DM Sans' }}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium text-[#F0F0F5] mb-2" style={{ fontFamily: 'DM Sans' }}>
                Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2 bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg
                         text-[#F0F0F5] focus:outline-none focus:ring-2 focus:ring-[#00D4AA]/50
                         transition-all duration-200"
                style={{ fontFamily: 'DM Sans' }}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-[#F0F0F5] mb-2" style={{ fontFamily: 'DM Sans' }}>
              Date
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2 bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg
                       text-[#F0F0F5] focus:outline-none focus:ring-2 focus:ring-[#00D4AA]/50
                       transition-all duration-200"
              style={{ fontFamily: 'DM Sans' }}
            />
            {errors.date && (
              <p className="mt-1 text-sm text-[#FF4F6D]" style={{ fontFamily: 'DM Sans' }}>
                {errors.date}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 bg-[#1E1E2E] text-[#F0F0F5] rounded-lg
                       hover:bg-[#1E1E2E]/80 transition-colors"
              style={{ fontFamily: 'DM Sans' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-[#00D4AA] text-[#0A0A0F] rounded-lg
                       hover:bg-[#00D4AA]/80 transition-colors font-medium
                       flex items-center justify-center gap-2"
              style={{ fontFamily: 'DM Sans' }}
            >
              <Plus size={18} />
              {isEditing ? 'Update' : 'Add'} Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
