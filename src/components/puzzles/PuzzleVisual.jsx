import { motion } from 'framer-motion'

export default function PuzzleVisual({ level, status, selectedOption, onOptionClick }) {
  // Use imageOptions if provided, else fallback to placeholders
  const options = level.imageOptions || [
    { id: 'opt1', url: 'https://picsum.photos/seed/1/300/300', label: 'Option 1' },
    { id: 'opt2', url: 'https://picsum.photos/seed/2/300/300', label: 'Option 2' },
    { id: 'opt3', url: 'https://picsum.photos/seed/3/300/300', label: 'Option 3' },
    { id: 'opt4', url: 'https://picsum.photos/seed/4/300/300', label: 'Option 4' }
  ]

  return (
    <div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', padding: '1rem' }}>
      {options.map((opt) => (
        <motion.div
          key={opt.id}
          whileHover={{ scale: status === 'correct' ? 1 : 1.05 }}
          whileTap={{ scale: status === 'correct' ? 1 : 0.95 }}
          onClick={() => onOptionClick(opt.label)}
          style={{
            position: 'relative',
            cursor: 'pointer',
            borderRadius: '20px',
            overflow: 'hidden',
            aspectRatio: '1',
            border: '4px solid',
            borderColor: status === 'correct' && opt.label === level.answer 
              ? 'var(--success)' 
              : selectedOption === opt.label && status === 'wrong'
                ? 'var(--error)'
                : 'transparent',
            boxShadow: status === 'correct' && opt.label === level.answer 
              ? '0 0 20px var(--success)' 
              : 'none',
            transition: 'border-color 0.3s ease'
          }}
        >
          <img 
            src={opt.url} 
            alt={opt.label} 
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              opacity: status === 'correct' && opt.label !== level.answer ? 0.3 : 1
            }} 
          />
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            padding: '10px',
            background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
            color: 'white',
            textAlign: 'center',
            fontSize: '0.9rem',
            fontWeight: 600
          }}>
            {opt.label}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
