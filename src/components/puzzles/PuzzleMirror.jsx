import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Sun, RotateCw } from 'lucide-react'

// Each segment of the laser gets a different color for visual flair
const SEGMENT_COLORS = [
  '#ff3e6b', '#ff8c00', '#ffd700', '#00ff9f',
  '#00cfff', '#ae7bff', '#ff6ec7'
]

export default function PuzzleMirror({ level, status, onComplete }) {
  const gridSize = level.gridSize || 7
  const [mirrors, setMirrors] = useState(level.mirrorData || [])
  const laserStart = level.laserStart || { x: 0, y: 0, dir: 'right' }

  // Overwrite targets locally to scatter them and fix the "win immediately" bug!
  // The generator uses a snake path sequence:
  const TRACK_7 = useMemo(() => [
    {x:1,y:0},{x:2,y:0},{x:3,y:0},{x:4,y:0},{x:5,y:0},
    {x:6,y:1},
    {x:5,y:2},{x:4,y:2},{x:3,y:2},{x:2,y:2},{x:1,y:2},
    {x:0,y:3},
    {x:1,y:4},{x:2,y:4},{x:3,y:4},{x:4,y:4},{x:5,y:4},
    {x:6,y:5},
    {x:5,y:6},{x:4,y:6},{x:3,y:6},{x:2,y:6},{x:1,y:6}
  ], [])

  // Generate a full spread of mirrors and targets for maximum complexity
  const [targets, setTargets] = useState([])

  // Complex level generation
  useEffect(() => {
      let word = (level.answer || '').toUpperCase()
      let letters = word.split('')
      if (letters.length === 0) return

      // 1. Force the FULL snake path (6 mirrors)
      const TRUE_MIRRORS = [
          { x: 6, y: 0, targetRotation: 0 },   // \ right→down
          { x: 6, y: 2, targetRotation: 90 },  // / down→left
          { x: 0, y: 2, targetRotation: 90 },  // / left→down  
          { x: 0, y: 4, targetRotation: 0 },   // \ down→right
          { x: 6, y: 4, targetRotation: 0 },   // \ right→down
          { x: 6, y: 6, targetRotation: 90 },  // / down→left
      ]

      // Scramble true mirrors initially
      const offsets = [90, 180, 270]
      const mainMirrors = TRUE_MIRRORS.map(m => {
          const rOffset = offsets[Math.floor(Math.random() * offsets.length)]
          return { ...m, rotation: (m.targetRotation + rOffset) % 360, isReal: true }
      })

      // 2. Distribute indices deeply across TRACK_7 (0 to 22)
      // We want to force the laser to go through many rows
      let indices = []
      // Partition TRACK_7 into segments by rows so we can guarantee spread
      // Rows: y=0 (0..4), y=2 (6..10), y=4 (12..16), y=6 (18..22)
      const pools = [
          [2, 3, 4],            // row 0 (skip starting immediately)
          [6, 7, 8, 9, 10],     // row 2
          [12, 13, 14, 15, 16], // row 4
          [18, 19, 20, 21, 22]  // row 6
      ]

      // Pick one index from as many pools as possible starting from the END
      // This ensures the laser MUST travel far!
      let poolOrder = [3, 2, 1, 0] // try from row 6, then row 4, etc
      
      letters.forEach((char, i) => {
          // cycle through pools backwards to distribute deeply
          let poolIdx = poolOrder[i % poolOrder.length];
          let pool = pools[poolIdx];
          
          if (pool.length > 0) {
              let r = Math.floor(Math.random() * pool.length);
              indices.push(pool[r]);
              pool.splice(r, 1);
          } else {
              // if pool empty, fallback to any available index > 1
              let remaining = pools.flat();
              let r = Math.floor(Math.random() * remaining.length);
              indices.push(remaining[r]);
              // manually remove
              for(let p of pools) {
                  let idxInP = p.indexOf(remaining[r]);
                  if (idxInP !== -1) p.splice(idxInP, 1);
              }
          }
      })
      
      indices.sort((a,b) => a - b)
      
      setTargets(letters.map((char, i) => ({
          x: TRACK_7[indices[i]].x,
          y: TRACK_7[indices[i]].y,
          char: char
      })))

      // 3. Add Fake/Decoy Mirrors
      const usedCells = new Set()
      TRACK_7.forEach(p => usedCells.add(`${p.x},${p.y}`))
      TRUE_MIRRORS.forEach(m => usedCells.add(`${m.x},${m.y}`))

      const fakeMirrors = []
      // Add 6 to 10 fake mirrors
      const numFakes = 6 + Math.floor(Math.random() * 5)
      
      let emptyCells = []
      for (let x = 0; x < gridSize; x++) {
          for (let y = 0; y < gridSize; y++) {
              if (!usedCells.has(`${x},${y}`) && !(x===0 && y===0)) {
                  emptyCells.push({x, y})
              }
          }
      }
      
      for (let i = 0; i < numFakes && emptyCells.length > 0; i++) {
          let r = Math.floor(Math.random() * emptyCells.length)
          let cell = emptyCells[r]
          emptyCells.splice(r, 1)
          fakeMirrors.push({
              x: cell.x, y: cell.y,
              rotation: [0, 90, 180, 270][Math.floor(Math.random() * 4)],
              isReal: false
          })
      }

      setMirrors([...mainMirrors, ...fakeMirrors])

  }, [level, TRACK_7, gridSize])

  const handleRotate = (index) => {
    if (status === 'correct') return
    setMirrors(prev => prev.map((m, i) =>
      i === index ? { ...m, rotation: (m.rotation + 90) % 360 } : m
    ))
  }

  // Raytracing logic — returns segments with color info
  const { laserSegments, laserPath } = useMemo(() => {
    const path = []
    const segments = [] // Each segment = [{x,y}, ...] with a color index
    let current = { ...laserStart }
    let steps = 0
    const maxSteps = gridSize * gridSize * 4
    let segmentColor = 0
    let currentSegment = []

    while (steps < maxSteps) {
      path.push({ x: current.x, y: current.y })
      currentSegment.push({ x: current.x, y: current.y })

      // Move
      const prev = { ...current }
      if (current.dir === 'right') current.x++
      else if (current.dir === 'left') current.x--
      else if (current.dir === 'up') current.y--
      else if (current.dir === 'down') current.y++

      // Boundary check
      if (current.x < 0 || current.x >= gridSize || current.y < 0 || current.y >= gridSize) {
        currentSegment.push({ x: current.x, y: current.y })
        segments.push({ points: [...currentSegment], colorIdx: segmentColor })
        break
      }

      // Mirror check
      const mirror = mirrors.find(m => m.x === current.x && m.y === current.y)
      if (mirror) {
        currentSegment.push({ x: current.x, y: current.y })
        segments.push({ points: [...currentSegment], colorIdx: segmentColor })
        segmentColor = (segmentColor + 1) % SEGMENT_COLORS.length
        currentSegment = [{ x: current.x, y: current.y }]

        const rot = mirror.rotation % 180
        if (rot === 0) { // "\" style
          if (current.dir === 'right') current.dir = 'down'
          else if (current.dir === 'down') current.dir = 'right'
          else if (current.dir === 'left') current.dir = 'up'
          else if (current.dir === 'up') current.dir = 'left'
        } else { // "/" style
          if (current.dir === 'right') current.dir = 'up'
          else if (current.dir === 'up') current.dir = 'right'
          else if (current.dir === 'left') current.dir = 'down'
          else if (current.dir === 'down') current.dir = 'left'
        }
      }
      steps++
    }

    return { laserSegments: segments, laserPath: path }
  }, [mirrors, laserStart, gridSize])

  // Count how many targets are hit in order (for progress indicator)
  const hitCount = useMemo(() => {
    let targetIdx = 0
    for (let i = 0; i < laserPath.length; i++) {
      const p = laserPath[i]
      const expectedTarget = targets[targetIdx]
      if (expectedTarget && p.x === expectedTarget.x && p.y === expectedTarget.y) {
        targetIdx++
      }
    }
    return targetIdx
  }, [laserPath, targets])

  // Check victory (Strict Ordering)
  useEffect(() => {
    if (status === 'correct') return
    if (hitCount === targets.length && targets.length > 0) {
      onComplete(level.answer)
    }
  }, [hitCount, targets.length, level.answer, onComplete, status])

  const CELL = 56 // cell size in px
  const GAP = 3

  return (
    <div className="theme-ancient" style={{
      padding: '1.5rem', borderRadius: '24px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem'
    }}>
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 800 }}>
        <Sun className="pulse-glow" /> OPTICAL_REFRACTION_CHAMBER
      </div>

      {/* Progress bar */}
      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
        {targets.map((t, i) => (
          <div key={i} style={{
            width: '32px', height: '32px', borderRadius: '50%', border: '2px solid',
            borderColor: i < hitCount ? SEGMENT_COLORS[i % SEGMENT_COLORS.length] : 'rgba(255,255,255,0.15)',
            background: i < hitCount ? SEGMENT_COLORS[i % SEGMENT_COLORS.length] + '33' : 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 900, fontSize: '0.9rem',
            color: i < hitCount ? SEGMENT_COLORS[i % SEGMENT_COLORS.length] : 'rgba(255,255,255,0.3)',
            boxShadow: i < hitCount ? `0 0 10px ${SEGMENT_COLORS[i % SEGMENT_COLORS.length]}` : 'none',
            transition: 'all 0.3s'
          }}>
            {t.char}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${gridSize}, ${CELL}px)`,
        gridTemplateRows: `repeat(${gridSize}, ${CELL}px)`,
        gap: `${GAP}px`,
        background: 'rgba(0,0,0,0.5)',
        padding: '10px',
        borderRadius: '12px',
        position: 'relative',
        border: '1px solid rgba(255,255,255,0.05)'
      }}>
        {/* Laser SVG overlay */}
        <svg style={{
          position: 'absolute',
          top: 10, left: 10,
          width: gridSize * (CELL + GAP) - GAP,
          height: gridSize * (CELL + GAP) - GAP,
          pointerEvents: 'none', zIndex: 3, overflow: 'visible'
        }}>
          {laserSegments.map((seg, si) => (
            <polyline
              key={si}
              points={seg.points.map(p =>
                `${p.x * (CELL + GAP) + CELL / 2},${p.y * (CELL + GAP) + CELL / 2}`
              ).join(' ')}
              fill="none"
              stroke={SEGMENT_COLORS[seg.colorIdx]}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: `drop-shadow(0 0 6px ${SEGMENT_COLORS[seg.colorIdx]})`, opacity: 0.9 }}
            />
          ))}
        </svg>

        {/* Grid Cells */}
        {[...Array(gridSize * gridSize)].map((_, i) => {
          const x = i % gridSize
          const y = Math.floor(i / gridSize)
          const mirror = mirrors.find(m => m.x === x && m.y === y)
          const targetIdx = targets.findIndex(t => t.x === x && t.y === y)
          const target = targetIdx !== -1 ? targets[targetIdx] : null
          const isHit = laserPath.some(p => p.x === x && p.y === y)
          const isLaserSource = x === laserStart.x && y === laserStart.y
          const hitColor = target && isHit ? SEGMENT_COLORS[targetIdx % SEGMENT_COLORS.length] : null

          return (
            <div key={i} style={{
              width: CELL, height: CELL,
              background: isHit ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.02)',
              borderRadius: '6px', position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: isLaserSource ? '2px solid rgba(255,50,50,0.5)' : '1px solid rgba(255,255,255,0.04)'
            }}>

              {/* Laser emitter */}
              {isLaserSource && (
                <div style={{
                  position: 'absolute', left: '-8px', top: '50%', transform: 'translateY(-50%)',
                  width: '8px', height: '16px', background: 'red', borderRadius: '3px',
                  boxShadow: '0 0 12px red', zIndex: 5
                }} />
              )}

              {/* Mirror */}
              {mirror && (
                <motion.div
                  animate={{ rotate: mirror.rotation }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  onClick={() => handleRotate(mirrors.indexOf(mirror))}
                  style={{
                    cursor: 'pointer', zIndex: 4, position: 'relative',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: '100%', height: '100%'
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {/* The mirror line */}
                  <div style={{
                    position: 'absolute',
                    width: '44px', height: '3px',
                    background: isHit ? 'white' : 'rgba(255,255,255,0.4)',
                    borderRadius: '2px',
                    boxShadow: isHit ? '0 0 15px white, 0 0 30px rgba(255,255,255,0.5)' : 'none',
                    transform: 'rotate(45deg)',
                    transition: 'all 0.3s'
                  }} />
                  {/* Rotate icon hint */}
                  <RotateCw size={14} style={{
                    position: 'absolute', bottom: '2px', right: '2px',
                    color: 'rgba(255,255,255,0.3)', opacity: 0.6
                  }} />
                </motion.div>
              )}

              {/* Target letter */}
              {target && (
                <div style={{
                  zIndex: 2, fontWeight: 900, fontSize: '1.3rem',
                  color: hitColor || 'rgba(255,255,255,0.2)',
                  textShadow: hitColor ? `0 0 15px ${hitColor}, 0 0 30px ${hitColor}` : 'none',
                  transition: 'all 0.3s'
                }}>
                  {target.char}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <p style={{ opacity: 0.5, fontSize: '0.85rem' }}>
        Click mirrors to rotate 90°. Reflect the laser beam through all letters in order.
      </p>
    </div>
  )
}
