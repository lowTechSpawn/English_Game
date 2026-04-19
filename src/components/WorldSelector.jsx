import { motion } from 'framer-motion'
import { 
  Globe, Package, Terminal, CircleDot, Camera, 
  Compass, Calculator, Scale, Settings, Map, 
  Clock, LayoutGrid, BookOpen, Monitor, Disc, 
  Hammer, GitBranch, ShieldAlert, Key, Swords
} from 'lucide-react'

const puzzleIcons = {
  classic: Globe, hacker: Terminal, mirror: Compass, rune: CircleDot, 
  visual: Camera, math: Calculator, physics: Scale, mechanical: Settings, 
  spatial: Map, time: Clock, memory: LayoutGrid, lore: BookOpen, 
  meta: Monitor, platformer: Disc, crafting: Hammer, decision: GitBranch, 
  survival: ShieldAlert, lockpick: Key
}

function WorldSelector({ worlds, completedLevels, onSelectWorld, onResetWorld }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container"
      style={{ maxWidth: '1000px', padding: '0 1rem', marginBottom: '3rem' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3rem', fontWeight: 900 }}>Adventure Map</h1>
        <p style={{ opacity: 0.7, marginTop: '0.5rem', fontSize: '1.2rem' }}>Master all 18 mechanics! Survive the Final Battle.</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {worlds.map((world, index) => {
          const isFinal = world.id === 'final_battle'
          const IconComponent = isFinal ? Swords : (puzzleIcons[world.id] || Globe)
          const doneCount = (completedLevels[world.id] || []).length
          const totalCount = world.levels.length
          const progress = (doneCount / totalCount) * 100

          return (
            <motion.div
              key={world.id}
              whileHover={{ scale: 1.03, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card"
              style={{ 
                padding: '1.5rem', 
                display: 'flex', 
                flexDirection: 'column',
                gap: '1.5rem',
                gridColumn: isFinal ? '1 / -1' : 'auto',
                background: isFinal ? 'rgba(239, 68, 68, 0.05)' : 'rgba(255, 255, 255, 0.05)',
                borderColor: isFinal ? 'rgba(239, 68, 68, 0.3)' : 'rgba(255, 255, 255, 0.1)',
                boxShadow: isFinal ? '0 0 30px rgba(239, 68, 68, 0.1)' : 'none'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', width: '100%' }}>
              <div className="flex-center pulse-glow" style={{ 
                width: '64px', 
                height: '64px', 
                borderRadius: '16px', 
                background: isFinal ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                color: isFinal ? '#ef4444' : 'var(--primary)',
                flexShrink: 0
              }}>
                <IconComponent size={32} />
              </div>

              <div style={{ flex: 1, overflow: 'hidden' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', color: isFinal ? '#ef4444' : 'inherit' }}>{world.name}</h3>
                <p style={{ fontSize: '0.875rem', opacity: 0.6, marginBottom: '0.75rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{world.description}</p>
                
                <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginTop: '0.5rem' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    style={{ height: '100%', background: isFinal ? '#ef4444' : 'var(--primary)', borderRadius: '3px' }}
                  />
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, opacity: 0.8, marginTop: '0.5rem' }}>
                  {doneCount}/{totalCount}
                </div>
              </div>

              </div>
              
              <div style={{ display: 'flex', gap: '1rem', width: '100%', marginTop: 'auto' }}>
                <button className="primary-button" onClick={() => onSelectWorld(world.id)} style={{ flex: 1, padding: '0.75rem', fontWeight: 800 }}>
                  Play
                </button>
                <button className="glass-button" onClick={() => onResetWorld?.(world.id)} style={{ flex: 1, padding: '0.75rem', fontWeight: 800, borderColor: 'rgba(239, 68, 68, 0.3)', color: '#ef4444' }}>
                  Reset
                </button>
              </div>

            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

export default WorldSelector
