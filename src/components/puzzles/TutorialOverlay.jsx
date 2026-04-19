import { motion, AnimatePresence } from 'framer-motion'
import { Info, Play } from 'lucide-react'

export default function TutorialOverlay({ type, onClose }) {
  const getTutorial = () => {
    switch (type) {
      case 'hacker':
        return {
          title: "Hacking Protocol v3",
          steps: [
            "Columns of data are spinning rapidly.",
            "Use your KEYBOARD to type the characters of the hidden word.",
            "Correct keys will lock slots and glow green.",
            "Wrong keys will trigger a system glitch!"
          ],
          hint: "You can type keys in any order!"
        }
      case 'rune':
        return {
          title: "Magic Rune Unlock",
          steps: ["Tap letters in alphabetical/word order.", "Wrong order resets the circle."],
          hint: "Follow the spelling carefully."
        }
      case 'mirror':
        return {
          title: "Light Refraction",
          steps: ["Rotate mirrors to reflect the laser.", "Direct the beam through all letter blocks."],
          hint: "Gears turn 90 degrees per click."
        }
      case 'math':
        return {
          title: "Safe Cracking",
          steps: ["Solve the math equation provided.", "Type the answer into the terminal."],
          hint: "Use the clues to find the number."
        }
      case 'physics':
        return {
          title: "Gravity Balance",
          steps: ["Add mass units to reach the target weight.", "Balance the scale to unlock the gate."],
          hint: "Plan your additions to hit the exact target."
        }
      case 'spatial':
        return {
          title: "Grid Maze",
          steps: ["Click letters in the correct path sequence.", "One wrong step resets the path."],
          hint: "Look ahead at the next adjacent letter."
        }
      case 'mechanical':
        return {
          title: "Mechanical Gear Sync",
          steps: ["Rotate gears until all parts are aligned.", "Alignment reveals the hidden meaning."],
          hint: "Focus on one gear at a time."
        }
      case 'time':
        return {
          title: "Temporal Capture",
          steps: ["The target word is moving through time.", "Click the target before it teleports away.", "Capture it multiple times to stabilize."],
          hint: "Speed increases with each capture!"
        }
      case 'memory':
        return {
          title: "Memory Link",
          steps: ["Flip cards to match the Image with the Word.", "Clear the grid to proceed."],
          hint: "Try to remember the position of keywords."
        }
      case 'lore':
        return {
          title: "Ancient Lore",
          steps: ["Read the ancient text carefully.", "Click the hidden Search icon to find the secret.", "Confirm the revealed keyword."],
          hint: "The answer is hidden in the lore text."
        }
      case 'meta':
        return {
          title: "System Meta-Puzzle",
          steps: ["The answer is NOT within the frame.", "Look at the BROWSER TAB TITLE or UI parts.", "Type or confirm the word once found."],
          hint: "Think outside the box (and the stage)!"
        }
      case 'platformer':
        return {
          title: "Platform Parkour",
          steps: ["Words are shown on floating platforms.", "Jump to the correct word to form the sentence.", "One wrong jump resets your entire progress."],
          hint: "Read the formed sentence to predict the next word."
        }
      case 'crafting':
        return {
          title: "Word Forge",
          steps: ["Combine letter fragments into the anvil.", "Forge the complete word to finish."],
          hint: "The order of crafting matters."
        }
      case 'decision':
        return {
          title: "Branching Decision",
          steps: ["A narrative prompt is presented.", "Choose the word that best fits the context."],
          hint: "Synonyms are key here."
        }
      case 'survival':
        return {
          title: "Survival Pressure",
          steps: ["Select the correct answer FAST.", "Time is running out!", "Wrong answers drain your time."],
          hint: "Stay calm under pressure."
        }
      case 'lockpick':
        return {
          title: "Thief's Lockpick",
          steps: ["Type the literal letter of the word for each pin.", "There is no time limit, but accuracy is key.", "If you type the WRONG letter, the entire lock resets!"],
          hint: "Spelling counts! Don't rush your typing."
        }
      default:
        return {
          title: "LexiQuest Challenge",
          steps: ["Read the hint.", "Select the correct option."],
          hint: "Concentration is your best tool."
        }
    }
  }

  const { title, steps, hint } = getTutorial()

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tutorial-overlay">
      <motion.div 
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} 
        className="glass-card" style={{ padding: '2rem', maxWidth: '500px', width: '90%', textAlign: 'center' }}
      >
        <div className="flex-center" style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', margin: '0 auto 1rem' }}>
          <Info size={28} />
        </div>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 800 }}>{title}</h2>
        <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
          {steps.map((step, i) => (
            <div key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.5rem', alignItems: 'flex-start' }}>
              <div style={{ minWidth: '20px', height: '20px', borderRadius: '50%', background: 'var(--primary)', color: 'black', fontSize: '0.7rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</div>
              <p style={{ opacity: 0.8, fontSize: '0.9rem', lineHeight: 1.4 }}>{step}</p>
            </div>
          ))}
        </div>
        <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.85rem', borderLeft: '3px solid var(--primary)', fontStyle: 'italic' }}>
          Tip: {hint}
        </div>
        <button className="primary-button flex-center" onClick={onClose} style={{ width: '100%', padding: '1rem' }}>
          Play Level <Play size={18} style={{ marginLeft: '8px' }} />
        </button>
      </motion.div>
    </motion.div>
  )
}
