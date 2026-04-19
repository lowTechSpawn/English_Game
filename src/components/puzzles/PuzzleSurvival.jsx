import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShieldAlert } from 'lucide-react'

export default function PuzzleSurvival({ level, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(level.timer || 15)
  const choices = level.options || ["Cat", "Dog", "Bird"]

  useEffect(() => {
    if (status === 'correct') return
    if (timeLeft <= 0) {
      onComplete('TIMEOUT_FAIL') // Trigger wrong answer in GameSession
      return
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000)
    return () => clearInterval(timer)
  }, [timeLeft, status, onComplete])

  // Reset timer if game resets status to playing after a wrong guess/timeout
  useEffect(() => {
    if (status === 'playing' && timeLeft <= 0) {
      setTimeLeft(level.timer || 15)
    }
  }, [status, level.timer, timeLeft])

  const handleChoice = (ans) => {
    if (ans.toLowerCase() === level.answer.toLowerCase()) {
      onComplete(level.answer)
    } else {
      // Penalty or instant fail. Let's just instant fail for Survival to make it hard!
      onComplete('WRONG_CHOICE')
      setTimeLeft(level.timer || 15) // Reset automatically for next attempt
    }
  }

  return (
    <div className="theme-industrial" style={{ padding: '3rem', borderRadius: '24px', textAlign: 'center' }}>
      <div style={{ color: timeLeft < 5 ? 'var(--error)' : 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', fontWeight: 800 }}>
        <ShieldAlert className={timeLeft < 5 ? "animate-shake" : "pulse-glow"} /> CRITICAL_SURVIVAL_MODE
      </div>

      <div style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '2rem', color: timeLeft < 5 ? 'var(--error)' : 'white' }}>
        00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        {choices.map((choice, i) => (
          <button 
            key={i} 
            className="glass-button" 
            onClick={() => handleChoice(choice)}
            style={{ padding: '1.5rem', fontWeight: 800, fontSize: '1.2rem' }}
          >
            {choice.toUpperCase()}
          </button>
        ))}
      </div>
      <p style={{ marginTop: '2rem', opacity: 0.5 }}>Quickly select the correct word before the timer expires!</p>
    </div>
  )
}
