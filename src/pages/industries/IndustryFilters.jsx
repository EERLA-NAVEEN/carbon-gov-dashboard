import { Search } from 'lucide-react'

const tabs = [
  { label: 'All', value: 'all' },
  { label: '✅ Compliant', value: 'compliant' },
  { label: '❌ Violation', value: 'violation' },
  { label: '⏳ Pending', value: 'pending' },
]

export default function IndustryFilters({ search, setSearch, activeTab, setActiveTab, sortBy, setSortBy }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-3">

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search by industry name or location..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005EA2]"
        />
      </div>

      {/* Tabs + Sort */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

        {/* Status Tabs */}
        <div className="flex gap-1 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all
                ${activeTab === tab.value
                  ? 'bg-[#005EA2] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#005EA2] text-gray-600"
        >
          <option value="name">Sort by Name</option>
          <option value="emissions">Sort by Emissions</option>
          <option value="credits">Sort by Credits</option>
          <option value="status">Sort by Status</option>
        </select>
      </div>
    </div>
  )
}