import { useRef, useEffect } from 'react'
import CharDisplay from '../components/CharDisplay'
import ProgressBar from '../components/ProgressBar'

export default function TypingScreen({ question, qIndex, total, typed, flash, onChange }) {
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [qIndex])

  const bgFlash =
    flash === 'ok' ? 'bg-emerald-900/40' :
    flash === 'ng' ? 'bg-red-900/40' :
    'bg-slate-800'

  return (
    <div className="w-full max-w-2xl mx-auto text-white">
      <ProgressBar current={qIndex} total={total} />
      <div className="flex justify-between text-sm text-slate-400 mb-4">
        <span>問 {qIndex + 1} / {total}</span>
        <span>{total - qIndex - 1} 問残り</span>
      </div>
      <div className={`rounded-2xl p-6 mb-6 transition-colors duration-150 ${bgFlash}`}>
        <CharDisplay question={question} typed={typed} />
      </div>
      <input
        ref={inputRef}
        value={typed}
        onChange={onChange}
        className="w-full bg-slate-700 text-white text-xl px-5 py-4 rounded-xl border-2 border-slate-600 focus:border-emerald-400 transition-colors outline-none"
        placeholder="ここに入力してください…"
        autoComplete="off"
        autoCorrect="off"
        spellCheck="false"
      />
      <p className="text-xs text-slate-500 mt-3 text-center">文章が完成すると自動で次へ進みます</p>
    </div>
  )
}
