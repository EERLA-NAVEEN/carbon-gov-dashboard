import { useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Topbar from '../components/layout/Topbar'
import MobileSidebar from '../components/layout/MobileSidebar'
import Overview from './overview/Overview'
import Industries from './industries/Industries'
import Compliance from './compliance/Compliance'

const pageTitles = {
  '/dashboard': 'National Overview',
  '/dashboard/industries': 'Industry Monitoring',
  '/dashboard/compliance': 'Compliance & Violations',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/reports': 'Reports',
  '/dashboard/alerts': 'Alerts',
}

function PlaceholderPage({ name }) {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <p className="text-4xl mb-3">🚧</p>
        <p className="text-xl font-bold text-[#1B2A4A]">{name}</p>
        <p className="text-gray-400 text-sm mt-1">Coming in next phase</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const pageTitle = pageTitles[location.pathname] || 'Dashboard'

  const handleLogout = () => navigate('/')

  return (
    <div className="flex min-h-screen bg-[#F0F0F0]">
      <Sidebar onLogout={handleLogout} />
      <MobileSidebar
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onLogout={handleLogout}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar pageTitle={pageTitle} onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 md:p-6">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/compliance" element={<Compliance />} />
            <Route path="/analytics" element={<PlaceholderPage name="Analytics" />} />
            <Route path="/reports" element={<PlaceholderPage name="Reports" />} />
            <Route path="/alerts" element={<PlaceholderPage name="Alerts" />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}