import { useState } from 'react'
import { motion } from 'framer-motion'
import { Hammer } from 'lucide-react'

export default function PuzzleCrafting({ level, onComplete }) {
  const [parts, setParts] = useState(level.parts || [])
  const [crafted, setCrafted] = useState([])

  const handleCraft = (part, index) => {
    const newCrafted = [...crafted, part]
    setCrafted(newCrafted)
    const newParts = parts.filter((_, i) => i !== index)
    setParts(newParts)

    if (newCrafted.join('').toLowerCase() === level.answer.toLowerCase()) {
      onComplete(level.answer)
    } else if (newCrafted.length >= level.answer.length) {
      // Failed - reset
      setParts(level.parts)
      setCrafted([])
    }
  }

  return (
    <div className="theme-industrial" style={{ padding: '2rem', borderRadius: '24px', textAlign: 'center' }}>
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', fontWeight: 800 }}>
        <Hammer className="pulse-glow" /> WORD_FORGE_CRAFTING
      </div>

      <div style={{ padding: '2rem', background: 'rgba(0,0,0,0.5)', borderRadius: '15px', marginBottom: '2rem', minHeight: '80px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
        {crafted.map((p, i) => (
          <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--primary)' }}>
            {p}
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {parts.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleCraft(p, i)}
            style={{
              padding: '1.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
              borderRadius: '12px', cursor: 'pointer', fontSize: '1.25rem', fontWeight: 800
            }}
          >
            {p}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
