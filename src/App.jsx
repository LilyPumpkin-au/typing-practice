import { useState } from 'react'
import { pickQuestions } from './data/questions'
import { getRank } from './data/ranks'
import StartScreen from './screens/StartScreen'
import TypingScreen from './screens/TypingScreen'
import ResultScreen from './screens/ResultScreen'

export default function App() {
  const [phase, setPhase] = useState('start')       // 'start' | 'typing' | 'result'
  const [questions, setQuestions] = useState([])
  const [qIndex, setQIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [results, setResults] = useState([])
  const [qStart, setQStart] = useState(null)
  const [totalStart, setTotalStart] = useState(null)
  const [flash, setFlash] = useState(null)           // 'ok' | 'ng' | null

  const question = questions[qIndex] ?? ''

  function startGame() {
    setQuestions(pickQuestions())
    setPhase('typing')
    setQIndex(0)
    setTyped('')
    setResults([])
    setQStart(Date.now())
    setTotalStart(Date.now())
  }

  function handleInput(e) {
    const val = e.target.value
    setTyped(val)

    if (val.length < question.length) return

    const elapsed = (Date.now() - qStart) / 1000
    const correct = val === question
    setFlash(correct ? 'ok' : 'ng')
    setTimeout(() => setFlash(null), 400)

    const newResults = [...results, { correct, time: elapsed, len: question.length, text: question }]

    if (qIndex + 1 < questions.length) {
      setResults(newResults)
      setQIndex(qIndex + 1)
      setTyped('')
      setQStart(Date.now())
    } else {
      const totalTime = (Date.now() - totalStart) / 1000
      const totalChars = newResults.reduce((s, r) => s + r.len, 0)
      const correctCount = newResults.filter((r) => r.correct).length
      const accuracy = (correctCount / questions.length) * 100
      const avgSpc = totalTime / totalChars
      const rank = getRank(accuracy, avgSpc)
      setResults({ list: newResults, totalTime, accuracy, avgSpc, rank, correctCount })
      setPhase('result')
    }
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen flex items-center justify-center p-4">
      {phase === 'start'  && <StartScreen onStart={startGame} />}
      {phase === 'typing' && (
        <TypingScreen
          question={question}
          qIndex={qIndex}
          total={questions.length}
          typed={typed}
          flash={flash}
          onChange={handleInput}
        />
      )}
      {phase === 'result' && <ResultScreen results={results} onRestart={startGame} />}
    </div>
  )
}
