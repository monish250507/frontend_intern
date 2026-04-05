import SummaryCards from "../components/dashboard/SummaryCards"
import BalanceTrendChart from "../components/dashboard/BalanceTrendChart"
import SpendingBreakdownChart from "../components/dashboard/SpendingBreakdownChart"

export default function DashboardPage() {
  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#F0F0F5' }}>Dashboard</h1>
        <p style={{ color: '#6B6B80', marginTop: '4px', fontSize: '14px' }}>
          Your financial overview at a glance
        </p>
      </div>
      <SummaryCards />
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', 
        gap: '20px' 
      }}>
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>
    </div>
  )
}
