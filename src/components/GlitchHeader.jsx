import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'

const CYBER_CHARS = '010101ABCDEF!@#$%^&*()_+{}|:<>?[];./'

export default function GlitchHeader({ text, highlight, sectionId, className = "" }) {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, margin: '-10% 0px -10% 0px' })
  const [displayText, setDisplayText] = useState(text)
  const [displayHighlight, setDisplayHighlight] = useState(highlight || '')
  const [isGlitching, setIsGlitching] = useState(false)
  
  const originalText = text
  const originalHighlight = highlight || ''

  const runScramble = useCallback(() => {
    if (isGlitching) return
    setIsGlitching(true)
    
    let textIteration = 0
    let highlightIteration = 0
    
    const maxTextLen = originalText.length
    const maxHighlightLen = originalHighlight.length
    
    const interval = setInterval(() => {
      // Scramble base text
      setDisplayText(() => {
        return originalText
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' '
            if (index < textIteration) return originalText[index]
            return CYBER_CHARS[Math.floor(Math.random() * CYBER_CHARS.length)]
          })
          .join('')
      })

      // Scramble highlight text
      if (maxHighlightLen > 0) {
        setDisplayHighlight(() => {
          return originalHighlight
            .split('')
            .map((char, index) => {
              if (char === ' ') return ' '
              if (index < highlightIteration) return originalHighlight[index]
              return CYBER_CHARS[Math.floor(Math.random() * CYBER_CHARS.length)]
            })
            .join('')
        })
      }

      textIteration += 0.5
      highlightIteration += 0.5

      if (textIteration >= maxTextLen && highlightIteration >= maxHighlightLen) {
        setDisplayText(originalText)
        setDisplayHighlight(originalHighlight)
        setIsGlitching(false)
        clearInterval(interval)
      }
    }, 30)
  }, [isGlitching, originalText, originalHighlight])

  // Trigger scramble on entrance or scroll-in
  useEffect(() => {
    if (isInView) {
      const t = setTimeout(runScramble, 50)
      return () => clearTimeout(t)
    }
  }, [isInView, runScramble])

  // Trigger scramble on custom global event from hacker exfiltration beam
  useEffect(() => {
    const handleHackEvent = (e) => {
      if (e.detail && e.detail.sectionId === sectionId) {
        runScramble()
      }
    }
    window.addEventListener('hack-section-header', handleHackEvent)
    return () => {
      window.removeEventListener('hack-section-header', handleHackEvent)
    }
  }, [sectionId, runScramble])

  return (
    <div ref={containerRef} className={`mb-16 text-center ${className}`}>
      <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-4 font-mono tracking-tight hackable-header">
        <span>{displayText}</span>
        {originalHighlight && (
          <>
            {' '}
            <span className="bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
              {displayHighlight}
            </span>
          </>
        )}
      </h2>
      <motion.div 
        className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"
        initial={{ width: 0 }}
        animate={isInView ? { width: 80 } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  )
}
