import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock } from 'lucide-react'

export default function PuzzleTime({ level, onComplete }) {
  const targetWord = level.answer.toUpperCase()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [nodes, setNodes] = useState([])
  const [wrongNode, setWrongNode] = useState(null)
  const [timeLeft, setTimeLeft] = useState(targetWord.length * 2) // seconds limit

  // Generate nodes on load
  useEffect(() => {
    const newNodes = targetWord.split('').map((char, i) => ({
      id: `${char}-${i}`,
      char,
      index: i,
      x: Math.random() * 80 + 10, // 10% to 90%
      y: Math.random() * 70 + 15  // 15% to 85%
    }))
    // Shuffle them so they aren't predictably ordered in DOM
    setNodes(newNodes.sort(() => Math.random() - 0.5))
  }, [targetWord])

  // Countdown Timer
  useEffect(() => {
    if (currentIndex >= targetWord.length) return
    if (timeLeft <= 0) {
      onComplete('__TIMEOUT__') // Tell GameSession we failed/skipped explicitly
      return
    }
    const t = setInterval(() => setTimeLeft(prev => prev - 1), 1000)
    return () => clearInterval(t)
  }, [timeLeft, currentIndex, targetWord.length, onComplete])

  const handleNodeClick = (node) => {
    if (currentIndex >= targetWord.length) return

    if (node.index === currentIndex) {
      const nextIdx = currentIndex + 1
      setCurrentIndex(nextIdx)
      setTimeLeft(targetWord.length * 2) // Reset time to full when successful!
      if (nextIdx === targetWord.length) {
        setTimeout(() => onComplete(level.answer), 500)
      }
    } else {
      // Wrong click - only flash visually, allow retries!
      setWrongNode(node.id)
      setTimeout(() => setWrongNode(null), 300)
    }
  }

  return (
    <div className="theme-cyber" style={{ padding: '2rem', height: '400px', position: 'relative', borderRadius: '24px', overflow: 'hidden' }}>
      <div style={{ color: timeLeft <= 3 ? 'var(--error)' : 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', fontWeight: 800 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Clock className={timeLeft <= 3 ? "animate-shake" : "pulse-glow"} /> TEMPORAL_CAPTURE
        </div>
        <div style={{ fontSize: '1.5rem', color: timeLeft <= 3 ? 'var(--error)' : 'white' }}>
          00:0{timeLeft}
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1rem', height: '30px', fontSize: '1.5rem', letterSpacing: '8px' }}>
        {targetWord.split('').map((char, i) => (
          <span key={i} style={{ color: i < currentIndex ? 'var(--primary)' : 'rgba(255,255,255,0.2)' }}>
            {i < currentIndex ? char : '_'}
          </span>
        ))}
      </div>

      <div style={{ position: 'relative', width: '100%', height: '250px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px' }}>
        {nodes.map((node) => {
          const isClicked = currentIndex > node.index
          return (
            <AnimatePresence key={node.id}>
              {!isClicked && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1, left: `${node.x}%`, top: `${node.y}%` }}
                  exit={{ scale: 2, opacity: 0 }}
                  onClick={() => handleNodeClick(node)}
                  style={{
                    position: 'absolute',
                    width: '50px', height: '50px',
                    background: wrongNode === node.id ? 'var(--error)' : 'var(--glass-bg)',
                    border: `2px solid ${wrongNode === node.id ? 'red' : 'var(--primary)'}`,
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: `0 0 15px ${wrongNode === node.id ? 'red' : 'var(--primary)'}`,
                    fontSize: '1.25rem', fontWeight: 900, color: 'white',
                    transform: wrongNode === node.id ? 'translate(-50%, -50%) scale(1.1)' : 'translate(-50%, -50%)',
                    transition: 'all 0.2s ease-out'
                  }}
                >
                  {node.char}
                </motion.div>
              )}
            </AnimatePresence>
          )
        })}
      </div>
    </div>
  )
}
