import { useState } from 'react'
import { X } from 'lucide-react'
import { formatNumber, formatDate } from '../../utils/helpers'

export default function NoticeModal({ penalty, onClose }) {
  const [sent, setSent] = useState(false)
  if (!penalty) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">

        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-bold text-[#1B2A4A]">Official Compliance Notice</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg">
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        <div className="p-5">
          {!sent ? (
            <>
              <div className="bg-gray-50 rounded-lg p-4 mb-4 text-sm space-y-2 border border-gray-100">
                <p><span className="text-gray-400">To:</span> <strong className="text-[#1B2A4A]">{penalty.industryName}</strong></p>
                <p><span className="text-gray-400">Reason:</span> {penalty.reason}</p>
                <p><span className="text-gray-400">Penalty Amount:</span> <strong>₹{formatNumber(penalty.amount)}</strong></p>
                <p><span className="text-gray-400">Due Date:</span> {formatDate(penalty.dueOn)}</p>
              </div>
              <p className="text-xs text-gray-500 mb-4">
                This will send an official reminder notice to the industry's registered contact, requesting immediate compliance action and penalty payment.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setSent(true)}
                  className="flex-1 py-2.5 rounded-lg bg-[#005EA2] hover:bg-[#1B2A4A] text-white text-sm font-semibold"
                >
                  📨 Send Notice
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-6">
              <p className="text-4xl mb-3">✅</p>
              <p className="font-bold text-[#1B2A4A]">Notice Sent Successfully</p>
              <p className="text-xs text-gray-400 mt-1">{penalty.industryName} has been notified.</p>
              <button
                onClick={onClose}
                className="mt-5 px-6 py-2 rounded-lg bg-gray-100 text-sm text-gray-600 hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}