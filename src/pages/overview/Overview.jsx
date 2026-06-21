import { useNavigate } from 'react-router-dom'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, PieChart, Pie, Cell,
  BarChart, Bar, ResponsiveContainer
} from 'recharts'
import StatCard from '../../components/ui/StatCard'
import AlertCard from '../../components/ui/AlertCard'
import Badge from '../../components/ui/Badge'
import SectionCard from '../../components/ui/SectionCard'
import ComplianceGauge from '../../components/ui/ComplianceGauge'
import PageHeader from '../../components/ui/PageHeader'
import {
  mockStats, mockEmissionsTrend,
  mockSectorData, mockAlerts,
  mockIndustries, mockPendingRegistrations
} from '../../data/mockData'
import { formatNumber, formatDate, calcGap } from '../../utils/helpers'

const SECTOR_COLORS = ['#005EA2', '#2E8540', '#E5A000', '#D83933', '#6B7280']

export default function Overview() {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">

      {/* Header */}
      <PageHeader
        title="National Overview"
        subtitle={`Last updated: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`}
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Live
        </span>
      </PageHeader>

      {/* KPI Cards - Row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard
          title="Total Credits Issued"
          value={mockStats.totalCreditsIssued}
          icon="🌿"
          color="border-l-green-500"
          subtitle="Carbon credits verified nationally"
          trend="+3.2%"
        />
        <StatCard
          title="Total Industries"
          value={mockStats.totalIndustries}
          icon="🏭"
          color="border-l-blue-500"
          subtitle="Registered across all sectors"
        />
        <StatCard
          title="Compliant Industries"
          value={mockStats.compliantIndustries}
          icon="✅"
          color="border-l-green-500"
          subtitle={`Out of ${mockStats.totalIndustries} registered`}
          trend="+5 this month"
        />
        <StatCard
          title="Violations Detected"
          value={mockStats.violationIndustries}
          icon="❌"
          color="border-l-red-500"
          subtitle="Require immediate action"
          trend="-2 from last month"
        />
        <StatCard
          title="Pending Approvals"
          value={mockStats.pendingRegistrations}
          icon="⏳"
          color="border-l-yellow-500"
          subtitle="New registrations awaiting review"
        />
        <StatCard
          title="Credits Retired"
          value={mockStats.totalCreditsRetired}
          icon="♻️"
          color="border-l-purple-500"
          subtitle="Successfully offset emissions"
          trend="+8.1%"
        />
      </div>

      {/* Row 2 — Chart + Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Emissions vs Credits Line Chart */}
        <div className="lg:col-span-2">
          <SectionCard
            title="Emissions vs Credits — 2026"
            subtitle="Monthly national comparison (in tonnes CO₂)"
          >
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={mockEmissionsTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(val, name) => [formatNumber(val), name === 'emissions' ? 'Emissions' : 'Credits']}
                />
                <Legend formatter={(val) => val === 'emissions' ? 'Emissions' : 'Credits Purchased'} />
                <Line
                  type="monotone"
                  dataKey="emissions"
                  stroke="#D83933"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="credits"
                  stroke="#2E8540"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </SectionCard>
        </div>

        {/* Compliance Gauge */}
        <SectionCard
          title="National Compliance"
          subtitle="Overall compliance rate"
        >
          <ComplianceGauge value={mockStats.nationalComplianceRate} />
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Compliant</span>
              <span className="font-semibold text-green-600">{mockStats.compliantIndustries}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Violations</span>
              <span className="font-semibold text-red-600">{mockStats.violationIndustries}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Pending</span>
              <span className="font-semibold text-yellow-600">{mockStats.pendingIndustries}</span>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Row 3 — Sector Chart + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Sector Breakdown Pie */}
        <SectionCard title="Emissions by Sector" subtitle="Percentage contribution">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={mockSectorData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
                label={({ sector, value }) => `${sector} ${value}%`}
                labelLine={false}
              >
                {mockSectorData.map((_, index) => (
                  <Cell key={index} fill={SECTOR_COLORS[index % SECTOR_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => `${val}%`} />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>

        {/* Alerts Panel */}
        <div className="lg:col-span-2">
          <SectionCard
            title="Active Alerts"
            subtitle="Requires your attention"
            action={
              <button
                onClick={() => navigate('/dashboard/alerts')}
                className="text-xs text-[#005EA2] hover:underline font-medium"
              >
                View all →
              </button>
            }
          >
            <div className="space-y-2">
              {mockAlerts.map(alert => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Row 4 — Recent Industries Table */}
      <SectionCard
        title="Industry Status Overview"
        subtitle="Recent activity across registered industries"
        action={
          <button
            onClick={() => navigate('/dashboard/industries')}
            className="text-xs text-[#005EA2] hover:underline font-medium"
          >
            View all →
          </button>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Industry</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Type</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Location</th>
                <th className="text-right py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Emissions</th>
                <th className="text-right py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Credits</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Gap</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockIndustries.slice(0, 5).map(ind => (
                <tr key={ind.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-3 font-medium text-[#1B2A4A]">{ind.name}</td>
                  <td className="py-3 px-3 text-gray-500">{ind.type}</td>
                  <td className="py-3 px-3 text-gray-500">{ind.location}</td>
                  <td className="py-3 px-3 text-right text-gray-700">{formatNumber(ind.emissions)}</td>
                  <td className="py-3 px-3 text-right text-gray-700">{formatNumber(ind.creditsBought)}</td>
                  <td className="py-3 px-3 text-xs text-gray-500">{calcGap(ind.emissions, ind.creditsBought)}</td>
                  <td className="py-3 px-3"><Badge status={ind.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Row 5 — Pending Registrations */}
      <SectionCard
        title="Pending Industry Registrations"
        subtitle="New applications awaiting government approval"
        action={
          <button
            onClick={() => navigate('/dashboard/compliance')}
            className="text-xs bg-[#005EA2] text-white px-3 py-1.5 rounded-lg hover:bg-[#1B2A4A] transition-colors font-medium"
          >
            Review All
          </button>
        }
      >
        <div className="space-y-3">
          {mockPendingRegistrations.map(reg => (
            <div key={reg.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
              <div>
                <p className="text-sm font-semibold text-[#1B2A4A]">{reg.name}</p>
                <p className="text-xs text-gray-500">{reg.type} · {reg.location} · Applied {formatDate(reg.appliedOn)}</p>
              </div>
              <div className="flex gap-2">
                <button className="text-xs bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg transition-colors font-medium">
                  ✅ Approve
                </button>
                <button className="text-xs bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1.5 rounded-lg transition-colors font-medium">
                  ❌ Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

    </div>
  )
}