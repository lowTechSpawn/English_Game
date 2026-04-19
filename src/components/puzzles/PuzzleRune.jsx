import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'

export default function PuzzleRune({ level, status, onComplete }) {
  const [inputSequence, setInputSequence] = useState([])
  const [shuffledLetters, setShuffledLetters] = useState([])
  const targetWord = level.answer.toLowerCase()

  useEffect(() => {
    // Prep letters with unique IDs for motion animations
    const letters = targetWord.split('').map((char, index) => ({
      id: `${char}-${index}-${Math.random()}`,
      char: char
    }))
    // Shuffle
    const shuffled = [...letters].sort(() => Math.random() - 0.5)
    setShuffledLetters(shuffled)
  }, [level])

  const handleLetterClick = (letterObj) => {
    if (status === 'correct' || inputSequence.find(l => l.id === letterObj.id)) return
    
    const nextSequence = [...inputSequence, letterObj]
    setInputSequence(nextSequence)

    const currentString = nextSequence.map(l => l.char).join('')
    
    // Check if we just finished the word correctly
    if (currentString === targetWord) {
      onComplete(level.answer)
    } else if (currentString.length === targetWord.length) {
      // Wrong sequence
      setTimeout(() => setInputSequence([]), 500)
    } else if (!targetWord.startsWith(currentString)) {
      // Early fail
      setTimeout(() => setInputSequence([]), 500)
    }
  }

  return (
    <div style={{ padding: '2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
      {/* Target Preview */}
      <div style={{ 
        display: 'flex', 
        gap: '0.5rem', 
        minHeight: '40px', 
        borderBottom: '2px solid rgba(255,255,255,0.1)',
        paddingBottom: '0.5rem',
        padding: '0 1rem'
      }}>
        {inputSequence.map((l, i) => (
          <motion.span 
            key={l.id} 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase' }}
          >
            {l.char}
          </motion.span>
        ))}
      </div>

      {/* Rune Circle */}
      <div style={{ 
        position: 'relative', 
        width: '280px', 
        height: '280px', 
        backgroundColor: 'rgba(99, 102, 241, 0.05)',
        borderRadius: '50%',
        border: '1px solid rgba(99, 102, 241, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Decorative inner circle */}
        <div style={{ 
          position: 'absolute', width: '70%', height: '70%', 
          borderRadius: '50%', border: '1px dashed rgba(255,255,255,0.05)',
          animation: 'spin 20s linear infinite'
        }} className="rune-inner" />

        {shuffledLetters.map((l, index) => {
          const total = shuffledLetters.length
          const angle = (index / total) * 2 * Math.PI - Math.PI / 2
          const radius = 100
          const x = Math.cos(angle) * radius
          const y = Math.sin(angle) * radius
          const isSelected = inputSequence.find(item => item.id === l.id)

          return (
            <motion.button
              key={l.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                x: x,
                y: y
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleLetterClick(l)}
              style={{
                position: 'absolute',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: isSelected ? 'var(--primary)' : 'var(--glass-bg)',
                border: '2px solid',
                borderColor: isSelected ? 'var(--primary)' : 'var(--glass-border)',
                color: 'white',
                fontSize: '1.25rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textTransform: 'uppercase',
                boxShadow: isSelected ? '0 0 20px var(--primary)' : 'none',
                transition: 'all 0.3s ease',
                zIndex: 2
              }}
            >
              {l.char}
            </motion.button>
          )
        })}
      </div>
      
      <p style={{ opacity: 0.5, fontSize: '0.9rem' }}>Tap the letters in the correct order to solve</p>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
