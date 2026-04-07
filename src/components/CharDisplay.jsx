export default function CharDisplay({ question, typed }) {
  return (
    <div className="text-2xl md:text-3xl font-bold tracking-widest leading-loose select-none">
      {question.split('').map((ch, i) => {
        let cls = 'pending-char'
        if (i < typed.length) cls = typed[i] === ch ? 'correct-char' : 'wrong-char'
        return <span key={i} className={cls}>{ch}</span>
      })}
    </div>
  )
}
