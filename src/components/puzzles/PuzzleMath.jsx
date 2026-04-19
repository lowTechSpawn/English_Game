import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator } from 'lucide-react'

export default function PuzzleMath({ level, onComplete }) {
  const [value, setValue] = useState('')

  const targetWord = level.answer.toLowerCase()
  const charNumbers = targetWord.split('').map(c => c.charCodeAt(0) - 96)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim().toLowerCase() === level.answer.toLowerCase()) {
      onComplete(level.answer)
    } else {
      setValue('')
    }
  }

  return (
    <div className="theme-noir" style={{ padding: '3rem', borderRadius: '24px', textAlign: 'center' }}>
      <Calculator size={48} className="pulse-glow" style={{ marginBottom: '1.5rem', color: 'var(--primary)' }} />
      <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>LOGIC_DECRYPTION_MATH</h2>
      
      <div style={{ marginBottom: '1rem', opacity: 0.8, fontSize: '1rem' }}>
        A=1, B=2, C=3, ... Z=26
      </div>

      <div style={{ 
        fontSize: '2.5rem', fontWeight: 900, marginBottom: '2rem', 
        fontFamily: 'monospace', letterSpacing: '8px', color: 'var(--primary)',
        wordBreak: 'break-word'
      }}>
        {charNumbers.join(' - ')}
      </div>

      <p style={{ marginBottom: '2rem' }}>Decode the numbers to reveal the password.</p>

      <form onSubmit={handleSubmit}>
        <input 
          autoFocus
          type="text" 
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="ENTER CODE..."
          style={{
            background: 'rgba(0,0,0,0.5)',
            border: '2px solid var(--primary)',
            borderRadius: '12px',
            padding: '1rem',
            color: 'white',
            fontSize: '1.25rem',
            textAlign: 'center',
            width: '100%',
            marginBottom: '1rem',
            outline: 'none',
            boxShadow: '0 0 10px rgba(255,255,255,0.1)'
          }}
        />
        <button className="primary-button" style={{ width: '100%' }}>SUBMIT CODE</button>
      </form>
    </div>
  )
}
