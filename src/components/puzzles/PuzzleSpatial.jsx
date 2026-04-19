import { useState } from 'react'
import { motion } from 'framer-motion'
import { Map } from 'lucide-react'

export default function PuzzleSpatial({ level, onComplete }) {
  const [path, setPath] = useState([])
  const targetPath = level.targetPath || []
  const gridSize = level.gridSize || 3
  const grid = level.grid || ["A", "B", "C", "D", "E", "F", "G", "H", "I"]

  const handleCellClick = (x, y, char) => {
    const nextIndex = path.length
    if (targetPath[nextIndex]?.char.toUpperCase() === char.toUpperCase() && targetPath[nextIndex]?.x === x && targetPath[nextIndex]?.y === y) {
      const newPath = [...path, { x, y }]
      setPath(newPath)
      if (newPath.length === targetPath.length) {
        // add a visual delay before complete
        setTimeout(() => onComplete(level.answer), 500)
      }
    } else {
      setPath([]) // Reset on wrong step
    }
  }

  // Calculate coordinates for SVG polyline
  // Cell is 60x60, gap is 8px. Center of cell x is: x * (60 + 8) + 30
  const getCenter = (coord) => coord * 68 + 30

  const polylinePoints = path.map(p => `${getCenter(p.x)},${getCenter(p.y)}`).join(' ')

  return (
    <div className="theme-ancient" style={{ padding: '2rem', borderRadius: '24px', textAlign: 'center', position: 'relative' }}>
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', fontWeight: 800 }}>
        <Map className="pulse-glow" /> SPATIAL_NAVIGATION_LOCKED
      </div>

      <div style={{ position: 'relative', display: 'inline-block', padding: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '15px' }}>
        
        {/* Connection Lasers */}
        <svg style={{ position: 'absolute', top: 15, left: 15, width: gridSize*68, height: gridSize*68, pointerEvents: 'none', zIndex: 1 }}>
          {path.length > 1 && (
            <polyline
              points={polylinePoints}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 8px var(--primary))', opacity: 0.8 }}
            />
          )}
        </svg>

        <div style={{ 
          display: 'grid', gridTemplateColumns: `repeat(${gridSize}, 60px)`, gap: '8px', position: 'relative', zIndex: 2
        }}>
          {grid.map((cell, i) => {
            const x = i % gridSize
            const y = Math.floor(i / gridSize)
            const isSelected = path.some(p => p.x === x && p.y === y)
            
            return (
              <motion.div
                key={i}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleCellClick(x, y, cell)}
                style={{
                  width: '60px', height: '60px',
                  background: isSelected ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                  border: '2px solid',
                  borderColor: isSelected ? 'var(--primary)' : 'var(--glass-border)',
                  borderRadius: '50%', // Circle looks better with lines
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', fontWeight: 900, cursor: 'pointer',
                  color: isSelected ? 'black' : 'white',
                  boxShadow: isSelected ? '0 0 15px var(--primary)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                {cell}
              </motion.div>
            )
          })}
        </div>
      </div>
      <p style={{ marginTop: '2rem', opacity: 0.5, fontSize: '0.9rem' }}>Trace the correct pattern. Don't break the laser.</p>
    </div>
  )
}
