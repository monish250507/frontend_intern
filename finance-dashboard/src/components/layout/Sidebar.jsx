import { NavLink, useNavigate } from "react-router-dom"
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Wallet } from "lucide-react"
import useStore from "../../store/useStore"

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/transactions", icon: ArrowLeftRight, label: "Transactions" },
  { to: "/insights", icon: Lightbulb, label: "Insights" },
]

export default function Sidebar() {
  const { role, setRole } = useStore()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px 16px' }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px', padding: '0 8px' }}>
        <div style={{ 
          width: '36px', height: '36px', borderRadius: '10px',
          background: 'linear-gradient(135deg, #00D4AA, #0099FF)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <Wallet size={18} color="white" />
        </div>
        <span style={{ fontSize: '20px', fontWeight: '700', color: '#F0F0F5' }}>FinTrack</span>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === "/"} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '10px 12px', borderRadius: '10px', textDecoration: 'none',
            fontSize: '14px', fontWeight: '500',
            color: isActive ? '#00D4AA' : '#6B6B80',
            backgroundColor: isActive ? 'rgba(0, 212, 170, 0.1)' : 'transparent',
            transition: 'all 0.2s ease',
            border: isActive ? '1px solid rgba(0, 212, 170, 0.2)' : '1px solid transparent'
          })}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Role Switcher */}
      <div style={{ borderTop: '1px solid #1E1E2E', paddingTop: '16px' }}>
        <p style={{ fontSize: '11px', color: '#6B6B80', marginBottom: '8px', 
          textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0 4px' }}>
          Role
        </p>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            width: '100%', padding: '8px 12px', borderRadius: '8px',
            backgroundColor: '#1E1E2E', color: '#F0F0F5',
            border: '1px solid #2E2E3E', fontSize: '14px', cursor: 'pointer',
            outline: 'none'
          }}
        >
          <option value="viewer">👁 Viewer</option>
          <option value="admin">⚡ Admin</option>
        </select>
      </div>
    </div>
  )
}
