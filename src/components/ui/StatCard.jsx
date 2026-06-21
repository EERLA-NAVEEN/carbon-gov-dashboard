import { formatNumber } from '../../utils/helpers'

export default function StatCard({ title, value, icon, color, subtitle, trend }) {
  return (
    <div className={`bg-white rounded-xl border-l-4 ${color} shadow-sm p-5 flex flex-col gap-2`}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-3xl font-bold text-[#1B2A4A]">{typeof value === 'number' ? formatNumber(value) : value}</p>
      {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
      {trend && (
        <p className={`text-xs font-medium ${trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
          {trend} vs last month
        </p>
      )}
    </div>
  )
}