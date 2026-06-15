import { DollarSign, TrendingDown, TrendingUp, Wallet } from 'lucide-react'
import financialData from './data/financialData.json'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import SummaryCard from './components/SummaryCard'
import RevenueExpenseChart from './components/RevenueExpenseChart'
import ExpenseBreakdownChart from './components/ExpenseBreakdownChart'
import TransactionsTable from './components/TransactionsTable'

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: financialData.company.currency,
    maximumFractionDigits: 0,
  }).format(value)

function App() {
  const { summary, monthly, expenseBreakdown, transactions, company } = financialData

  const cards = [
    {
      label: 'Total Revenue',
      value: formatCurrency(summary.totalRevenue),
      change: summary.revenueChange,
      icon: TrendingUp,
      accent: 'bg-indigo-50 text-indigo-600',
    },
    {
      label: 'Total Expenses',
      value: formatCurrency(summary.totalExpenses),
      change: summary.expensesChange,
      icon: TrendingDown,
      accent: 'bg-rose-50 text-rose-500',
    },
    {
      label: 'Net Profit',
      value: formatCurrency(summary.netProfit),
      change: summary.profitChange,
      icon: DollarSign,
      accent: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Cash Balance',
      value: formatCurrency(summary.cashBalance),
      change: summary.cashChange,
      icon: Wallet,
      accent: 'bg-amber-50 text-amber-600',
    },
  ]

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar companyName={company.name} />

      <div className="flex flex-1 flex-col">
        <Header fiscalYear={company.fiscalYear} />

        <main className="flex-1 space-y-6 p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <SummaryCard key={card.label} {...card} />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RevenueExpenseChart data={monthly} />
            </div>
            <ExpenseBreakdownChart data={expenseBreakdown} />
          </div>

          <TransactionsTable transactions={transactions} />
        </main>
      </div>
    </div>
  )
}

export default App
