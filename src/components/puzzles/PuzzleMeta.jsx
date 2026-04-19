import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Monitor } from 'lucide-react'

export default function PuzzleMeta({ level, onComplete }) {
  const [value, setValue] = useState('')

  useEffect(() => {
    // Meta trick: Change browser title to the answer
    const originalTitle = document.title
    document.title = `SECRET CODE: ${level.answer.toUpperCase()}`
    return () => { document.title = originalTitle }
  }, [level.answer])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim().toLowerCase() === level.answer.toLowerCase()) {
      onComplete(level.answer)
    } else {
      setValue('')
    }
  }

  return (
    <div className="theme-cyber" style={{ padding: '3rem', borderRadius: '24px', textAlign: 'center' }}>
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', fontWeight: 800 }}>
        <Monitor className="pulse-glow" /> SYSTEM_META_INTERFACE
      </div>

      <div style={{ border: '2px solid var(--primary)', padding: '2rem', borderRadius: '15px', background: 'rgba(0,0,0,0.4)' }}>
        <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>
          THE CODE IS NOT IN THE GAME. <br/>
          IT IS HIDDEN IN THE <span style={{ color: 'var(--primary)', fontWeight: 900 }}>BROWSER TAB TITLE</span>.
        </p>

        <form onSubmit={handleSubmit}>
          <input 
            autoFocus
            type="text" 
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="ENTER TAB CODE..."
            style={{
              background: 'rgba(0,0,0,0.5)', border: '2px solid var(--primary)', borderRadius: '12px',
              padding: '1rem', color: 'white', fontSize: '1.25rem', textAlign: 'center', width: '100%',
              marginBottom: '1rem', outline: 'none', boxShadow: '0 0 10px rgba(0, 255, 159, 0.2)'
            }}
          />
          <button className="primary-button" style={{ width: '100%' }}>
            VERIFY CODE
          </button>
        </form>
      </div>
      <p style={{ marginTop: '1.5rem', opacity: 0.5 }}>Look at the very top of your web browser.</p>
    </div>
  )
}
