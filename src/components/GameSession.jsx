import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronRight, HelpCircle, Zap } from 'lucide-react'
import confetti from 'canvas-confetti'
import PuzzleClassic from './puzzles/PuzzleClassic'
import PuzzleRune from './puzzles/PuzzleRune'
import PuzzleVisual from './puzzles/PuzzleVisual'
import PuzzleHackerV2 from './puzzles/PuzzleHackerV2'
import PuzzleMirror from './puzzles/PuzzleMirror'
import PuzzleMath from './puzzles/PuzzleMath'
import PuzzlePhysics from './puzzles/PuzzlePhysics'
import PuzzleMechanical from './puzzles/PuzzleMechanical'
import PuzzleSpatial from './puzzles/PuzzleSpatial'
import PuzzleTime from './puzzles/PuzzleTime'
import PuzzleMemory from './puzzles/PuzzleMemory'
import PuzzleLore from './puzzles/PuzzleLore'
import PuzzleMeta from './puzzles/PuzzleMeta'
import PuzzlePlatformer from './puzzles/PuzzlePlatformer'
import PuzzleCrafting from './puzzles/PuzzleCrafting'
import PuzzleDecision from './puzzles/PuzzleDecision'
import PuzzleSurvival from './puzzles/PuzzleSurvival'
import PuzzleLockpick from './puzzles/PuzzleLockpick'
import TutorialOverlay from './puzzles/TutorialOverlay'

function GameSession({ world, completedLevelIds, streak, isMuted, isTutorialEnabled, onBack, onProgress }) {
  const [shuffledLevels, setShuffledLevels] = useState([])
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0)
  const [hintsShown, setHintsShown] = useState(1)
  const [status, setStatus] = useState('playing')
  const [selectedOption, setSelectedOption] = useState(null)
  const [showQuitConfirm, setShowQuitConfirm] = useState(false)
  const [showTutorial, setShowTutorial] = useState(false)
  const [seenTutorials, setSeenTutorials] = useState([])
  const [levelStartTime, setLevelStartTime] = useState(Date.now())
  
  // Shuffle logic
  useEffect(() => {
    if (!world?.levels) return
    let levels = [...world.levels]
    
    // Don't shuffle the Master Test World to allow predictable testing
    if (world.id !== 'master-test') {
      for (let i = levels.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [levels[i], levels[j]] = [levels[j], levels[i]]
      }
    }
    setShuffledLevels(levels)
    setCurrentLevelIdx(0)
  }, [world])

  // Audio placeholders
  const playSound = (type) => {
    const sounds = {
      correct: '/sounds/success.mp3',
      wrong: '/sounds/error.mp3',
      click: '/sounds/click.mp3'
    }
    const audio = new Audio(sounds[type])
    audio.play().catch(() => {/* Ignore if file not found */})
  }

  const level = shuffledLevels[currentLevelIdx]

  useEffect(() => {
    setHintsShown(1)
    setStatus('playing')
    setSelectedOption(null)
    setLevelStartTime(Date.now())

    if (level && isTutorialEnabled && !seenTutorials.includes(level.type)) {
      setShowTutorial(true)
      setSeenTutorials(prev => [...prev, level.type])
    }
  }, [currentLevelIdx, shuffledLevels, isTutorialEnabled]) // Removed level?.type to avoid hook order/size issues

  if (!world || !level) {
    return (
      <div className="flex-center" style={{ height: '100vh', width: '100%', color: 'white' }}>
        <p style={{ opacity: 0.6 }}>Preparing your adventure...</p>
      </div>
    )
  }

  const handleOptionClick = (option) => {
    if (status === 'correct') return
    
    // Auto-skip logic for Time World Timeout
    if (option === '__TIMEOUT__') {
      onProgress(0, false, world.id, level.id)
      return
    }

    setSelectedOption(option)
    playSound('click')
    
    if (option === level.answer) {
      setStatus('correct')
      playSound('correct')
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#10b981', '#ffffff']
      })
      const basePoints = (4 - hintsShown) * 20
      const timeTaken = Date.now() - levelStartTime
      onProgress(basePoints, true, world.id, level.id, timeTaken)
    } else {
      setStatus('wrong')
      playSound('wrong')
      setTimeout(() => {
        setStatus('playing')
        if (hintsShown < 3) {
          setHintsShown(prev => prev + 1)
        }
      }, 600)
      onProgress(0, false, world.id, level.id)
    }
  }

  const handleNext = () => {
    if (currentLevelIdx < shuffledLevels.length - 1) {
      setCurrentLevelIdx(prev => prev + 1)
    } else {
      onBack()
    }
  }

  const handleQuitRequest = () => {
    if (status === 'correct') {
      onBack() 
    } else {
      setShowQuitConfirm(true)
    }
  }

  const handleConfirmQuit = () => {
    onProgress(0, false, world.id, level.id)
    onBack()
  }

  const renderPuzzle = () => {
    try {
      const puzzleProps = { level, status, selectedOption, isMuted, onOptionClick: handleOptionClick, onComplete: (ans) => handleOptionClick(ans) }
      
      switch (level.type) {
        case 'rune': return <PuzzleRune {...puzzleProps} />
        case 'visual': return <PuzzleVisual {...puzzleProps} />
        case 'hacker': return <PuzzleHackerV2 {...puzzleProps} />
        case 'mirror': return <PuzzleMirror {...puzzleProps} />
        case 'math': return <PuzzleMath {...puzzleProps} />
        case 'physics': return <PuzzlePhysics {...puzzleProps} />
        case 'mechanical': return <PuzzleMechanical {...puzzleProps} />
        case 'spatial': return <PuzzleSpatial {...puzzleProps} />
        case 'time': return <PuzzleTime {...puzzleProps} />
        case 'memory': return <PuzzleMemory {...puzzleProps} />
        case 'lore': return <PuzzleLore {...puzzleProps} />
        case 'meta': return <PuzzleMeta {...puzzleProps} />
        case 'platformer': return <PuzzlePlatformer {...puzzleProps} />
        case 'crafting': return <PuzzleCrafting {...puzzleProps} />
        case 'decision': return <PuzzleDecision {...puzzleProps} />
        case 'survival': return <PuzzleSurvival {...puzzleProps} />
        case 'lockpick': return <PuzzleLockpick {...puzzleProps} />
        case 'classic':
        default: return <PuzzleClassic {...puzzleProps} />
      }
    } catch (err) {
      console.error("Puzzle Render Error:", err)
      return (
        <div style={{ padding: '2rem', border: '2px dashed var(--error)', borderRadius: '12px', textAlign: 'center' }}>
          <h3>CRITICAL_ERROR: PUZZLE_RENDER_FAILED</h3>
          <p style={{ opacity: 0.6 }}>The mechanical components of this puzzle are damaged. Please skip this level.</p>
          <button className="primary-button" onClick={handleNext} style={{ marginTop: '1rem' }}>Next Level</button>
        </div>
      )
    }
  }

  const getThemeClass = () => {
    switch (level.type) {
      case 'hacker':
      case 'time':
      case 'meta': return 'theme-cyber'
      case 'rune':
      case 'mirror':
      case 'lore': return 'theme-ancient'
      case 'mechanical':
      case 'physics':
      case 'survival':
      case 'crafting': return 'theme-industrial'
      case 'visual':
      case 'memory':
      case 'platformer': return 'theme-modern'
      case 'math':
      case 'lockpick':
      case 'decision': return 'theme-noir'
      default: return ''
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`container ${getThemeClass()}`}
      style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', position: 'relative', padding: '2rem 1.5rem' }}
    >
      <AnimatePresence>
        {showTutorial && (
          <TutorialOverlay type={level.type} onClose={() => setShowTutorial(false)} />
        )}
      </AnimatePresence>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <button className="glass-button flex-center" onClick={handleQuitRequest} style={{ padding: '8px 16px' }}>
          <ArrowLeft size={20} style={{ marginRight: '8px' }} /> Menu
        </button>
        <div style={{ fontWeight: 700, opacity: 0.6 }}>
          {world.name} • {currentLevelIdx + 1}/{shuffledLevels.length}
        </div>
      </div>

      {/* Main Game Card */}
      <motion.div 
        key={currentLevelIdx}
        className={`glass-card ${status === 'wrong' ? 'animate-shake' : ''}`}
        style={{ 
          padding: '2.5rem', 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column',
          gap: '2rem',
          border: status === 'correct' ? '2px solid var(--success)' : '1px solid var(--glass-border)',
          transition: 'border 0.3s ease'
        }}
      >
        {level.type !== 'mirror' && <div style={{ textAlign: 'center' }}>
          <div className="flex-center" style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: '50%', 
            background: 'var(--glass-highlight)', 
            margin: '0 auto 1.5rem',
            color: 'var(--primary)'
          }}>
            <HelpCircle size={28} />
          </div>
          <h2 style={{ fontSize: '1.25rem', opacity: 0.5, marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Hints</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <AnimatePresence mode="popLayout">
              {(level.hints || []).slice(0, hintsShown).map((hint, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ 
                    background: i === hintsShown - 1 ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                    padding: '1rem',
                    borderRadius: '12px',
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    border: i === hintsShown - 1 ? '1px solid rgba(99, 102, 241, 0.2)' : 'none'
                  }}
                >
                  {hint}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>}

        {renderPuzzle()}

        {status === 'correct' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            {streak >= 3 && (
              <div style={{ 
                color: streak >= 10 ? 'var(--warning)' : 'var(--primary)', 
                fontWeight: 800, 
                fontSize: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                <Zap size={20} fill="currentColor" /> {streak >= 10 ? 'ULTRA STREAK x3 XP!' : 'STREAK BONUS x2 XP!'}
              </div>
            )}
            <button className="primary-button flex-center" onClick={handleNext} style={{ width: '100%' }}>
              Next Word <ChevronRight size={20} style={{ marginLeft: '8px' }} />
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* Quit Confirmation Overlay */}
      <AnimatePresence>
        {showQuitConfirm && (
          <div style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            zIndex: 1000, background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }} className="flex-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card"
              style={{ padding: '2.5rem', width: '90%', maxWidth: '400px', textAlign: 'center' }}
            >
              <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--error)' }}>Give Up?</h2>
              <p style={{ opacity: 0.7, marginBottom: '2rem' }}>Leaving now will count as a loss and reset your win streak.</p>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="glass-button" style={{ flex: 1 }} onClick={() => setShowQuitConfirm(false)}>
                  Stay
                </button>
                <button 
                  className="primary-button" 
                  style={{ flex: 1, background: 'var(--error)', boxShadow: '0 4px 14px 0 rgba(244, 63, 94, 0.39)' }} 
                  onClick={handleConfirmQuit}
                >
                  Quit
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default GameSession
