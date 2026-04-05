import useStore from '../store/useStore.js';
import { useMemo } from 'react';
import { format, parseISO } from 'date-fns';

export const useInsights = () => {
  const transactions = useStore((state) => state.transactions);

  const insights = useMemo(() => {
    // Calculate highest spending category
    const expensesByCategory = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    const highestSpendingCategory = Object.entries(expensesByCategory)
      .sort(([, a], [, b]) => b - a)[0] || ['Rent', 0];

    // Calculate most frequent category
    const categoryCounts = transactions
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + 1;
        return acc;
      }, {});

    const mostFrequentCategory = Object.entries(categoryCounts)
      .sort(([, a], [, b]) => b - a)[0] || ['Food', 0];

    // Calculate monthly comparison
    const currentDate = new Date();
    const currentMonth = format(currentDate, 'MMM yyyy');
    const lastMonth = format(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1), 'MMM yyyy');

    const currentMonthTransactions = transactions.filter((t) => {
      const transactionDate = parseISO(t.date);
      return format(transactionDate, 'MMM yyyy') === currentMonth;
    });

    const lastMonthTransactions = transactions.filter((t) => {
      const transactionDate = parseISO(t.date);
      return format(transactionDate, 'MMM yyyy') === lastMonth;
    });

    const currentMonthBalance = currentMonthTransactions.reduce((sum, t) => 
      t.type === 'income' ? sum + t.amount : sum - t.amount, 0
    );

    const lastMonthBalance = lastMonthTransactions.reduce((sum, t) => 
      t.type === 'income' ? sum + t.amount : sum - t.amount, 0
    );

    const percentChange = lastMonthBalance !== 0 
      ? ((currentMonthBalance - lastMonthBalance) / Math.abs(lastMonthBalance)) * 100
      : 0;

    // Calculate savings rate
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    // Generate monthly chart data
    const monthlyData = transactions.reduce((acc, t) => {
      const month = format(parseISO(t.date), 'MMM yyyy');
      if (!acc[month]) {
        acc[month] = { month, income: 0, expenses: 0 };
      }
      
      if (t.type === 'income') {
        acc[month].income += t.amount;
      } else {
        acc[month].expenses += t.amount;
      }
      
      return acc;
    }, {});

    const monthlyChartData = Object.values(monthlyData)
      .map((data) => ({
        ...data,
        balance: data.income - data.expenses
      }))
      .sort((a, b) => {
        const dateA = new Date(a.month);
        const dateB = new Date(b.month);
        return dateA - dateB;
      });

    // Generate category chart data for expenses
    const categoryChartData = Object.entries(expensesByCategory)
      .map(([name, value]) => ({
        name,
        value,
        fill: getColorForCategory(name)
      }))
      .sort((a, b) => b.value - a.value);

    return {
      highestSpendingCategory: {
        name: highestSpendingCategory[0],
        amount: highestSpendingCategory[1]
      },
      monthlyComparison: {
        currentMonth,
        lastMonth,
        percentChange
      },
      savingsRate,
      mostFrequentCategory: {
        name: mostFrequentCategory[0],
        count: mostFrequentCategory[1]
      },
      monthlyChartData,
      categoryChartData
    };
  }, [transactions]);

  return insights;
};

// Helper function to assign colors to categories
function getColorForCategory(category) {
  const colors = {
    'Food': '#8884d8',
    'Rent': '#82ca9d', 
    'Transport': '#ffc658',
    'Entertainment': '#ff7c7c',
    'Shopping': '#8dd1e1',
    'Health': '#d084d0',
    'Salary': '#82ca9d',
    'Freelance': '#8884d8'
  };
  return colors[category] || '#8884d8';
}
