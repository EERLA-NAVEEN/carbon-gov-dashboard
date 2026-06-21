import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Building2, ShieldCheck,
  BarChart3, FileDown, Bell, LogOut, Leaf
} from 'lucide-react'

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/dashboard/industries', label: 'Industries', icon: Building2 },
  { to: '/dashboard/compliance', label: 'Compliance', icon: ShieldCheck },
  { to: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/dashboard/reports', label: 'Reports', icon: FileDown },
  { to: '/dashboard/alerts', label: 'Alerts', icon: Bell },
]

export default function Sidebar({ onLogout }) {
  return (
    <aside className="hidden md:flex flex-col w-64 min-h-screen bg-[#1B2A4A] text-white">

      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div className="w-9 h-9 bg-[#005EA2] rounded-lg flex items-center justify-center">
          <Leaf size={20} />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight">Carbon Foods</p>
          <p className="text-xs text-white/50">Gov. Registry</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/dashboard'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all
              ${isActive
                ? 'bg-[#005EA2] text-white'
                : 'text-white/60 hover:bg-white/10 hover:text-white'}`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3 px-2">
          <div className="w-8 h-8 bg-[#005EA2] rounded-full flex items-center justify-center text-xs font-bold">RK</div>
          <div>
            <p className="text-sm font-medium">Rajesh Kumar</p>
            <p className="text-xs text-white/40">Senior Auditor</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-white/60 hover:bg-red-500/20 hover:text-red-300 transition-all"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  )
}