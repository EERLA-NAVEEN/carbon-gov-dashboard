import { Bell, Menu } from 'lucide-react'
import { mockAlerts } from '../../data/mockData'

export default function Topbar({ pageTitle, onMenuClick }) {
  const unread = mockAlerts.length

  return (
    <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-base font-bold text-[#1B2A4A]">{pageTitle}</h1>
          <p className="text-xs text-gray-400">Ministry of Environment & Climate</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <button className="p-2 rounded-lg hover:bg-gray-100 relative">
            <Bell size={20} className="text-gray-600" />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>
        </div>
        <div className="w-8 h-8 bg-[#1B2A4A] rounded-full flex items-center justify-center text-white text-xs font-bold">
          RK
        </div>
      </div>
    </header>
  )
}