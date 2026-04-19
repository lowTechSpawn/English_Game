import { useState, useEffect, useMemo } from 'react'
import './index.css'
import levelData from './data/levels.json'
import WorldSelector from './components/WorldSelector'
import GameSession from './components/GameSession'
import StatsBar from './components/StatsBar'
import AuthOverlay from './components/AuthOverlay'
import Leaderboard from './components/Leaderboard'

function App() {
  const [view, setView] = useState('world-selection') // 'world-selection' | 'game' | 'leaderboard'
  const [selectedWorldId, setSelectedWorldId] = useState(null)
  const [showAuth, setShowAuth] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isTutorialEnabled, setIsTutorialEnabled] = useState(true)
  
  // Persistence state
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('puzzle-adventure-stats')
    return saved ? JSON.parse(saved) : {
      xp: 0,
      streak: 0,
      totalWrong: 0,
      completedLevels: {}, // { worldId: [levelIds] }
      user: null // { name: string }
    }
  })

  useEffect(() => {
    localStorage.setItem('puzzle-adventure-stats', JSON.stringify(stats))
  }, [stats])

  const handleSelectWorld = (worldId) => {
    setSelectedWorldId(worldId)
    setView('game')
  }

  const handleBackToMenu = () => {
    setView('world-selection')
    setSelectedWorldId(null)
  }

  const handleResetWorld = (worldId) => {
    setStats(prev => ({
      ...prev,
      completedLevels: {
        ...prev.completedLevels,
        [worldId]: []
      }
    }))
  }

  const updateStats = (xpGained, isCorrect, worldId, levelId, timeTaken) => {
    setStats(prev => {
      const newStreak = isCorrect ? prev.streak + 1 : 0
      
      // Multiplier Logic: Streak 3+ -> x2, Streak 10+ -> x3
      let multiplier = 1
      if (newStreak >= 10) multiplier = 3
      else if (newStreak >= 3) multiplier = 2
      
      const finalXpGained = isCorrect ? xpGained * multiplier : 0
      const newTotalWrong = isCorrect ? prev.totalWrong : prev.totalWrong + 1
      
      const worldCompleted = prev.completedLevels[worldId] || []
      const newCompleted = (isCorrect && !worldCompleted.includes(levelId))
        ? [...worldCompleted, levelId]
        : worldCompleted

      let bestTime = prev.bestTime
      if (isCorrect && timeTaken) {
        if (!bestTime || timeTaken < bestTime) bestTime = timeTaken
      }

      const newStats = {
        ...prev,
        xp: prev.xp + finalXpGained,
        streak: newStreak,
        totalWrong: newTotalWrong,
        bestTime,
        completedLevels: {
          ...prev.completedLevels,
          [worldId]: newCompleted
        }
      }

      // If logged in, update "global" leaderboard mock
      if (prev.user) {
        updateLeaderboard(prev.user.name, newStats.xp, newStats.totalWrong, newStats.bestTime)
      }

      return newStats
    })
  }

  const updateLeaderboard = (name, xp, wrong, bestTime) => {
    const lb = JSON.parse(localStorage.getItem('puzzle-leaderboard') || '[]')
    const userIndex = lb.findIndex(u => u.name === name)
    if (userIndex > -1) {
      const existingBest = lb[userIndex].bestTime
      const newBest = bestTime ? (existingBest ? Math.min(existingBest, bestTime) : bestTime) : existingBest
      lb[userIndex] = { ...lb[userIndex], xp, wrong, bestTime: newBest || existingBest }
    } else {
      lb.push({ name, xp, wrong, bestTime })
    }
    lb.sort((a, b) => b.xp - a.xp)
    localStorage.setItem('puzzle-leaderboard', JSON.stringify(lb.slice(0, 10)))
  }

  const handleLogin = (name) => {
    setStats(prev => ({ ...prev, user: { name } }))
    setShowAuth(false)
    updateLeaderboard(name, stats.xp, stats.totalWrong, stats.bestTime)
  }

  const currentWorld = useMemo(() => {
    if (!selectedWorldId) return null
    return levelData.worlds.find(w => w.id === selectedWorldId)
  }, [selectedWorldId])

  return (
    <div className="app-container">
      <StatsBar 
        xp={stats.xp} 
        streak={stats.streak} 
        user={stats.user} 
        isMuted={isMuted}
        onMuteToggle={() => setIsMuted(!isMuted)}
        onAuthClick={() => setShowAuth(true)}
        onLeaderboardClick={() => setView(view === 'leaderboard' ? 'world-selection' : 'leaderboard')}
      />
      
      <main className="flex-center" style={{ minHeight: 'calc(100vh - 80px)', width: '100%', marginTop: '80px' }}>
        {view === 'leaderboard' ? (
          <Leaderboard onBack={() => setView('world-selection')} />
        ) : view === 'world-selection' ? (
          <WorldSelector 
            worlds={levelData.worlds} 
            completedLevels={stats.completedLevels}
            onSelectWorld={handleSelectWorld}
            onResetWorld={handleResetWorld}
          />
        ) : (
          <GameSession 
            world={currentWorld} 
            completedLevelIds={stats.completedLevels[selectedWorldId] || []}
            streak={stats.streak}
            isMuted={isMuted}
            isTutorialEnabled={isTutorialEnabled}
            onBack={handleBackToMenu}
            onProgress={updateStats}
          />
        )}
      </main>

      {showAuth && (
        <AuthOverlay 
          onLogin={handleLogin} 
          onClose={() => setShowAuth(false)} 
        />
      )}
    </div>
  )
}

export default App
