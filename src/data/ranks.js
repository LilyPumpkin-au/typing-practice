export const RANKS = [
  {
    minAcc: 93,
    maxSpc: 8,
    emoji: '🦁',
    name: 'ライオン',
    sub: 'マネーマスター・超高速',
    advice: 'あなたはすでにお金の達人！資産を時間に働かせ、さらなる高みを目指そう。',
    color: 'from-yellow-400 to-orange-400',
  },
  {
    minAcc: 85,
    maxSpc: 13,
    emoji: '🐯',
    name: 'トラ',
    sub: 'スピードと正確さの使い手',
    advice: '素晴らしい！複利の力を信じて長期投資を継続しよう。',
    color: 'from-orange-400 to-red-400',
  },
  {
    minAcc: 73,
    maxSpc: 20,
    emoji: '🐼',
    name: 'パンダ',
    sub: '着実な実力者',
    advice: '安定感抜群！新NISAをフル活用して将来に備えましょう。',
    color: 'from-green-400 to-teal-400',
  },
  {
    minAcc: 55,
    maxSpc: 35,
    emoji: '🐬',
    name: 'イルカ',
    sub: '成長途中の挑戦者',
    advice: '着実に成長中！まずは家計の固定費を見直してみましょう。',
    color: 'from-blue-400 to-cyan-400',
  },
  {
    minAcc: 0,
    maxSpc: 999,
    emoji: '🐧',
    name: 'ペンギン',
    sub: '初心者',
    advice: '焦らず一歩ずつ！まず生活防衛資金を貯めることからスタートです。',
    color: 'from-slate-400 to-slate-500',
  },
]

export function getRank(accuracy, avgSpc) {
  for (const r of RANKS) {
    if (accuracy >= r.minAcc && avgSpc <= r.maxSpc) return r
  }
  return RANKS[RANKS.length - 1]
}
