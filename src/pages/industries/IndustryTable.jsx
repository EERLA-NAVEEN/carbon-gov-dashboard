import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { formatNumber, formatDate, calcGap } from '../../utils/helpers'
import { Eye, Flag } from 'lucide-react'

export default function IndustryTable({ industries, onView, onFlag }) {
  if (industries.length === 0) {
    return <EmptyState icon="🏭" message="No industries found matching your filters." />
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b-2 border-gray-100">
            {['#', 'Industry', 'Type', 'Location', 'Emissions', 'Credits Bought', 'Gap', 'Last Report', 'Status', 'Actions'].map(h => (
              <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {industries.map((ind, index) => (
            <tr key={ind.id} className="border-b border-gray-50 hover:bg-blue-50/40 transition-colors">
              <td className="py-3 px-3 text-gray-400 text-xs">{index + 1}</td>
              <td className="py-3 px-3 font-semibold text-[#1B2A4A] whitespace-nowrap">{ind.name}</td>
              <td className="py-3 px-3 text-gray-500 whitespace-nowrap">{ind.type}</td>
              <td className="py-3 px-3 text-gray-500 whitespace-nowrap">{ind.location}</td>
              <td className="py-3 px-3 text-right font-medium text-gray-700">{formatNumber(ind.emissions)}</td>
              <td className="py-3 px-3 text-right font-medium text-gray-700">{formatNumber(ind.creditsBought)}</td>
              <td className={`py-3 px-3 text-xs font-medium whitespace-nowrap
                ${ind.emissions > ind.creditsBought ? 'text-red-600' : 'text-green-600'}`}>
                {calcGap(ind.emissions, ind.creditsBought)}
              </td>
              <td className="py-3 px-3 text-gray-400 text-xs whitespace-nowrap">{formatDate(ind.lastReport)}</td>
              <td className="py-3 px-3"><Badge status={ind.status} /></td>
              <td className="py-3 px-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => onView(ind)}
                    className="flex items-center gap-1 text-xs bg-[#005EA2] text-white px-2.5 py-1.5 rounded-lg hover:bg-[#1B2A4A] transition-colors"
                  >
                    <Eye size={12} /> View
                  </button>
                  {ind.status === 'violation' && (
                    <button
                      onClick={() => onFlag(ind)}
                      className="flex items-center gap-1 text-xs bg-red-100 text-red-700 px-2.5 py-1.5 rounded-lg hover:bg-red-200 transition-colors"
                    >
                      <Flag size={12} /> Flag
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}