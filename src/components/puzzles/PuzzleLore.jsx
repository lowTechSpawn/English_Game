import { useState, useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'

const LORE_TEMPLATES = [
  "In the ancient chronicles of Grammatica, it was written that a {WORD} would one day descend from the heavens to bring balance. The scholars debated whether the {WORD} was a metaphor or a tangible artifact.",
  "Deep within the ruins of Syntactica, an inscription reads: Beware the curse of the {WORD}. Only those who understand the true nature of the {WORD} may pass unharmed.",
  "The legend of the lost {WORD} has been passed down for generations. Many brave souls ventured into the dark to find the {WORD}, but only silence returned.",
  "To unlock the celestial gate, you must offer a {WORD} at the altar of Verbum. The {WORD} is said to hold the power of creation itself."
]

export default function PuzzleLore({ level, onComplete }) {
  const [revealedIndex, setRevealedIndex] = useState(null)
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })
  const containerRef = useRef(null)
  
  // Build a paragraph using a template
  const story = useMemo(() => {
    const template = LORE_TEMPLATES[Math.floor(Math.random() * LORE_TEMPLATES.length)]
    // Replace {WORD} with actual word
    const text = template.replace(/\{WORD\}/g, level.answer.toUpperCase())
    return text.split(' ')
  }, [level.answer])

  const handleMouseMove = (e) => {
    if (!containerRef.current || revealedIndex !== null) return
    const rect = containerRef.current.getBoundingClientRect()
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  const handleWordClick = (wordRaw, index) => {
    const wordClean = wordRaw.replace(/[^A-Z]/gi, '').toLowerCase()
    if (wordClean === level.answer.toLowerCase()) {
      setRevealedIndex(index)
      // Illuminate everything when found
      setTimeout(() => {
        onComplete(level.answer)
      }, 1500)
    }
  }

  return (
    <div className="theme-ancient" style={{ padding: '3rem', borderRadius: '24px', textAlign: 'center' }}>
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', fontWeight: 800 }}>
        <BookOpen className="pulse-glow" /> THE_DARK_ARCHIVES
      </div>

      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePos({ x: -1000, y: -1000 })}
        style={{ 
          position: 'relative',
          background: '#050505', // Pitch black room
          padding: '2.5rem', borderRadius: '12px', 
          border: '1px solid var(--glass-border)', textAlign: 'left',
          minHeight: '200px', lineHeight: '2',
          cursor: revealedIndex === null ? 'none' : 'default', // Hide real cursor for flashlight feel, except when won
          overflow: 'hidden'
        }}
      >
        {revealedIndex === null && (
          <div style={{
            position: 'absolute', pointerEvents: 'none',
            left: mousePos.x, top: mousePos.y,
            transform: 'translate(-50%, -50%)',
            width: '150px', height: '150px',
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
            boxShadow: '0 0 50px rgba(255,255,255,0.05)',
            borderRadius: '50%', zIndex: 0
          }} />
        )}

        <div style={{
          position: 'relative', zIndex: 1,
          maskImage: revealedIndex !== null 
            ? 'none' 
            : `radial-gradient(circle 100px at ${mousePos.x}px ${mousePos.y}px, black 30%, transparent 100%)`,
          WebkitMaskImage: revealedIndex !== null 
            ? 'none' 
            : `radial-gradient(circle 100px at ${mousePos.x}px ${mousePos.y}px, black 30%, transparent 100%)`,
          transition: 'mask-image 0.1s, -webkit-mask-image 0.1s'
        }}>
          {story.map((word, i) => {
            const isTarget = word.replace(/[^A-Z]/gi, '').toLowerCase() === level.answer.toLowerCase();
            return (
              <motion.span 
                key={i}
                whileHover={revealedIndex === null ? { scale: 1.1, color: isTarget ? '#fff' : '#ccc' } : {}}
                onClick={() => handleWordClick(word, i)}
                style={{ 
                  display: 'inline-block', margin: '0 5px', padding: '0 4px', borderRadius: '4px',
                  color: revealedIndex === i ? 'var(--primary)' : '#aaa',
                  fontWeight: revealedIndex === i ? 900 : 400,
                  textShadow: revealedIndex === i ? '0 0 10px var(--primary)' : 'none',
                  cursor: revealedIndex === null ? 'crosshair' : 'default',
                  transition: 'color 0.2s'
                }}
              >
                {word}
              </motion.span>
            )
          })}
        </div>
      </div>
      <p style={{ marginTop: '1.5rem', opacity: 0.5 }}>Use your light source to inspect the dark archives.</p>
    </div>
  )
}
