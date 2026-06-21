import { useState, useMemo } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import SectionCard from '../../components/ui/SectionCard'
import StatCard from '../../components/ui/StatCard'
import IndustryFilters from './IndustryFilters'
import IndustryTable from './IndustryTable'
import IndustryModal from './IndustryModal'
import { mockIndustries, mockStats } from '../../data/mockData'

export default function Industries() {
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [selectedIndustry, setSelectedIndustry] = useState(null)
  const [flagged, setFlagged] = useState([])

  const filtered = useMemo(() => {
    let list = [...mockIndustries]

    // Filter by tab
    if (activeTab !== 'all') list = list.filter(i => i.status === activeTab)

    // Filter by search
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.location.toLowerCase().includes(q) ||
        i.type.toLowerCase().includes(q)
      )
    }

    // Sort
    list.sort((a, b) => {
      if (sortBy === 'emissions') return b.emissions - a.emissions
      if (sortBy === 'credits') return b.creditsBought - a.creditsBought
      if (sortBy === 'status') return a.status.localeCompare(b.status)
      return a.name.localeCompare(b.name)
    })

    return list
  }, [search, activeTab, sortBy])

  const handleFlag = (ind) => {
    setFlagged(prev => [...new Set([...prev, ind.id])])
    alert(`🚨 ${ind.name} has been flagged for review and a notice will be sent.`)
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <PageHeader
        title="Industry Monitoring"
        subtitle="Monitor, verify and manage all registered industries"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Industries" value={mockStats.totalIndustries} icon="🏭" color="border-l-blue-500" />
        <StatCard title="Compliant" value={mockStats.compliantIndustries} icon="✅" color="border-l-green-500" />
        <StatCard title="Violations" value={mockStats.violationIndustries} icon="❌" color="border-l-red-500" />
        <StatCard title="Pending" value={mockStats.pendingIndustries} icon="⏳" color="border-l-yellow-500" />
      </div>

      {/* Filters */}
      <IndustryFilters
        search={search}
        setSearch={setSearch}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Table */}
      <SectionCard
        title={`Industries (${filtered.length})`}
        subtitle="Click View to see full details and credit chain"
      >
        <IndustryTable
          industries={filtered}
          onView={setSelectedIndustry}
          onFlag={handleFlag}
        />
      </SectionCard>

      {/* Detail Modal */}
      {selectedIndustry && (
        <IndustryModal
          industry={selectedIndustry}
          onClose={() => setSelectedIndustry(null)}
        />
      )}

    </div>
  )
}