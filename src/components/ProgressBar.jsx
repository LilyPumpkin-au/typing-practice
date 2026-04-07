export default function ProgressBar({ current, total }) {
  const pct = (current / total) * 100
  return (
    <div className="w-full bg-slate-700 rounded-full h-2 mb-4">
      <div
        className="bg-emerald-400 h-2 rounded-full transition-all duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
