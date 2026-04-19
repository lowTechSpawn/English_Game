import { motion } from 'framer-motion'

export default function PuzzleClassic({ level, status, selectedOption, onOptionClick }) {
  return (
    <div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
      {level.options.map((option) => (
        <motion.button
          key={option}
          whileHover={{ scale: status === 'correct' ? 1 : 1.02 }}
          whileTap={{ scale: status === 'correct' ? 1 : 0.98 }}
          className="glass-button"
          onClick={() => onOptionClick(option)}
          style={{
            padding: '1.25rem',
            fontSize: '1.1rem',
            background: status === 'correct' && option === level.answer 
              ? 'var(--success)' 
              : selectedOption === option && status === 'wrong'
                ? 'var(--error)'
                : 'var(--glass-highlight)',
            borderColor: status === 'correct' && option === level.answer 
              ? 'transparent' 
              : 'var(--glass-border)',
            opacity: status === 'correct' && option !== level.answer ? 0.3 : 1
          }}
        >
          {option}
        </motion.button>
      ))}
    </div>
  )
}
