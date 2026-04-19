import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Scale } from 'lucide-react'

export default function PuzzlePhysics({ level, onComplete }) {
  const targetWord = level.answer.toUpperCase()
  const [rightWeight, setRightWeight] = useState(0)
  const [completed, setCompleted] = useState(false)
  
  // Custom physics logic: Word weight is length * constant
  const wordWeight = targetWord.length * 10
  
  const addWeight = (w) => {
    if (completed) return
    setRightWeight(prev => prev + w)
  }

  const resetWeight = () => {
    if (completed) return
    setRightWeight(0)
  }

  useEffect(() => {
    if (rightWeight === wordWeight && !completed) {
      setCompleted(true)
      setTimeout(() => onComplete(level.answer), 1000)
    } else if (rightWeight > wordWeight) {
      // Overloaded! Shake and reset
      setTimeout(() => setRightWeight(0), 500)
    }
  }, [rightWeight, wordWeight, completed, onComplete, level.answer])

  // Calculate tilt. Positive means right side is heavier.
  const diff = rightWeight - wordWeight
  // We'll limit tilt to max 20 degrees
  const tiltAngle = Math.max(-20, Math.min(20, diff))

  return (
    <div className="theme-industrial" style={{ padding: '2rem', borderRadius: '24px', textAlign: 'center' }}>
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem', fontWeight: 800 }}>
        <Scale className="pulse-glow" /> GRAVITY_BALANCE_PROTOCOL
      </div>

      <div style={{ position: 'relative', height: '250px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* The Balance Beam Pivot */}
        <div style={{ position: 'absolute', top: '50%', marginTop: '-10px', width: '0', height: '0', borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderBottom: '40px solid var(--glass-border)' }} />
        
        {/* The Beam */}
        <motion.div 
          animate={{ rotate: tiltAngle }}
          transition={{ type: "spring", stiffness: 100, damping: 10 }}
          style={{ width: '80%', height: '10px', background: 'var(--primary)', position: 'absolute', top: '50%', marginTop: '-10px', transformOrigin: 'center' }}
        >
          {/* Left Pan (Word) */}
          <div style={{ position: 'absolute', left: 0, top: '10px', transform: 'translateX(-50%)' }}>
            <div style={{ width: '2px', height: '50px', background: 'rgba(255,255,255,0.5)', margin: '0 auto' }} />
            <div style={{ 
              background: 'rgba(0,0,0,0.8)', border: '2px solid var(--primary)', borderRadius: '8px',
              padding: '10px', minWidth: '80px', color: 'white', fontWeight: 900,
              boxShadow: '0 0 15px rgba(0,255,159,0.3)'
            }}>
              {targetWord}
            </div>
          </div>

          {/* Right Pan (Weights) */}
          <div style={{ position: 'absolute', right: 0, top: '10px', transform: 'translateX(50%)' }}>
            <div style={{ width: '2px', height: '50px', background: 'rgba(255,255,255,0.5)', margin: '0 auto' }} />
            <div style={{ 
              background: rightWeight > wordWeight ? 'rgba(255,0,0,0.2)' : 'rgba(255,255,255,0.1)', 
              border: `2px solid ${rightWeight > wordWeight ? 'red' : 'var(--glass-border)'}`, 
              borderRadius: '8px',
              padding: '10px', minWidth: '80px', color: 'white', fontWeight: 900
            }}>
              {rightWeight} kg
            </div>
          </div>
        </motion.div>

      </div>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button className="glass-button" onClick={() => addWeight(5)} disabled={completed} style={{ padding: '10px 20px', fontSize: '1.2rem', fontWeight: 800 }}>+ 5kg</button>
        <button className="glass-button" onClick={() => addWeight(10)} disabled={completed} style={{ padding: '10px 20px', fontSize: '1.2rem', fontWeight: 800 }}>+ 10kg</button>
        <button className="glass-button" onClick={() => addWeight(50)} disabled={completed} style={{ padding: '10px 20px', fontSize: '1.2rem', fontWeight: 800 }}>+ 50kg</button>
        <button className="primary-button" onClick={resetWeight} disabled={completed}>RESET</button>
      </div>
      <p style={{ marginTop: '2rem', opacity: 0.5 }}>Balance the scale accurately. Find the word's mass.</p>
    </div>
  )
}
