import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, Lock, Unlock } from 'lucide-react'

const ALL_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*'

export default function PuzzleHackerV2({ level, status, onComplete }) {
  const targetWord = level.answer.toUpperCase()
  const [lockedIndices, setLockedIndices] = useState([])
  const [currentDisplay, setCurrentDisplay] = useState(targetWord.split('').map(() => '#'))
  const [glitch, setGlitch] = useState(false)
  
  // Difficulty parameters
  const spinSpeed = level.difficultyParams?.speed || 100 
  
  // Column spinning logic
  useEffect(() => {
    if (status === 'correct') return

    const interval = setInterval(() => {
      setCurrentDisplay(prev => prev.map((char, i) => {
        if (lockedIndices.includes(i)) return targetWord[i]
        // Filter out the target letter from random spin for better "hit" feel
        let randChar = ALL_CHARS[Math.floor(Math.random() * ALL_CHARS.length)]
        while (randChar === targetWord[i]) {
          randChar = ALL_CHARS[Math.floor(Math.random() * ALL_CHARS.length)]
        }
        return randChar
      }))
    }, spinSpeed)

    return () => clearInterval(interval)
  }, [lockedIndices, status, targetWord, spinSpeed])

  // Keyboard support (Free order)
  const handleKeyPress = useCallback((e) => {
    if (status === 'correct' || glitch) return
    
    // Normalize and filter key press for English typing with Vietnamese keyboards
    let rawKey = e.key.toUpperCase()
    // Convert e.g., 'Ă', 'Đ' to 'A', 'D' if typing Telex
    let key = rawKey.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/Đ/g, "D")
    
    // Ignore non-alphabet chars entirely
    if (!/^[A-Z]$/.test(key)) return
    
    console.log(`[HackerDebug] Processed Key: ${key} | Target: ${targetWord}`)
    
    // Find all indices where this key exists in target word
    const matchIndices = targetWord.split('').map((char, i) => char === key ? i : -1).filter(i => i !== -1)
    
    // Find the first index that is NOT locked
    const nextToLock = matchIndices.find(idx => !lockedIndices.includes(idx))

    if (nextToLock !== undefined) {
      setLockedIndices(prev => [...prev, nextToLock])
      // Force instant display update rather than waiting for next interval spin
      setCurrentDisplay(prev => prev.map((char, i) => i === nextToLock ? targetWord[i] : char))
    } else {
      // Wrong key -> Trigger glitch
      setGlitch(true)
      setTimeout(() => setGlitch(false), 300)
    }
  }, [targetWord, lockedIndices, glitch, status]) // Added status to dependencies

  // Completion effect
  useEffect(() => {
    if (lockedIndices.length === targetWord.length && targetWord.length > 0) {
      onComplete(level.answer)
    }
  }, [lockedIndices, targetWord, level.answer, onComplete])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [handleKeyPress])

  return (
    <div className="theme-cyber" style={{ 
      padding: '2rem', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      gap: '2.5rem',
      position: 'relative',
      borderRadius: '24px',
      overflow: 'hidden'
    }}>
      {/* Background Matrix Effect */}
      <div className="matrix-bg">
        {[...Array(10)].map((_, i) => (
          <div key={i} style={{ animation: `matrix-scroll ${3 + Math.random() * 5}s linear infinite` }}>
            {ALL_CHARS.split('').sort(() => Math.random() - 0.5).join('\n')}
          </div>
        ))}
      </div>

      <div style={{ zIndex: 1, display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--primary)' }}>
        <Terminal className="pulse-glow" />
        <span style={{ fontWeight: 800, letterSpacing: '4px', textShadow: '0 0 10px var(--primary)' }}>DECRYPT_MODE_V2.0</span>
      </div>

      <div style={{ zIndex: 1, display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {targetWord.split('').map((char, i) => {
          const isLocked = lockedIndices.includes(i)
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
              <motion.div
                style={{
                  width: '60px',
                  height: '80px',
                  background: isLocked ? 'rgba(0, 255, 159, 0.2)' : 'rgba(0, 0, 0, 0.5)',
                  border: `2px solid ${isLocked ? 'var(--primary)' : 'rgba(255, 255, 255, 0.1)'}`,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  fontWeight: 900,
                  fontFamily: 'monospace',
                  color: isLocked ? 'var(--primary)' : 'white',
                  cursor: isLocked ? 'default' : 'pointer',
                  boxShadow: isLocked ? '0 0 20px var(--primary)' : 'none',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Rolling animation simulation */}
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={currentDisplay[i]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.1 }}
                  >
                    {currentDisplay[i]}
                  </motion.span>
                </AnimatePresence>
              </motion.div>
              
              <div style={{ color: isLocked ? 'var(--primary)' : 'rgba(255,255,255,0.2)' }}>
                {isLocked ? <Lock size={20} /> : <Unlock size={20} />}
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ zIndex: 1, textAlign: 'center' }}>
        <div style={{ fontSize: '0.8rem', opacity: 0.5, marginBottom: '0.5rem' }}>SYSTEM_DECRYPTION_PROGRESS</div>
        <div style={{ width: '200px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(lockedIndices.length / targetWord.length) * 100}%` }}
            style={{ height: '100%', background: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' }}
          />
        </div>
      </div>
    </div>
  )
}
