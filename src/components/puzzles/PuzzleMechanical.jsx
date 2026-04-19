import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Settings } from 'lucide-react'

export default function PuzzleMechanical({ level, onComplete }) {
  const targetWord = level.answer.toUpperCase()
  const [gears, setGears] = useState([])
  const [completed, setCompleted] = useState(false)

  // Initialize gears by splitting word
  useEffect(() => {
    const parts = []
    if (targetWord.length <= 3) {
      parts.push(targetWord)
    } else {
      const mid = Math.floor(targetWord.length / 2)
      parts.push(targetWord.slice(0, mid))
      parts.push(targetWord.slice(mid))
    }

    const newGears = parts.map((part, i) => {
      // Random starting rotation (multiple of 90, but not 0)
      const startRot = [90, 180, 270][Math.floor(Math.random() * 3)]
      return { id: i, text: part, rotation: startRot, targetRotation: 0 }
    })
    setGears(newGears)
    setCompleted(false)
  }, [targetWord])

  const handleRotate = (index) => {
    if (completed) return
    const newGears = gears.map((g, i) => {
      if (i === index) {
        return { ...g, rotation: (g.rotation + 90) % 360 }
      } else if (i === index + 1) {
        // Connected gear rotates in opposite direction
        return { ...g, rotation: (g.rotation - 90 + 360) % 360 }
      }
      return g
    })
    setGears(newGears)

    // Check if all gears are aligned
    const isSolved = newGears.every(g => g.rotation === g.targetRotation)
    if (isSolved) {
      setCompleted(true)
      setTimeout(() => onComplete(level.answer), 800)
    }
  }

  return (
    <div className="theme-industrial" style={{ padding: '2rem', borderRadius: '24px', textAlign: 'center' }}>
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem', fontWeight: 800 }}>
        <Settings className={completed ? "pulse-glow" : ""} /> GEAR_SYNCHRONIZATION
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
        {/* Alignment Laser */}
        <div style={{ 
          position: 'absolute', top: '50%', left: '10%', right: '10%', height: '2px', 
          background: completed ? 'var(--primary)' : 'rgba(255,255,255,0.1)', 
          transform: 'translateY(-50%)', zIndex: 0,
          boxShadow: completed ? '0 0 10px var(--primary)' : 'none'
        }} />

        {gears.map((gear, i) => {
          // Are the letters upright? (rot = 0 or close to it? For simplicity, we just rotate the wrapper but keep text upright if we wanted, or rotate everything.)
          // We will rotate everything. So when rot=0, it's correct.
          return (
            <div key={gear.id} style={{ zIndex: 1, position: 'relative' }}>
              <motion.div
                animate={{ rotate: gear.rotation }}
                onClick={() => handleRotate(i)}
                style={{
                  width: '120px', height: '120px',
                  background: 'var(--glass-bg)',
                  border: `4px dashed ${gear.rotation === 0 ? 'var(--primary)' : 'var(--glass-border)'}`,
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: gear.rotation === 0 ? '0 0 20px var(--primary)' : '0 10px 30px rgba(0,0,0,0.5)'
                }}
              >
                {/* The connection notch */}
                <div style={{ position: 'absolute', top: -4, width: '20px', height: '10px', background: gear.rotation === 0 ? 'var(--primary)' : 'rgba(255,255,255,0.2)' }} />
                
                {/* The text inside */}
                <span style={{ fontSize: '1.5rem', fontWeight: 900, color: gear.rotation === 0 ? 'var(--primary)' : 'white' }}>
                  {gear.text}
                </span>
              </motion.div>
            </div>
          )
        })}
      </div>
      <p style={{ marginTop: '3rem', opacity: 0.5 }}>Rotate the gears until the parts align perfectly with the laser.</p>
    </div>
  )
}
