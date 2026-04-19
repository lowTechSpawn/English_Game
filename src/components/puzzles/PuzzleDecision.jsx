import { useState } from 'react'
import { motion } from 'framer-motion'
import { GitBranch } from 'lucide-react'

export default function PuzzleDecision({ level, onComplete }) {
  const [selected, setSelected] = useState(null)
  const branches = level.branches || [
    { label: "Vibrate", val: "shiver", correct: true },
    { label: "Burn", val: "scorch", correct: false }
  ]

  const handleSelect = (branch) => {
    setSelected(branch.val)
    if (branch.correct) {
      onComplete(level.answer)
    } else {
      setTimeout(() => setSelected(null), 500)
    }
  }

  return (
    <div className="theme-noir" style={{ padding: '3rem', borderRadius: '24px', textAlign: 'center' }}>
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', fontWeight: 800 }}>
        <GitBranch className="pulse-glow" /> NARRATIVE_BRANCH_DECISION
      </div>

      <p style={{ marginBottom: '2.5rem', fontSize: '1.25rem', opacity: 0.8 }}>{level.prompt || "Choose the correct synonym for the situation:"}</p>

      <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
        {branches.map((b, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(b)}
            className="glass-button"
            style={{ 
              padding: '1.5rem 2rem', width: '200px', 
              border: selected === b.val ? '2px solid var(--primary)' : '1px solid var(--glass-border)',
              background: selected === b.val ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)'
            }}
          >
            <div style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.5rem' }}>{b.label}</div>
            <div style={{ fontSize: '0.8rem', opacity: 0.5 }}>{b.val.toUpperCase()}</div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
