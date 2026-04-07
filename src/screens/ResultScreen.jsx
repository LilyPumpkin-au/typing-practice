import { NUM_QUESTIONS } from '../data/questions'

export default function ResultScreen({ results, onRestart }) {
  const { list, totalTime, accuracy, avgSpc, rank, correctCount } = results

  return (
    <div className="w-full max-w-xl mx-auto text-white text-center">
      <div className="text-7xl mb-3 pop">{rank.emoji}</div>
      <div className={`inline-block bg-gradient-to-r ${rank.color} text-transparent bg-clip-text font-black text-4xl mb-1`}>
        {rank.name}
      </div>
      <p className="text-slate-400 mb-6">{rank.sub}</p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {[
          ['正解数',      `${correctCount} / ${NUM_QUESTIONS} 問`],
          ['正確率',      `${accuracy.toFixed(1)} %`],
          ['総回答時間',  `${totalTime.toFixed(1)} 秒`],
          ['1文字あたり', `${avgSpc.toFixed(2)} 秒`],
        ].map(([label, val]) => (
          <div key={label} className="bg-slate-800 rounded-xl p-4">
            <div className="text-slate-400 text-xs mb-1">{label}</div>
            <div className="text-2xl font-black">{val}</div>
          </div>
        ))}
      </div>

      <div className="bg-slate-800 rounded-2xl p-5 mb-6 text-left">
        <div className="text-xs text-slate-400 mb-2">💡 一言アドバイス</div>
        <p className="text-slate-200 leading-relaxed">{rank.advice}</p>
      </div>

      <div className="bg-slate-800 rounded-2xl p-4 mb-6 text-left max-h-48 overflow-y-auto">
        <div className="text-xs text-slate-400 mb-3">問題ごとの結果</div>
        {list.map((r, i) => (
          <div key={i} className="flex items-center gap-2 text-sm py-1 border-b border-slate-700 last:border-0">
            <span className={r.correct ? 'text-emerald-400' : 'text-red-400'}>{r.correct ? '✓' : '✗'}</span>
            <span className="text-slate-400 w-12 shrink-0">第{i + 1}問</span>
            <span className="text-slate-300 truncate text-xs flex-1">{r.text.slice(0, 20)}…</span>
            <span className="text-slate-500 text-xs shrink-0">{r.time.toFixed(1)}s</span>
          </div>
        ))}
      </div>

      <button
        onClick={onRestart}
        className="bg-emerald-500 hover:bg-emerald-400 text-white font-black text-lg px-8 py-3 rounded-2xl shadow-lg transition-all active:scale-95"
      >
        もう一度挑戦
      </button>
    </div>
  )
}
