import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { mockTransactions } from '../data/mockData.js'

const useStore = create(
  persist(
    (set, get) => ({
      // State
      transactions: mockTransactions,
      role: 'viewer',
      darkMode: true,
      filters: {
        search: '',
        category: 'all',
        type: 'all',
        sortBy: 'date',
        sortOrder: 'desc',
        dateFrom: '',
        dateTo: '',
        groupByDate: false
      },

      // Actions
      setRole: (role) => set({ role }),
      setDarkMode: (val) => set({ darkMode: val }),
      setFilter: (key, value) => set((state) => ({
        filters: { ...state.filters, [key]: value }
      })),
      resetFilters: () => set({
        filters: {
          search: '',
          category: 'all',
          type: 'all',
          sortBy: 'date',
          sortOrder: 'desc',
          dateFrom: '',
          dateTo: '',
          groupByDate: false
        }
      }),
      addTransaction: (transaction) => set((state) => ({
        transactions: [
          { ...transaction, id: 'txn_' + Date.now() },
          ...state.transactions
        ]
      })),
      editTransaction: (id, updatedFields) => set((state) => ({
        transactions: state.transactions.map((t) =>
          t.id === id ? { ...t, ...updatedFields } : t
        )
      })),
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id)
      })),
    }),
    { name: 'finance-dashboard' }
  )
)

export default useStore
