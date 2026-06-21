import { getAlertColor } from '../../utils/helpers'

export default function AlertCard({ alert }) {
  const icons = { violation: '🚨', warning: '⚠️', pending: '🔔' }

  return (
    <div className={`border-l-4 rounded-lg px-4 py-3 flex items-start gap-3 ${getAlertColor(alert.type)}`}>
      <span className="text-lg mt-0.5">{icons[alert.type] || '📌'}</span>
      <div className="flex-1">
        <p className="text-sm text-gray-800 font-medium">{alert.message}</p>
        <p className="text-xs text-gray-400 mt-0.5">{alert.time}</p>
      </div>
    </div>
  )
}