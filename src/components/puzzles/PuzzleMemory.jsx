import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutGrid } from 'lucide-react'

export default function PuzzleMemory({ level, onComplete }) {
  const [cards, setCards] = useState([])
  const [flipped, setFlipped] = useState([])
  const [solved, setSolved] = useState([])

  const FAKE_WORDS = [
    "SUN", "MOON", "STAR", "TREE", "CAR", "BOOK", "FISH", "BIRD",
    "FIRE", "WATER", "WIND", "ROCK", "KING", "GOLD", "IRON", "TIME",
    "LION", "BEAR", "DUCK", "FROG", "ROSE", "NEST", "LAMP", "YARD"
  ]

  useEffect(() => {
    const ans = (level.answer || 'APPLE')
    const fakes = FAKE_WORDS
      .filter(w => w.toUpperCase() !== ans.toUpperCase())
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)

    const allPairs = [
      { id: 1, val: ans.toLowerCase() }, { id: 1, val: ans.toUpperCase() },
      { id: 2, val: fakes[0].toLowerCase() }, { id: 2, val: fakes[0] },
      { id: 3, val: fakes[1].toLowerCase() }, { id: 3, val: fakes[1] },
      { id: 4, val: fakes[2].toLowerCase() }, { id: 4, val: fakes[2] }
    ]

    setCards(allPairs.sort(() => Math.random() - 0.5))
    setFlipped([])
    setSolved([])
  }, [level])

  const handleFlip = (i) => {
    if (flipped.length === 2 || solved.includes(i) || flipped.includes(i)) return
    
    const newFlipped = [...flipped, i]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped
      if (cards[first].id === cards[second].id) {
        const newSolved = [...solved, first, second]
        setSolved(newSolved)
        setFlipped([])
        if (newSolved.length === cards.length) {
          onComplete(level.answer)
        }
      } else {
        setTimeout(() => setFlipped([]), 1000)
      }
    }
  }

  return (
    <div className="theme-modern" style={{ padding: '2rem', borderRadius: '24px', textAlign: 'center' }}>
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', fontWeight: 800 }}>
        <LayoutGrid className="pulse-glow" /> MEMORY_SYNC_PROTOCOL
      </div>

      <div style={{ 
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', maxWidth: '500px', margin: '0 auto' 
      }}>
        {cards.map((card, i) => {
          const isFlipped = flipped.includes(i) || solved.includes(i)
          return (
            <motion.div
              key={i}
              whileHover={{ scale: isFlipped ? 1 : 1.05 }}
              onClick={() => handleFlip(i)}
              style={{
                height: '100px',
                background: isFlipped ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                cursor: isFlipped ? 'default' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.9rem',
                fontWeight: 800,
                color: isFlipped ? 'white' : 'transparent',
                textAlign: 'center',
                padding: '5px'
              }}
            >
              {isFlipped ? card.val : '?'}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
