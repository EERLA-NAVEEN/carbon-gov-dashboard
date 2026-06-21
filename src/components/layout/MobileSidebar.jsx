import { X } from 'lucide-react'
import Sidebar from './Sidebar'

export default function MobileSidebar({ isOpen, onClose, onLogout }) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex md:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-64">
        <Sidebar onLogout={onLogout} />
        <button
          onClick={onClose}
          className="absolute top-4 right-[-40px] bg-white rounded-full p-1 shadow"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  )
}