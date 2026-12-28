
import { Database, Download } from 'lucide-react'

export default function QueryResultTable({ rows = [] }) {
    if (!Array.isArray(rows) || rows.length === 0) {
        return (
            <div className="rounded-xl border border-white/10 bg-[#0d1422] p-8 text-center">
                <Database size={28} className="mx-auto mb-3 text-slate-500" />
                <p className="text-sm text-slate-400">
                    No matching records found.
                </p>
            </div>
        )
    }

    const columns = Object.keys(rows[0])

    const formatValue = (value) => {
        if (value === null || value === undefined) return '—'
        if (typeof value === 'object') return JSON.stringify(value)
        return String(value)
    }

    const escapeCSV = (value) => {
        const formattedValue = formatValue(value)
        return `"${formattedValue.replace(/"/g, '""')}"`
    }

    const handleExport = () => {
        const csvRows = [
            columns.map(escapeCSV).join(','),
            ...rows.map((row) =>
                columns.map((column) => escapeCSV(row[column])).join(',')
            ),
        ]

        const csvContent = '\uFEFF' + csvRows.join('\r\n')
        const blob = new Blob([csvContent], {
            type: 'text/csv;charset=utf-8;',
        })

        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')

        link.href = url
        link.download = `askmydata-results-${new Date().toISOString().slice(0, 10)}.csv`

        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        URL.revokeObjectURL(url)
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1422]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2">
                    <Database size={18} className="text-cyan-400" />
                    <h3 className="font-semibold text-white">Query Results</h3>
                    <span className="rounded-lg bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                        {rows.length} rows
                    </span>
                </div>

                <button
                    type="button"
                    onClick={handleExport}
                    className="flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-xs font-medium text-cyan-300 transition hover:bg-cyan-400/20"
                >
                    <Download size={15} />
                    Export CSV
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-max text-left text-sm">
                    <thead>
                        <tr className="border-b border-white/10 bg-white/[0.02] text-slate-400">
                            {columns.map((column) => (
                                <th key={column} className="px-5 py-4 font-medium">
                                    {column.replace(/_/g, ' ')}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {rows.map((row, index) => (
                            <tr
                                key={index}
                                className="border-b border-white/5 transition hover:bg-white/[0.02] last:border-0"
                            >
                                {columns.map((column) => (
                                    <td key={column} className="px-5 py-4 text-slate-300">
                                        {formatValue(row[column])}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
