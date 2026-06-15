import {
  LayoutDashboard,
  Receipt,
  FileText,
  Users,
  PieChart,
  Settings,
  Wallet,
} from 'lucide-react'

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Transactions', icon: Receipt },
  { label: 'Invoices', icon: FileText },
  { label: 'Clients', icon: Users },
  { label: 'Reports', icon: PieChart },
  { label: 'Settings', icon: Settings },
]

export default function Sidebar({ companyName }) {
  return (
    <aside className="hidden lg:flex lg:w-64 flex-col border-r border-slate-200 bg-white px-4 py-6">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600">
          <Wallet className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Ledger</p>
          <p className="text-xs text-slate-500 truncate max-w-[9rem]">{companyName}</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {navItems.map(({ label, icon: Icon, active }) => (
          <a
            key={label}
            href="#"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              active
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </a>
        ))}
      </nav>

      <div className="mt-auto rounded-xl bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-900">Need a hand?</p>
        <p className="mt-1 text-xs text-slate-500">
          Connect your bank account to sync transactions automatically.
        </p>
        <button className="mt-3 w-full rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors">
          Connect Bank
        </button>
      </div>
    </aside>
  )
}
