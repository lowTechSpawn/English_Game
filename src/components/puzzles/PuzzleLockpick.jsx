import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Key } from 'lucide-react'

export default function PuzzleLockpick({ level, status, onComplete }) {
  const answer = (level.answer || '').toUpperCase()
  const speed = level.difficultyParams?.speed || 100 // default speed
  const tolerance = level.difficultyParams?.tolerance || 15 // sweet spot height in %

  const [pins, setPins] = useState([])
  const [activePin, setActivePin] = useState(0)
  const [pickY, setPickY] = useState(0) // 0 to 100%
  const [errorFlash, setErrorFlash] = useState(false)
  
  const requestRef = useRef()
  const timeRef = useRef(0)
  const dirRef = useRef(1) // 1 down, -1 up
  const posRef = useRef(0)

  // Initialize pins
  useEffect(() => {
    if (!answer) return
    const newPins = answer.split('').map((char, i) => ({
      char,
      id: i,
      // Random safe zone Y center (20% to 80%)
      sweetSpot: 20 + Math.random() * 60,
      solved: false
    }))
    setPins(newPins)
    setActivePin(0)
    posRef.current = 0
  }, [answer])

  // Animation Loop for the pick
  const animate = useCallback((time) => {
    if (timeRef.current === 0) timeRef.current = time
    const deltaTime = time - timeRef.current
    timeRef.current = time

    if (status !== 'correct' && activePin < pins.length) {
      // Speed multiplier
      const speedMult = speed / 1000 // Convert to approx speed per ms
      posRef.current += dirRef.current * speedMult * deltaTime

      if (posRef.current >= 100) {
        posRef.current = 100
        dirRef.current = -1
      } else if (posRef.current <= 0) {
        posRef.current = 0
        dirRef.current = 1
      }
      setPickY(posRef.current)
    }

    requestRef.current = requestAnimationFrame(animate)
  }, [status, activePin, pins.length, speed])

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(requestRef.current)
  }, [animate])

  // Setup keydown listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (status === 'correct' || activePin >= pins.length) return
      
      // Only listen to a-z alphabet keys
      if (!/^[a-zA-Z]$/.test(e.key)) return

      const typedChar = e.key.toUpperCase()
      const currentPin = pins[activePin]
      
      // If they type the WRONG letter, reset everything completely!
      if (typedChar !== currentPin.char) {
        setErrorFlash(true)
        setTimeout(() => setErrorFlash(false), 300)
        setActivePin(0)
        setPins(prev => prev.map(p => ({ ...p, solved: false })))
        return
      }

      // If they typed the CORRECT letter, confirm instantly without checking timing
      setPins(prev => prev.map((p, i) => i === activePin ? { ...p, solved: true } : p))
      
      if (activePin + 1 === pins.length) {
        onComplete(level.answer)
      } else {
        setActivePin(prev => prev + 1)
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [status, activePin, pins, pickY, tolerance, level.answer, onComplete])

  return (
    <div className="theme-noir" style={{
      padding: '2rem', borderRadius: '24px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem'
    }}>
      
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 800 }}>
        <Key className="pulse-glow" /> SECURITY_OVERRIDE_ACTIVE
      </div>

      <AnimatePresence>
        {errorFlash && (
          <motion.div
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 0 }}
            style={{
              position: 'absolute', inset: 0, background: 'rgba(255,0,0,0.3)',
              borderRadius: '24px', pointerEvents: 'none', zIndex: 10
            }}
          />
        )}
      </AnimatePresence>

      <div style={{
        display: 'flex', gap: '1rem',
        background: 'rgba(0,0,0,0.4)', padding: '2rem',
        borderRadius: '16px', border: '2px solid rgba(255,255,255,0.05)',
        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8)'
      }}>
        {pins.map((pin, i) => {
          const isActive = i === activePin
          const isSolved = pin.solved

          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              
              {/* Pin Chamber */}
              <div style={{
                width: '40px', height: '200px',
                background: isActive ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.5)',
                border: isActive ? '2px solid var(--primary)' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: '20px', position: 'relative', overflow: 'hidden',
                transition: 'all 0.3s'
              }}>
                {/* Safe zone indicator */}
                <div style={{
                  position: 'absolute', width: '100%',
                  height: `${tolerance}%`,
                  top: `${pin.sweetSpot - tolerance / 2}%`,
                  background: isSolved ? 'var(--success)' : (isActive ? 'var(--primary)' : 'rgba(255,255,255,0.2)'),
                  opacity: isSolved || isActive ? 0.4 : 0.1,
                  boxShadow: isSolved || isActive ? '0 0 10px currentColor' : 'none'
                }} />

                {/* Moving Pick Target Line */}
                {isActive && (
                  <motion.div
                    style={{
                      position: 'absolute', width: '120%', left: '-10%',
                      height: '6px', background: 'white',
                      top: `${pickY}%`, transform: 'translateY(-50%)',
                      boxShadow: '0 0 10px white, 0 0 20px var(--primary)',
                      borderRadius: '3px'
                    }}
                  />
                )}

                {/* The "Pin" itself (metallic visual) */}
                <motion.div
                  initial={false}
                  animate={{
                    top: isSolved ? `${pin.sweetSpot}%` : '80%',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  style={{
                    position: 'absolute', width: '24px', height: '100px',
                    left: '8px', background: 'linear-gradient(90deg, #666, #aaa, #444)',
                    borderRadius: '12px', borderBottom: '4px solid #222',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.5)'
                  }}
                />
              </div>

              {/* Revealed letter */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  opacity: isSolved ? 1 : 0.2,
                  scale: isSolved ? 1 : 0.8
                }}
                style={{
                  width: '48px', height: '48px',
                  background: isSolved ? 'var(--primary)' : 'transparent',
                  color: isSolved ? 'black' : 'white',
                  border: '2px solid',
                  borderColor: isSolved ? 'var(--primary)' : 'rgba(255,255,255,0.2)',
                  borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', fontWeight: 900,
                  boxShadow: isSolved ? '0 0 20px var(--primary)' : 'none'
                }}
              >
                {isSolved ? pin.char : '?'}
              </motion.div>

            </div>
          )
        })}
      </div>

      <p style={{ opacity: 0.6, fontSize: '0.9rem', textAlign: 'center' }}>
        <strong>TYPE THE CORRECT LETTER</strong> to unlock each pin sequentially.
        <br/><span style={{opacity: 0.5, fontSize: '0.8rem'}}>Type the WRONG letter and your entire lock resets!</span>
      </p>

    </div>
  )
}
