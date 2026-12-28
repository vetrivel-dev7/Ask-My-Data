
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts'

export default function QueryChart({
    rows = [],
    xKey,
    yKey,
    title = 'Data Visualization',
}) {
    if (!Array.isArray(rows) || rows.length === 0 || !xKey || !yKey) {
        return null
    }

    const chartData = rows
        .map((row) => ({
            name: String(row[xKey] ?? 'Unknown'),
            value: Number(row[yKey]),
        }))
        .filter((item) => Number.isFinite(item.value))

    if (chartData.length === 0) return null

    return (
        <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-6">
            <h3 className="mb-6 font-semibold text-white">
                {title}
            </h3>

            <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#263244"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="name"
                            stroke="#94a3b8"
                            tick={{ fontSize: 12 }}
                        />

                        <YAxis
                            stroke="#94a3b8"
                            tick={{ fontSize: 12 }}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#111c2e',
                                border: '1px solid #334155',
                                borderRadius: '12px',
                                color: '#fff',
                            }}
                        />

                        <Bar
                            dataKey="value"
                            fill="#22d3ee"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
