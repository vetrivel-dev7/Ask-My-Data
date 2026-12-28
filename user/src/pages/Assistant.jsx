
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Send,
  Sparkles,
  MessageSquareText,
  Database,
  Lightbulb,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

import { askQuestion } from '../services/queryService'
import QueryResultTable from '../components/chat/QueryResultTable'
import AIExplanation from '../components/chat/AIExplanation'
import QueryChart from '../components/charts/QueryChart'
import { saveHistory } from '../services/historyService'

const suggestions = [
  'How many customers do we have?',
  'Show products with low stock.',
  'What are our total sales?',
  'List the top 5 customers by orders.',
]

export default function Assistant() {
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [response, setResponse] = useState(null)
  const [showSQL, setShowSQL] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()

  useEffect(() => {
    const previousQuestion = searchParams.get('question')

    if (previousQuestion) {
      setQuestion(previousQuestion)
      setSearchParams({}, { replace: true })
    }
  }, [searchParams, setSearchParams])

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedQuestion = question.trim()

    if (!trimmedQuestion || loading) return

    setLoading(true)
    setError('')
    setResponse(null)
    setShowSQL(false)

    try {
      const result = await askQuestion(trimmedQuestion)

      if (!result.success) {
        throw new Error(
          result.message || 'Unable to process your question.'
        )
      }

      setResponse(result)
      saveHistory(trimmedQuestion, 'success')
    } catch (err) {
      setError(
        err.userMessage ||
        err.message ||
        'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const rows = response?.data?.rows || []

  const chartColumns = rows.length > 0 ? Object.keys(rows[0]) : []

  const xKey = chartColumns.find(
    (column) =>
      !/(^id$|_id$|date|_at$)/i.test(column) &&
      rows.some(
        (row) =>
          typeof row[column] === 'string' &&
          !Number.isFinite(Number(row[column]))
      )
  )

  const yKey = chartColumns.find(
    (column) =>
      !/(^id$|_id$)/i.test(column) &&
      rows.some(
        (row) =>
          row[column] !== null &&
          row[column] !== '' &&
          Number.isFinite(Number(row[column]))
      )
  )

  return (
    <div className="mx-auto max-w-5xl space-y-8">

      {/* Page Heading */}
      <div className="text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
          <Sparkles size={27} />
        </div>

        <p className="text-sm font-medium tracking-widest text-cyan-400">
          ASKMYDATA AI
        </p>

        <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">
          Ask your data anything.
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
          Ask questions in simple English and turn your database
          into meaningful business insights.
        </p>
      </div>

      {/* Suggested Questions */}
      <div>
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-slate-300">
          <Lightbulb size={17} className="text-cyan-400" />
          Try asking
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              disabled={loading}
              onClick={() => setQuestion(suggestion)}
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0d1422] p-4 text-left text-sm text-slate-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/5 disabled:opacity-50"
            >
              <span>{suggestion}</span>

              <MessageSquareText
                size={17}
                className="shrink-0 text-slate-500 transition group-hover:text-cyan-300"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Question Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#0d1422] p-3 shadow-xl shadow-black/10"
      >
        <textarea
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()

              if (question.trim() && !loading) {
                handleSubmit(event)
              }
            }
          }}
          placeholder="Ask a question about your business data..."
          rows={3}
          maxLength={500}
          disabled={loading}
          className="w-full resize-none bg-transparent p-3 text-sm leading-6 text-white outline-none placeholder:text-slate-500 disabled:opacity-60"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-2 pt-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Database size={15} />
            Connected to your business database
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500">
              {question.length}/500
            </span>

            <button
              type="submit"
              disabled={!question.trim() || loading}
              className="flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" />
                  Thinking...
                </>
              ) : (
                <>
                  Ask AI
                  <Send size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-300">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* AI Response */}
      {response && (
        <div className="space-y-5">

          <div className="flex items-center gap-2 text-sm font-medium text-emerald-400">
            <CheckCircle2 size={18} />
            Query completed successfully
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Your question
            </p>

            <p className="text-white">
              {response.question}
            </p>

            <AIExplanation
              explanation={response.explanation}
            />

            <QueryResultTable rows={rows} />

            <QueryChart
              rows={rows}
              xKey={xKey}
              yKey={yKey}
              title="Visual Insights"
            />

            {/* SQL Query */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1422]">
              <button
                type="button"
                onClick={() => setShowSQL(!showSQL)}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <span className="text-sm font-semibold text-white">
                  Generated SQL Query
                </span>

                {showSQL ? (
                  <ChevronUp size={18} className="text-slate-400" />
                ) : (
                  <ChevronDown size={18} className="text-slate-400" />
                )}
              </button>

              {showSQL && (
                <pre className="overflow-x-auto border-t border-white/10 bg-black/20 p-5 text-sm leading-6 text-cyan-300">
                  {response.sql}
                </pre>
              )}
            </div>
          </div>

          <p className="text-center text-xs text-slate-600">
            AI can make mistakes. Verify important business decisions with your data.
          </p>

        </div>
      )}

    </div>
  )
}
