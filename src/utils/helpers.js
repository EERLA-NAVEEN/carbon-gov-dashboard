// Format numbers with commas
export const formatNumber = (num) => {
  return num?.toLocaleString('en-IN') ?? '0'
}

// Format date to readable
export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A'
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric'
  })
}

// Get status color classes
export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'compliant': return 'bg-green-100 text-green-700 border-green-200'
    case 'violation': return 'bg-red-100 text-red-700 border-red-200'
    case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
    default: return 'bg-gray-100 text-gray-600 border-gray-200'
  }
}

// Get status icon
export const getStatusIcon = (status) => {
  switch (status?.toLowerCase()) {
    case 'compliant': return '✅'
    case 'violation': return '❌'
    case 'pending': return '⏳'
    default: return '❓'
  }
}

// Get alert color
export const getAlertColor = (type) => {
  switch (type?.toLowerCase()) {
    case 'violation': return 'border-l-red-500 bg-red-50'
    case 'warning': return 'border-l-yellow-500 bg-yellow-50'
    case 'pending': return 'border-l-blue-500 bg-blue-50'
    default: return 'border-l-gray-400 bg-gray-50'
  }
}

// Calculate compliance gap
export const calcGap = (emissions, credits) => {
  const gap = emissions - credits
  return gap > 0 ? `${formatNumber(gap)} deficit` : `${formatNumber(Math.abs(gap))} surplus`
}

// Calculate percentage
export const calcPercentage = (value, total) => {
  if (!total) return 0
  return ((value / total) * 100).toFixed(1)
}