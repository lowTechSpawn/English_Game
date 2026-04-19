import { motion } from 'framer-motion'
import { Award, Zap, Trophy, User, Volume2, VolumeX } from 'lucide-react'

function StatsBar({ xp, streak, user, isMuted, onMuteToggle, onAuthClick, onLeaderboardClick }) {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '80px',
      padding: '0 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 100,
      background: 'rgba(15, 23, 42, 0.4)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid var(--glass-border)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        {/* XP Stat */}
        <div className="flex-center" style={{ gap: '0.75rem' }}>
          <div className="flex-center" style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '8px', 
            background: 'rgba(245, 158, 11, 0.1)',
            color: 'var(--warning)'
          }}>
            <Award size={20} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', display: 'block', opacity: 0.5, fontWeight: 700, textTransform: 'uppercase' }}>Total XP</span>
            <motion.span 
              key={xp}
              initial={{ scale: 1.2, color: 'var(--warning)' }}
              animate={{ scale: 1, color: 'white' }}
              style={{ fontSize: '1.25rem', fontWeight: 800 }}
            >
              {xp}
            </motion.span>
          </div>
        </div>

        {/* Streak Stat */}
        <div className="flex-center" style={{ gap: '0.75rem' }}>
          <div className="flex-center" style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '8px', 
            background: 'rgba(99, 102, 241, 0.1)',
            color: 'var(--primary)'
          }}>
            <Zap size={20} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', display: 'block', opacity: 0.5, fontWeight: 700, textTransform: 'uppercase' }}>Streak</span>
            <motion.span 
              key={streak}
              initial={{ scale: 1.2, color: 'var(--primary)' }}
              animate={{ scale: 1, color: 'white' }}
              style={{ fontSize: '1.25rem', fontWeight: 800 }}
            >
              {streak}
            </motion.span>
          </div>
        </div>
      </div>

      <div className="text-gradient" style={{ fontWeight: 900, fontSize: '1.5rem', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
        LEXIQUEST
      </div>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button 
          className="glass-button flex-center" 
          onClick={onMuteToggle} 
          style={{ width: '40px', height: '40px', padding: 0 }}
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        <button className="glass-button flex-center" onClick={onLeaderboardClick} style={{ padding: '8px 16px', gap: '8px' }}>
          <Trophy size={18} /> <span style={{ fontSize: '0.9rem' }}>Leaderboard</span>
        </button>

        {user ? (
          <div className="flex-center" style={{ gap: '0.75rem', padding: '6px 16px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}>
            <div className="flex-center" style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--primary)', color: 'white' }}>
              <User size={16} />
            </div>
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user.name}</span>
          </div>
        ) : (
          <button className="primary-button" onClick={onAuthClick} style={{ padding: '8px 20px', fontSize: '0.95rem' }}>
            Sign In
          </button>
        )}
      </div>
    </div>
  )
}

export default StatsBar
