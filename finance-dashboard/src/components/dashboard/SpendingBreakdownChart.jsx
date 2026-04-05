import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { useInsights } from "../../hooks/useInsights"

const COLORS = ['#00D4AA','#FF4F6D','#FFB547','#7C6FFF','#FF6B6B','#4ECDC4','#45B7D1','#96CEB4']

export default function SpendingBreakdownChart() {
  const { categoryChartData } = useInsights()

  return (
    <div style={{
      backgroundColor: '#13131A', border: '1px solid #1E1E2E',
      borderRadius: '16px', padding: '24px'
    }}>
      <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#F0F0F5', marginBottom: '20px' }}>
        Spending by Category
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={categoryChartData} cx="50%" cy="50%"
            innerRadius={60} outerRadius={100}
            dataKey="value" nameKey="name"
            animationBegin={0} animationDuration={1200}>
            {categoryChartData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: '#13131A', border: '1px solid #1E1E2E', borderRadius: '8px' }}
            formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, '']}
          />
          <Legend 
            formatter={(value) => <span style={{ color: '#6B6B80', fontSize: '12px' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
