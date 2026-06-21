export default function EmptyState({ icon, message }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center text-gray-400">
      <span className="text-5xl mb-3">{icon || '📭'}</span>
      <p className="text-sm">{message || 'No data available'}</p>
    </div>
  )
}