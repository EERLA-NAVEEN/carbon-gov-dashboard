export default function ComplianceGauge({ value }) {
  const radius = 70
  const stroke = 12
  const normalizedRadius = radius - stroke / 2
  const circumference = normalizedRadius * 2 * Math.PI
  const half = circumference / 2
  const offset = half - (value / 100) * half

  const color = value >= 80 ? '#2E8540' : value >= 60 ? '#E5A000' : '#D83933'

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <svg height={radius + 20} width={radius * 2} viewBox={`0 0 ${radius * 2} ${radius + 20}`}>
        {/* Background arc */}
        <path
          d={`M ${stroke / 2} ${radius} A ${normalizedRadius} ${normalizedRadius} 0 0 1 ${radius * 2 - stroke / 2} ${radius}`}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth={stroke}
          strokeLinecap="round"
        />
        {/* Value arc */}
        <path
          d={`M ${stroke / 2} ${radius} A ${normalizedRadius} ${normalizedRadius} 0 0 1 ${radius * 2 - stroke / 2} ${radius}`}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${half} ${half}`}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        <text
          x={radius}
          y={radius - 5}
          textAnchor="middle"
          fontSize="22"
          fontWeight="bold"
          fill="#1B2A4A"
        >
          {value}%
        </text>
        <text x={radius} y={radius + 14} textAnchor="middle" fontSize="10" fill="#9CA3AF">
          Compliance Rate
        </text>
      </svg>
      <div className="flex gap-4 mt-1 text-xs text-gray-500">
        <span>0%</span>
        <span className="flex-1 text-center font-medium" style={{ color }}>
          {value >= 80 ? '🟢 Good' : value >= 60 ? '🟡 Moderate' : '🔴 Critical'}
        </span>
        <span>100%</span>
      </div>
    </div>
  )
}