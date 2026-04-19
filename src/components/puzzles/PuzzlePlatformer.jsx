import { useState } from 'react'
import { motion } from 'framer-motion'
import { Disc } from 'lucide-react'

export default function PuzzlePlatformer({ level, onComplete }) {
  const [currentStage, setCurrentStage] = useState(0)
  const [selected, setSelected] = useState(null)
  const [playerStatus, setPlayerStatus] = useState('idle') 
  const [collectedSentence, setCollectedSentence] = useState([])

  const stages = level.stages || [level.choices || ["Cat", "Dog", "Bird"]]
  const targetWords = level.sentence ? level.sentence.split(' ') : [level.answer]

  const choices = stages[currentStage] || []
  const currentTarget = targetWords[currentStage] || ''

  const handleChoice = (word, index) => {
    if (playerStatus !== 'idle') return
    setSelected(word)
    setPlayerStatus('jumping')

    setTimeout(() => {
      if (word.toUpperCase() === currentTarget.toUpperCase()) {
        setPlayerStatus('success')
        setCollectedSentence(prev => [...prev, word])
        
        setTimeout(() => {
          if (currentStage + 1 >= stages.length) {
            onComplete(level.answer)
          } else {
            setCurrentStage(prev => prev + 1)
            setSelected(null)
            setPlayerStatus('idle')
          }
        }, 800)
      } else {
        setPlayerStatus('falling')
        setTimeout(() => {
          // Reset all progress if they fall
          setCollectedSentence([])
          setCurrentStage(0)
          setSelected(null)
          setPlayerStatus('idle')
        }, 1000)
      }
    }, 500) 
  }

  return (
    <div className="theme-modern" style={{ padding: '2rem', borderRadius: '24px', textAlign: 'center', height: '450px', position: 'relative' }}>
      <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', fontWeight: 800 }}>
        <Disc className="pulse-glow" /> PLATFORM_NAVIGATION
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1rem', height: '30px', fontSize: '1.25rem', fontWeight: 800 }}>
        {collectedSentence.join(' ')} <span style={{opacity: 0.3}}>_</span>
      </div>

      <div style={{ position: 'relative', width: '100%', height: '300px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
        
        {/* The Player Cube */}
        <motion.div
          animate={
            playerStatus === 'idle' ? { x: -100, y: 150 } :
            playerStatus === 'jumping' && selected ? { 
              x: (choices.indexOf(selected) * 150) - 150, 
              y: [150, 0, 50],
              rotate: [0, 180, 360]
            } :
            playerStatus === 'falling' && selected ? {
              x: (choices.indexOf(selected) * 150) - 150,
              y: 500, // fall off screen
              rotate: 360
            } :
            playerStatus === 'success' && selected ? {
              x: (choices.indexOf(selected) * 150) - 150,
              y: 50,
              scale: [1, 1.2, 1]
            } : {}
          }
          transition={{ duration: playerStatus === 'jumping' ? 0.5 : 0.5 }}
          style={{
            position: 'absolute', left: '50%', top: 0,
            width: '40px', height: '40px',
            background: playerStatus === 'falling' ? 'red' : 'var(--primary)',
            borderRadius: '8px', zIndex: 10,
            boxShadow: '0 0 15px var(--primary)'
          }}
        >
          {/* Eyes */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginTop: '8px' }}>
            <div style={{ width: '6px', height: '6px', background: 'black', borderRadius: '50%' }} />
            <div style={{ width: '6px', height: '6px', background: 'black', borderRadius: '50%' }} />
          </div>
        </motion.div>

        {/* Start Platform */}
        <div style={{ 
          position: 'absolute', left: '50%', top: '190px', transform: 'translateX(-100px)',
          width: '60px', height: '20px', background: 'rgba(255,255,255,0.2)', borderRadius: '4px' 
        }} />

        {/* Target Platforms */}
        <div style={{ position: 'absolute', left: '50%', top: '90px', display: 'flex', gap: '30px', transform: 'translateX(-50%)' }}>
          {choices.map((choice, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              onClick={() => handleChoice(choice, i)}
              style={{
                width: '120px', height: '60px',
                background: selected === choice && playerStatus === 'success' ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                border: selected === choice && playerStatus === 'falling' ? '2px solid red' : '2px solid var(--glass-border)',
                borderRadius: '8px', cursor: playerStatus === 'idle' ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, color: selected === choice && playerStatus === 'success' ? 'black' : 'white',
                position: 'relative'
              }}
            >
              {choice.toUpperCase()}
            </motion.div>
          ))}
        </div>
      </div>
      <p style={{ marginTop: '1rem', opacity: 0.5 }}>Jump to the correct words to form the sentence. One mistake resets all progress!</p>
    </div>
  )
}
