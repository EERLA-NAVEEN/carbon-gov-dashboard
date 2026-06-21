import { getStatusColor, getStatusIcon } from '../../utils/helpers'

export default function Badge({ status }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(status)}`}>
      {getStatusIcon(status)} {status?.charAt(0).toUpperCase() + status?.slice(1)}
    </span>
  )
}