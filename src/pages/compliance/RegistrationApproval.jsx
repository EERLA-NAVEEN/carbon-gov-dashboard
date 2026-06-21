import { useState } from 'react'
import SectionCard from '../../components/ui/SectionCard'
import EmptyState from '../../components/ui/EmptyState'
import { formatDate } from '../../utils/helpers'
import { mockPendingRegistrations } from '../../data/mockData'

export default function RegistrationApproval() {
  const [registrations, setRegistrations] = useState(mockPendingRegistrations)
  const [actionLog, setActionLog] = useState([])

  const handleApprove = (reg) => {
    setRegistrations(prev => prev.filter(r => r.id !== reg.id))
    setActionLog(prev => [{ name: reg.name, action: 'approved', time: 'Just now' }, ...prev])
  }

  const handleReject = (reg) => {
    setRegistrations(prev => prev.filter(r => r.id !== reg.id))
    setActionLog(prev => [{ name: reg.name, action: 'rejected', time: 'Just now' }, ...prev])
  }

  return (
    <SectionCard
      title="Industry Registration Approvals"
      subtitle="Review and approve new industry registration requests"
    >
      {registrations.length === 0 && actionLog.length === 0 ? (
        <EmptyState icon="📋" message="No pending registrations." />
      ) : (
        <div className="space-y-3">
          {registrations.map(reg => (
            <div key={reg.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <div>
                <p className="text-sm font-semibold text-[#1B2A4A]">{reg.name}</p>
                <p className="text-xs text-gray-500">{reg.type} · {reg.location} · Applied {formatDate(reg.appliedOn)}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleApprove(reg)}
                  className="text-xs bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg transition-colors font-medium"
                >
                  ✅ Approve & Grant Access
                </button>
                <button
                  onClick={() => handleReject(reg)}
                  className="text-xs bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1.5 rounded-lg transition-colors font-medium"
                >
                  ❌ Reject
                </button>
              </div>
            </div>
          ))}

          {actionLog.length > 0 && (
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Recent Actions</p>
              {actionLog.map((log, i) => (
                <div key={i} className="flex items-center justify-between text-xs py-1.5">
                  <span className="text-gray-600">
                    <strong>{log.name}</strong> was{' '}
                    <span className={log.action === 'approved' ? 'text-green-600' : 'text-red-600'}>
                      {log.action}
                    </span>
                  </span>
                  <span className="text-gray-400">{log.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </SectionCard>
  )
}