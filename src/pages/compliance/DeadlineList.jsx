import SectionCard from '../../components/ui/SectionCard'
import { formatDate } from '../../utils/helpers'
import { mockDeadlines } from '../../data/mockData'

const typeIcons = { report: '📄', audit: '🔍', reconciliation: '🔄', violation: '🚨' }

export default function DeadlineList() {
  const sorted = [...mockDeadlines].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))

  return (
    <SectionCard title="Upcoming Compliance Deadlines" subtitle="Key dates to track">
      <div className="space-y-2">
        {sorted.map(d => {
          const daysLeft = Math.ceil((new Date(d.dueDate) - new Date('2026-06-21')) / (1000 * 60 * 60 * 24))
          const urgent = daysLeft <= 7
          return (
            <div key={d.id} className={`flex items-center justify-between p-3 rounded-lg border ${urgent ? 'bg-red-50 border-red-100' : 'bg-gray-50 border-gray-100'}`}>
              <div className="flex items-center gap-3">
                <span className="text-xl">{typeIcons[d.type]}</span>
                <div>
                  <p className="text-sm font-semibold text-[#1B2A4A]">{d.title}</p>
                  <p className="text-xs text-gray-400">Affects {d.industriesAffected} industries</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">{formatDate(d.dueDate)}</p>
                <p className={`text-xs font-semibold ${urgent ? 'text-red-600' : 'text-gray-500'}`}>
                  {daysLeft > 0 ? `${daysLeft} days left` : 'Due today'}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </SectionCard>
  )
}