import { useState } from 'react'
import SectionCard from '../../components/ui/SectionCard'
import { formatDate, formatNumber } from '../../utils/helpers'
import { mockPenalties } from '../../data/mockData'

const statusStyles = {
  paid: 'bg-green-100 text-green-700 border-green-200',
  pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  overdue: 'bg-red-100 text-red-700 border-red-200',
}

export default function ViolationTracker({ onIssueNotice }) {
  const [penalties] = useState(mockPenalties)

  const totals = {
    paid: penalties.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0),
    pending: penalties.filter(p => p.status === 'pending').reduce((s, p) => s + p.amount, 0),
    overdue: penalties.filter(p => p.status === 'overdue').reduce((s, p) => s + p.amount, 0),
  }

  return (
    <SectionCard
      title="Penalty & Violation Tracker"
      subtitle="All fines issued to non-compliant industries"
    >
      {/* Totals */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-green-50 border border-green-100 rounded-lg p-3 text-center">
          <p className="text-xs text-gray-500">Paid</p>
          <p className="text-lg font-bold text-green-600">₹{formatNumber(totals.paid)}</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-3 text-center">
          <p className="text-xs text-gray-500">Pending</p>
          <p className="text-lg font-bold text-yellow-600">₹{formatNumber(totals.pending)}</p>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-lg p-3 text-center">
          <p className="text-xs text-gray-500">Overdue</p>
          <p className="text-lg font-bold text-red-600">₹{formatNumber(totals.overdue)}</p>
        </div>
      </div>

      {/* List */}
      <div className="space-y-2">
        {penalties.map(p => (
          <div key={p.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#1B2A4A]">{p.industryName}</p>
              <p className="text-xs text-gray-500">{p.reason}</p>
              <p className="text-xs text-gray-400 mt-0.5">Issued {formatDate(p.issuedOn)} · Due {formatDate(p.dueOn)}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-[#1B2A4A]">₹{formatNumber(p.amount)}</span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusStyles[p.status]}`}>
                {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
              </span>
              {p.status !== 'paid' && (
                <button
                  onClick={() => onIssueNotice(p)}
                  className="text-xs bg-[#005EA2] text-white px-2.5 py-1.5 rounded-lg hover:bg-[#1B2A4A] transition-colors whitespace-nowrap"
                >
                  Send Reminder
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  )
}