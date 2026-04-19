import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal } from 'lucide-react'

export default function PuzzleHacker({ level, status, onComplete }) {
  const targetWord = level.answer.toUpperCase()
  const [revealedIndices, setRevealedIndices] = useState([])
  const [displayChars, setDisplayChars] = useState(targetWord.split('').map(() => '#'))

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'

  useEffect(() => {
    const interval = setInterval(() => {
      if (status === 'correct') return
      
      setDisplayChars(prev => prev.map((char, i) => {
        if (revealedIndices.includes(i)) return targetWord[i]
        return chars[Math.floor(Math.random() * chars.length)]
      }))
    }, 100)

    return () => clearInterval(interval)
  }, [revealedIndices, status, targetWord])

  const handleSlotClick = (index) => {
    if (status === 'correct' || revealedIndices.includes(index)) return
    
    // In Hacker mode, clicking reveals the letter but might trigger a "cooldown"
    setRevealedIndices(prev => {
      const next = [...prev, index]
      if (next.length === targetWord.length) {
        onComplete(level.answer)
      }
      return next
    })
  }

  return (
    <div style={{ padding: '2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem' }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '1rem', 
        padding: '0.75rem 1.5rem', 
        background: 'rgba(16, 185, 129, 0.1)', 
        borderRadius: '12px',
        border: '1px solid rgba(16, 185, 129, 0.2)',
        color: 'var(--success)',
        fontFamily: 'monospace'
      }}>
        <Terminal size={18} />
        <span style={{ fontWeight: 700, letterSpacing: '2px' }}>DECRYPTING_PROTOCOL_V4</span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
        {targetWord.split('').map((char, index) => {
          const isRevealed = revealedIndices.includes(index)
          return (
            <motion.div
              key={index}
              whileHover={{ scale: isRevealed ? 1 : 1.1 }}
              whileTap={{ scale: isRevealed ? 1 : 0.9 }}
              onClick={() => handleSlotClick(index)}
              style={{
                width: '60px',
                height: '70px',
                background: isRevealed ? 'rgba(16, 185, 129, 0.2)' : 'rgba(0,0,0,0.3)',
                border: '2px solid',
                borderColor: isRevealed ? 'var(--success)' : 'rgba(255,255,255,0.1)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.75rem',
                fontWeight: 900,
                color: isRevealed ? 'var(--success)' : 'rgba(255,255,255,0.3)',
                fontFamily: 'monospace',
                cursor: isRevealed ? 'default' : 'pointer',
                boxShadow: isRevealed ? '0 0 15px var(--success)' : 'none',
                textShadow: isRevealed ? '0 0 8px var(--success)' : 'none',
                transition: 'all 0.2s ease'
              }}
            >
              {displayChars[index]}
            </motion.div>
          )
        })}
      </div>

      <p style={{ 
        opacity: 0.5, 
        fontSize: '0.9rem', 
        textAlign: 'center',
        color: 'var(--success)',
        fontFamily: 'monospace'
      }}>
        [ STATUS: {revealedIndices.length}/{targetWord.length} BITS EXTRACTED ]
      </p>
    </div>
  )
}
