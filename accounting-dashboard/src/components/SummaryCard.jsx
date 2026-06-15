import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export default function SummaryCard({ label, value, change, icon: Icon, accent }) {
  const isPositive = change >= 0

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${accent}`}>
          <Icon className="h-4.5 w-4.5" />
        </div>
      </div>

      <p className="mt-3 text-2xl font-semibold text-slate-900">{value}</p>

      <div className="mt-2 flex items-center gap-1 text-sm">
        <span
          className={`flex items-center gap-0.5 font-medium ${
            isPositive ? 'text-emerald-600' : 'text-rose-600'
          }`}
        >
          {isPositive ? (
            <ArrowUpRight className="h-3.5 w-3.5" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" />
          )}
          {Math.abs(change)}%
        </span>
        <span className="text-slate-400">vs last month</span>
      </div>
    </div>
  )
}
