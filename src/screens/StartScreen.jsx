import { RANKS } from '../data/ranks'
import { NUM_QUESTIONS, QUESTION_POOL } from '../data/questions'

export default function StartScreen({ onStart }) {
  return (
    <div className="text-center text-white max-w-xl mx-auto">
      <div className="text-6xl mb-4">💴</div>
      <h1 className="text-3xl font-black mb-2">お金の知識タイピング</h1>
      <p className="text-slate-400 mb-8">
        全{NUM_QUESTIONS}問（{QUESTION_POOL.length}問からランダム出題）／ 日本語入力で挑戦しよう
      </p>
      <div className="bg-slate-800 rounded-2xl p-6 mb-8 text-left space-y-2 text-sm text-slate-300">
        {RANKS.map((r) => (
          <div key={r.name} className="flex items-center gap-3">
            <span className="text-xl">{r.emoji}</span>
            <span className="font-bold w-16">{r.name}</span>
            <span className="text-slate-500 text-xs">{r.sub}</span>
          </div>
        ))}
      </div>
      <button
        onClick={onStart}
        className="bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xl px-10 py-4 rounded-2xl shadow-lg transition-all active:scale-95"
      >
        スタート
      </button>
    </div>
  )
}
