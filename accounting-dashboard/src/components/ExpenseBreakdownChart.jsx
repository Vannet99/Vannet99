import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const entry = payload[0]

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-md text-sm">
      <p className="flex items-center gap-2 text-slate-600">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.payload.color }} />
        {entry.name}: <span className="font-medium text-slate-900">${entry.value.toLocaleString()}</span>
      </p>
    </div>
  )
}

export default function ExpenseBreakdownChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-slate-900">Expense Breakdown</h2>
        <p className="text-xs text-slate-500">By category, this fiscal year</p>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="category"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={2}
          >
            {data.map((entry) => (
              <Cell key={entry.category} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <ul className="mt-4 space-y-2">
        {data.map((entry) => (
          <li key={entry.category} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-slate-600">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
              {entry.category}
            </span>
            <span className="font-medium text-slate-900">
              {((entry.value / total) * 100).toFixed(1)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
