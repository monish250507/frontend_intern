import { Sun, Moon, Menu } from "lucide-react"
import { useLocation } from "react-router-dom"
import useStore from "../../store/useStore"

const pageTitles = { "/": "Dashboard", "/transactions": "Transactions", "/insights": "Insights" }

export default function Navbar({ onMenuClick }) {
  const { darkMode, setDarkMode, role } = useStore()
  const location = useLocation()

  return (
    <div style={{
      height: '64px', backgroundColor: '#0D0D14',
      borderBottom: '1px solid #1E1E2E',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px', position: 'sticky', top: 0, zIndex: 10
    }}>
      <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#F0F0F5' }}>
        {pageTitles[location.pathname] || "FinTrack"}
      </h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button onClick={() => setDarkMode(!darkMode)} style={{
          background: '#1E1E2E', border: 'none', borderRadius: '8px',
          padding: '8px', cursor: 'pointer', color: '#6B6B80',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <div style={{
          padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600',
          backgroundColor: role === 'admin' ? 'rgba(0,212,170,0.15)' : 'rgba(107,107,128,0.15)',
          color: role === 'admin' ? '#00D4AA' : '#6B6B80',
          border: `1px solid ${role === 'admin' ? 'rgba(0,212,170,0.3)' : 'rgba(107,107,128,0.3)'}` 
        }}>
          {role === 'admin' ? '⚡ Admin' : '👁 Viewer'}
        </div>
      </div>
    </div>
  )
}
