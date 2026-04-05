import { TrendingUp, ArrowDownLeft, ArrowUpRight } from "lucide-react"
import { useTransactions } from "../../hooks/useTransactions"

function StatCard({ title, value, icon: Icon, color, borderColor }) {
  const formatted = "₹" + Math.abs(value).toLocaleString('en-IN')
  
  return (
    <div style={{
      backgroundColor: '#13131A',
      border: `1px solid ${borderColor || '#1E1E2E'}`,
      borderTop: `3px solid ${color}`,
      borderRadius: '16px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      cursor: 'default'
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-4px)'
      e.currentTarget.style.boxShadow = `0 8px 32px ${color}22` 
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = 'none'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '13px', color: '#6B6B80', fontWeight: '500' }}>{title}</span>
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          backgroundColor: `${color}18`,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <Icon size={18} color={color} />
        </div>
      </div>
      <div style={{
        fontSize: '28px', fontWeight: '700',
        fontFamily: 'JetBrains Mono, monospace',
        color: color
      }}>
        {formatted}
      </div>
    </div>
  )
}

export default function SummaryCards() {
  const { totalIncome, totalExpenses, totalBalance } = useTransactions()
  
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '20px',
      marginBottom: '28px'
    }}>
      <StatCard title="Total Balance" value={totalBalance} 
        icon={TrendingUp} color="#00D4AA" />
      <StatCard title="Total Income" value={totalIncome} 
        icon={ArrowDownLeft} color="#00D4AA" />
      <StatCard title="Total Expenses" value={totalExpenses} 
        icon={ArrowUpRight} color="#FF4F6D" />
    </div>
  )
}
