import { X, CheckCircle, XCircle } from 'lucide-react'
import { mockIndustryDetails } from '../../data/mockData'
import { formatNumber, formatDate, calcGap } from '../../utils/helpers'
import Badge from '../../components/ui/Badge'
import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

export default function IndustryModal({ industry, onClose }) {
  if (!industry) return null
  const details = mockIndustryDetails[industry.id]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">

        {/* Modal Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-100 sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-xl font-bold text-[#1B2A4A]">{industry.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-gray-500">{industry.type} · {industry.location}</span>
              <Badge status={industry.status} />
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">

          {/* Basic Info */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: 'License No', value: details?.licenseNo },
              { label: 'Contact Person', value: details?.contactPerson },
              { label: 'Email', value: details?.email },
              { label: 'Phone', value: details?.phone },
              { label: 'Registered On', value: formatDate(details?.registeredOn) },
              { label: 'Last Report', value: formatDate(industry.lastReport) },
            ].map(item => (
              <div key={item.label} className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">{item.label}</p>
                <p className="text-sm font-semibold text-[#1B2A4A]">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Emissions Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Total Emissions</p>
              <p className="text-2xl font-bold text-red-600">{formatNumber(industry.emissions)}</p>
              <p className="text-xs text-gray-400">tonnes CO₂</p>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Credits Purchased</p>
              <p className="text-2xl font-bold text-green-600">{formatNumber(industry.creditsBought)}</p>
              <p className="text-xs text-gray-400">carbon credits</p>
            </div>
            <div className={`rounded-xl p-4 text-center border
              ${industry.emissions > industry.creditsBought
                ? 'bg-red-50 border-red-100'
                : 'bg-green-50 border-green-100'}`}>
              <p className="text-xs text-gray-500 mb-1">Net Gap</p>
              <p className={`text-2xl font-bold ${industry.emissions > industry.creditsBought ? 'text-red-600' : 'text-green-600'}`}>
                {calcGap(industry.emissions, industry.creditsBought)}
              </p>
              <p className="text-xs text-gray-400">current period</p>
            </div>
          </div>

          {/* Emissions History Chart */}
          <div>
            <h3 className="text-sm font-bold text-[#1B2A4A] mb-3">Emissions vs Credits History</h3>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={details?.emissionsHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="emissions" stroke="#D83933" strokeWidth={2} dot={{ r: 3 }} name="Emissions" />
                <Line type="monotone" dataKey="credits" stroke="#2E8540" strokeWidth={2} dot={{ r: 3 }} name="Credits" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Credit Chain */}
          <div>
            <h3 className="text-sm font-bold text-[#1B2A4A] mb-3">
              Credit Purchase Chain
              <span className="ml-2 text-xs font-normal text-gray-400">(Farmer → Industry → Verified by Govt)</span>
            </h3>
            {details?.creditTransactions?.length === 0 ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center text-sm text-red-600">
                ⚠️ No credit transactions found. This industry has not purchased any carbon credits.
              </div>
            ) : (
              <div className="space-y-2">
                {details?.creditTransactions?.map(txn => (
                  <div key={txn.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      {txn.verified
                        ? <CheckCircle size={18} className="text-green-500 shrink-0" />
                        : <XCircle size={18} className="text-red-500 shrink-0" />}
                      <div>
                        <p className="text-sm font-medium text-[#1B2A4A]">{txn.farmerName}</p>
                        <p className="text-xs text-gray-400">{txn.id} · {formatDate(txn.date)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#1B2A4A]">{formatNumber(txn.credits)} credits</p>
                      <p className={`text-xs font-medium ${txn.verified ? 'text-green-600' : 'text-red-600'}`}>
                        {txn.verified ? '✅ Govt Verified' : '❌ Unverified'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Violations */}
          <div>
            <h3 className="text-sm font-bold text-[#1B2A4A] mb-3">Violation History</h3>
            {details?.violations?.length === 0 ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center text-sm text-green-700">
                ✅ No violations recorded. This industry is fully compliant.
              </div>
            ) : (
              <div className="space-y-2">
                {details?.violations?.map((v, i) => (
                  <div key={i} className="flex items-start justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-red-700">{v.reason}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{formatDate(v.date)}</p>
                    </div>
                    <span className="text-sm font-bold text-red-600 whitespace-nowrap ml-4">{v.penalty}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Modal Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-100 sticky bottom-0 bg-white">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
          {industry.status === 'violation' && (
            <button className="flex-1 py-2.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-colors">
              🚨 Issue Official Notice
            </button>
          )}
          {industry.status === 'pending' && (
            <button className="flex-1 py-2.5 rounded-lg bg-[#005EA2] hover:bg-[#1B2A4A] text-white text-sm font-semibold transition-colors">
              ✅ Approve Industry
            </button>
          )}
        </div>

      </div>
    </div>
  )
}