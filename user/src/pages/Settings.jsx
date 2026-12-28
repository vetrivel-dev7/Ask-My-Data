
import { useEffect, useState } from 'react'
import {
    Database,
    BrainCircuit,
    ShieldCheck,
    Trash2,
    CheckCircle2,
    RefreshCw,
    Server,
} from 'lucide-react'
import { getHistory, clearHistory } from '../services/historyService'
import api from '../services/api'

export default function SettingsPage() {
    const [historyCount, setHistoryCount] = useState(getHistory().length)
    const [message, setMessage] = useState('')
    const [backendStatus, setBackendStatus] = useState('Checking...')
    const [databaseStatus, setDatabaseStatus] = useState('Checking...')
    const [aiStatus, setAiStatus] = useState('Checking...')
    const [securityStatus, setSecurityStatus] = useState('Checking...')
    const [checking, setChecking] = useState(false)

    const checkConnections = async () => {
        setChecking(true)
        setBackendStatus('Checking...')
        setDatabaseStatus('Checking...')
        setAiStatus('Checking...')
        setSecurityStatus('Checking...')

        try {
            const response = await api.get('/health')
            setBackendStatus(
                response.data.success ? 'Connected' : 'Disconnected'
            )
        } catch {
            setBackendStatus('Disconnected')
        }

        try {
            const response = await api.get('/db-test')
            setDatabaseStatus(
                response.data.success ? 'Connected' : 'Disconnected'
            )
        } catch {
            setDatabaseStatus('Disconnected')
        }

        try {
            const response = await api.get('/ai/status')
            setAiStatus(
                response.data.success ? 'Connected' : 'Unavailable'
            )
        } catch {
            setAiStatus('Unavailable')
        }

        try {
            const response = await api.get('/security/status')
            const security = response.data.security

            setSecurityStatus(
                response.data.success &&
                    security?.sqlValidationEnabled &&
                    security.mode === 'Read-only'
                    ? 'Read-only mode'
                    : 'Unavailable'
            )
        } catch {
            setSecurityStatus('Unavailable')
        }

        setChecking(false)
    }

    useEffect(() => {
        checkConnections()
    }, [])

    const handleClearHistory = () => {
        const confirmed = window.confirm(
            'Are you sure you want to clear all query history?'
        )

        if (!confirmed) return

        clearHistory()
        setHistoryCount(0)
        setMessage('Query history cleared successfully.')
    }

    const statusColor = (status) =>
        status === 'Connected' || status === 'Read-only mode'
            ? 'text-emerald-400 bg-emerald-400/10'
            : status === 'Disconnected' || status === 'Unavailable'
                ? 'text-red-400 bg-red-400/10'
                : 'text-amber-400 bg-amber-400/10'

    const settings = [
        {
            title: 'Backend API',
            description: 'Express server connection status.',
            icon: Server,
            status: backendStatus,
        },
        {
            title: 'MySQL Database',
            description: 'Database connectivity status.',
            icon: Database,
            status: databaseStatus,
        },
        {
            title: 'AI Engine',
            description: 'Gemini AI generates SQL queries and explains results.',
            icon: BrainCircuit,
            status: aiStatus,
        },
        {
            title: 'Query Security',
            description: 'Read-only SQL validation protects your database.',
            icon: ShieldCheck,
            status: securityStatus,
        },
    ]

    return (
        <div className="mx-auto max-w-5xl space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Settings</h1>
                    <p className="mt-2 text-slate-400">
                        Manage your AskMyData workspace configuration.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={checkConnections}
                    disabled={checking}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition hover:bg-white/10 disabled:opacity-50"
                >
                    <RefreshCw size={16} className={checking ? 'animate-spin' : ''} />
                    Refresh Status
                </button>
            </div>

            <div className="space-y-4">
                {settings.map((item) => {
                    const Icon = item.icon

                    return (
                        <div
                            key={item.title}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0d1422] p-5"
                        >
                            <div className="flex items-center gap-4">
                                <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
                                    <Icon size={22} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">{item.title}</h3>
                                    <p className="mt-1 text-sm text-slate-400">
                                        {item.description}
                                    </p>
                                </div>
                            </div>

                            <span
                                className={`rounded-lg px-3 py-2 text-xs ${statusColor(item.status)}`}
                            >
                                {item.status}
                            </span>
                        </div>
                    )
                })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-6">
                <h2 className="text-lg font-semibold text-white">Query History</h2>
                <p className="mt-2 text-sm text-slate-400">
                    Saved queries in this browser: {historyCount}
                </p>

                <button
                    type="button"
                    onClick={handleClearHistory}
                    disabled={historyCount === 0}
                    className="mt-5 flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300 transition hover:bg-red-400/20 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <Trash2 size={17} />
                    Clear All History
                </button>

                {message && (
                    <p className="mt-4 flex items-center gap-2 text-sm text-emerald-400">
                        <CheckCircle2 size={16} />
                        {message}
                    </p>
                )}
            </div>
        </div>
    )
}
