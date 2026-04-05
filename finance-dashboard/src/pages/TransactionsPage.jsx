import { TransactionFilters } from '../components/transactions/TransactionFilters.jsx';
import { TransactionTable } from '../components/transactions/TransactionTable.jsx';
import { useTransactions } from '../hooks/useTransactions.js';

export default function TransactionsPage() {
  const { filteredTransactions } = useTransactions();

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#F0F0F5] mb-2" style={{ fontFamily: 'DM Sans' }}>
          Transactions
        </h1>
        <p className="text-[#6B6B80]" style={{ fontFamily: 'DM Sans' }}>
          Manage and track all your financial transactions
        </p>
      </div>

      {/* Transaction Count Badge */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-[#6B6B80]" style={{ fontFamily: 'DM Sans' }}>
          Showing
        </span>
        <span className="px-3 py-1 bg-[#00D4AA]/20 text-[#00D4AA] rounded-full text-sm font-medium" style={{ fontFamily: 'DM Sans' }}>
          {filteredTransactions.length} transactions
        </span>
      </div>

      {/* Filters */}
      <TransactionFilters />

      {/* Table */}
      <TransactionTable />
    </div>
  );
};
