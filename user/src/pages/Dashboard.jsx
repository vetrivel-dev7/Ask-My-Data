
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MessageSquareText,
  Database,
  ChartNoAxesCombined,
  Sparkles,
  ArrowUpRight,
  Plus,
  Clock3,
  ShoppingBag,
  Users,
  IndianRupee,
  RefreshCw,
  AlertCircle,
} from 'lucide-react'
import api from '../services/api'
import { getHistory } from '../services/historyService'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [recentQueries, setRecentQueries] = useState([])
  const [totalQueries, setTotalQueries] = useState(0)

  useEffect(() => {
    const history = getHistory()

    setTotalQueries(history.length)
    setRecentQueries(history.slice(0, 5))
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get('/dashboard/stats')

      if (!response.data.success) {
        throw new Error('Unable to load dashboard statistics.')
      }

      setStats(response.data.stats)
    } catch (err) {
      setError(
        err.userMessage ||
        'Unable to load dashboard statistics. Please try again.'
      )
      setStats(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  const formatNumber = (value) =>
    Number(value || 0).toLocaleString('en-IN')

  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(Number(value || 0))

  const statCards = [
    {
      title: 'Total Queries',
      value: totalQueries,
      description: 'Successfully completed questions',
      icon: MessageSquareText,
    },
    {
      title: 'Total Products',
      value: stats?.totalProducts,
      description: 'Products available in database',
      icon: ShoppingBag,
    },
    {
      title: 'Total Orders',
      value: stats?.totalOrders,
      description: 'Orders recorded in database',
      icon: Database,
    },
    {
      title: 'Total Sales',
      value: stats?.totalSales,
      description: 'Revenue from completed orders',
      icon: IndianRupee,
    },
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-cyan-400">YOUR WORKSPACE</p>
          <h1 className="mt-2 text-3xl font-bold text-white">
            Dashboard
          </h1>
          <p className="mt-2 text-slate-400">
            Understand your business data with simple questions.
          </p>
        </div>

        <Link
          to="/assistant"
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          <Plus size={18} />
          Ask a Question
        </Link>
      </div>

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-400/20 bg-red-400/5 p-4">
          <div className="flex items-center gap-3 text-sm text-red-300">
            <AlertCircle size={18} />
            {error}
          </div>

          <button
            type="button"
            onClick={fetchStats}
            className="flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200"
          >
            <RefreshCw size={15} />
            Retry
          </button>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-white/10 bg-[#0d1422] p-6"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">
                  {stat.title}
                </p>

                <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
                  <Icon size={21} />
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-bold text-white">
                {loading
                  ? 'Loading...'
                  : stat.value !== undefined
                    ? stat.title === 'Total Sales'
                      ? formatCurrency(stat.value)
                      : formatNumber(stat.value)
                    : '—'}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {stat.description}
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">

        <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-[#0d1422] p-7 lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-cyan-400/15 p-3 text-cyan-300">
              <Sparkles size={23} />
            </div>

            <span className="text-sm font-medium text-cyan-300">
              AI POWERED DATA ANALYSIS
            </span>

            <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Recent Activity
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Your recently completed questions
                  </p>
                </div>

                <Link
                  to="/history"
                  className="text-sm font-medium text-cyan-300 hover:text-cyan-200"
                >
                  View All
                </Link>
              </div>

              {recentQueries.length > 0 ? (
                <div className="space-y-3">
                  {recentQueries.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4"
                    >
                      <div className="flex items-center gap-3">
                        <MessageSquareText
                          size={18}
                          className="text-cyan-400"
                        />

                        <div>
                          <p className="text-sm text-white">
                            {item.question}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {new Date(item.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs text-emerald-400">
                        Completed
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-slate-500">
                  No recent queries yet. Start asking questions!
                </p>
              )}
            </div>

          </div>

          <h2 className="mt-6 max-w-xl text-2xl font-bold text-white md:text-3xl">
            Your data has answers.
            <br />
            All you need to do is ask.
          </h2>

          <p className="mt-3 max-w-lg leading-7 text-slate-400">
            Ask questions in plain English. Get database results,
            meaningful explanations and business insights.
          </p>

          <Link
            to="/assistant"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            Start asking
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-6">
          <div className="flex items-center gap-3">
            <Clock3 className="text-cyan-300" size={21} />
            <h3 className="font-semibold text-white">Quick Start</h3>
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            Try asking questions about your business database.
          </p>

          <div className="mt-5 space-y-3">
            {[
              'How many customers do we have?',
              'Show products with low stock.',
              'What are our total sales?',
            ].map((question) => (
              <Link
                key={question}
                to={`/assistant?question=${encodeURIComponent(question)}`}
                className="block rounded-xl border border-white/10 bg-white/[0.02] p-3 text-sm text-slate-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/5"
              >
                {question}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
