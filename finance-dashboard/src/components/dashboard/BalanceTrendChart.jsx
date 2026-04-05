import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useInsights } from "../../hooks/useInsights"

export default function BalanceTrendChart() {
  const { monthlyChartData } = useInsights()

  return (
    <div style={{
      backgroundColor: '#13131A', border: '1px solid #1E1E2E',
      borderRadius: '16px', padding: '24px'
    }}>
      <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#F0F0F5', marginBottom: '20px' }}>
        Balance Trend
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={monthlyChartData}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00D4AA" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00D4AA" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FF4F6D" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#FF4F6D" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
          <XAxis dataKey="month" stroke="#6B6B80" tick={{ fill: '#6B6B80', fontSize: 12 }} />
          <YAxis stroke="#6B6B80" tick={{ fill: '#6B6B80', fontSize: 12 }} 
            tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
          <Tooltip
            contentStyle={{ backgroundColor: '#13131A', border: '1px solid #1E1E2E', borderRadius: '8px' }}
            labelStyle={{ color: '#F0F0F5' }}
            formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, '']}
          />
          <Area type="monotone" dataKey="income" stroke="#00D4AA" 
            strokeWidth={2} fill="url(#incomeGrad)" name="Income" />
          <Area type="monotone" dataKey="expenses" stroke="#FF4F6D" 
            strokeWidth={2} fill="url(#expenseGrad)" name="Expenses" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
