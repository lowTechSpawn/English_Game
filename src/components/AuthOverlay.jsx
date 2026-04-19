import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, X } from 'lucide-react'

function AuthOverlay({ onLogin, onClose }) {
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim()) {
      onLogin(name.trim())
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 1000,
      background: 'rgba(0, 0, 0, 0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backdropFilter: 'blur(4px)'
    }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card"
        style={{ padding: '2.5rem', width: '90%', maxWidth: '400px', position: 'relative' }}
      >
        <button 
          onClick={onClose}
          style={{ 
            position: 'absolute', top: '1rem', right: '1rem', 
            background: 'none', border: 'none', color: 'white', cursor: 'pointer', opacity: 0.5 
          }}
        >
          <X size={24} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="flex-center" style={{ 
            width: '60px', height: '60px', background: 'rgba(99, 102, 241, 0.1)', 
            borderRadius: '50%', margin: '0 auto 1rem', color: 'var(--primary)'
          }}>
            <User size={32} />
          </div>
          <h2 style={{ fontSize: '1.75rem' }}>Join the Quest</h2>
          <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>Enter your name to save progress</p>
        </div>

        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Explorer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
            style={{
              width: '100%',
              padding: '1rem',
              borderRadius: '12px',
              border: '1px solid var(--glass-border)',
              background: 'var(--glass-highlight)',
              color: 'white',
              fontSize: '1rem',
              marginBottom: '1.5rem',
              outline: 'none'
            }}
          />
          <button type="submit" className="primary-button" style={{ width: '100%' }}>
            Start Adventure
          </button>
        </form>
      </motion.div>
    </div>
  )
}

export default AuthOverlay
