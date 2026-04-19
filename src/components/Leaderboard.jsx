import { motion } from 'framer-motion'
import { Trophy, ArrowLeft, AlertCircle } from 'lucide-react'

function Leaderboard({ onBack }) {
  const lb = JSON.parse(localStorage.getItem('puzzle-leaderboard') || '[]')

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="container"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <button className="glass-button" onClick={onBack} style={{ padding: '8px 16px' }}>
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 800 }}>Hall of Fame</h1>
      </div>

      {lb.length === 0 ? (
        <div className="glass-card flex-center" style={{ padding: '4rem', flexDirection: 'column', gap: '1rem', opacity: 0.5 }}>
          <Trophy size={48} />
          <p>No explorers has reached the fame yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ padding: '0 1.5rem', display: 'grid', gridTemplateColumns: '50px 1fr 100px 100px', opacity: 0.5, fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}>
            <span>Rank</span>
            <span>Name</span>
            <span style={{ textAlign: 'right' }}>XP</span>
            <span style={{ textAlign: 'right' }}>Misses</span>
          </div>
          {lb.map((entry, index) => (
            <motion.div
              key={entry.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass-card"
              style={{ 
                padding: '1.25rem 1.5rem', 
                display: 'grid', 
                gridTemplateColumns: '50px 1fr 100px 100px', 
                alignItems: 'center',
                background: index === 0 ? 'rgba(245, 158, 11, 0.1)' : 'var(--glass-bg)',
                borderColor: index === 0 ? 'var(--warning)' : 'var(--glass-border)'
              }}
            >
              <span style={{ 
                fontSize: '1.25rem', 
                fontWeight: 800, 
                color: index === 0 ? 'var(--warning)' : index === 1 ? '#94a3b8' : index === 2 ? '#92400e' : 'white' 
              }}>
                #{index + 1}
              </span>
              <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{entry.name}</span>
              <span style={{ textAlign: 'right', fontWeight: 800, color: 'var(--primary)' }}>{entry.xp}</span>
              <span style={{ textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.5rem', color: 'var(--error)' }}>
                {entry.wrong} <AlertCircle size={14} />
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default Leaderboard
