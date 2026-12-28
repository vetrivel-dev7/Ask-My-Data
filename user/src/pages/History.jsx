
import { useEffect, useState } from 'react'
import {
  History as HistoryIcon,
  MessageSquareText,
  Trash2,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Search,
  LoaderCircle,
  X,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  getHistory,
  deleteHistoryItem,
  clearHistory,
} from '../services/historyService'

export default function History() {
  const [history, setHistory] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    setHistory(getHistory())
    setLoading(false)
  }, [])

  const handleDelete = (id) => {
    const updated = deleteHistoryItem(id)
    setHistory(updated)
  }

  const handleClear = () => {
    if (!window.confirm('Are you sure you want to clear all query history?')) {
      return
    }

    clearHistory()
    setHistory([])
    setSearch('')
  }

  const filteredHistory = history.filter((item) =>
    item.question.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-cyan-400">
            <HistoryIcon size={20} />
            <span className="text-xs font-semibold tracking-widest">
              YOUR ACTIVITY
            </span>
          </div>

          <h1 className="text-3xl font-bold text-white">Query History</h1>

          <p className="mt-2 text-sm text-slate-400">
            Review your previously completed database questions.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="flex items-center gap-2 rounded-xl border border-red-400/20 px-4 py-2.5 text-sm text-red-300 transition hover:bg-red-400/10"
          >
            <Trash2 size={16} />
            Clear History
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-4">
        <div className="flex items-center gap-3">
          <Search size={18} className="text-slate-500" />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search your previous questions..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="text-slate-500 hover:text-white"
            >
              <X size={17} />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          {filteredHistory.length} completed quer{filteredHistory.length === 1 ? 'y' : 'ies'}
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-[#0d1422] px-6 py-16 text-center">
          <LoaderCircle size={30} className="mx-auto animate-spin text-cyan-400" />
          <p className="mt-4 text-sm text-slate-400">Loading query history...</p>
        </div>
      ) : filteredHistory.length > 0 ? (
        <div className="space-y-3">
          {filteredHistory.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0d1422] p-5 transition hover:border-cyan-400/20"
            >
              <div className="flex min-w-0 items-start gap-4">
                <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                  <MessageSquareText size={20} />
                </div>

                <div className="min-w-0">
                  <p className="break-words font-medium text-white">
                    {item.question}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock size={13} />
                      {new Date(item.createdAt).toLocaleString()}
                    </span>

                    <span className="flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 size={13} />
                      Completed
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/assistant?question=${encodeURIComponent(item.question)}`)
                  }
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
                >
                  Ask Again
                  <ArrowUpRight size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete history item"
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-red-400/10 hover:text-red-300"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/10 bg-[#0d1422]/50 px-6 py-16 text-center">
          <HistoryIcon size={36} className="mx-auto mb-4 text-slate-600" />

          <h3 className="font-semibold text-white">
            {search ? 'No matching questions' : 'No query history yet'}
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            {search
              ? 'Try searching with a different keyword.'
              : 'Your successfully completed questions will appear here.'}
          </p>
        </div>
      )}
    </div>
  )
}
