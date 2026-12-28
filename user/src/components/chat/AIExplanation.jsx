import { Sparkles } from 'lucide-react'

export default function AIExplanation({ explanation = '' }) {
    return (
        <div className="rounded-2xl border border-cyan-400/10 bg-[#0d1422] p-6">
            <div className="mb-4 flex items-center gap-2">
                <div className="rounded-lg bg-cyan-400/10 p-2">
                    <Sparkles size={18} className="text-cyan-400" />
                </div>

                <h3 className="font-semibold text-white">
                    AI Explanation
                </h3>
            </div>

            <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                {explanation || 'No explanation available.'}
            </p>
        </div>
    )
}