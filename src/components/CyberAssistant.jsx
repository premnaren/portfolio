import { useEffect, useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

const sectionSpeeches = {
  hero: 'Connection secure, Agent. Classified portfolio records initialized. Awaiting input.',
  about: 'Accessing Agent Dossier... K Prem Naren. Analyzing professional objective parameters.',
  education: 'Academic logs retrieved. Vasireddy Venkatadri Institute of Technology coordinates online.',
  skills: 'Scanning security inventory... JavaScript, Java, Linux, and backend libraries mapped.',
  experience: 'Opening mission logs... Fetching PR Co-Lead and Community Organizer records.',
  projects: 'Exfiltrating project repositories. CryptPACT zero-knowledge encryption verified.',
  contact: 'Reverse shell socket open. Secure communication channel ready for transmission.',
}

const sections = ['hero', 'about', 'education', 'skills', 'experience', 'projects', 'contact']

function getActiveSection() {
  const scrollY = window.scrollY + window.innerHeight * 0.4
  for (let i = sections.length - 1; i >= 0; i--) {
    const el = document.getElementById(sections[i])
    if (el && scrollY >= el.offsetTop) return sections[i]
  }
  return 'hero'
}

export default function CyberAssistant() {
  const [activeSec, setActiveSec] = useState('hero')
  const [typedText, setTypedText] = useState('')
  const [isIdle, setIsIdle] = useState(false)
  const idleTimer = useRef(null)

  // Idle tracking
  const resetIdleTimer = useCallback(() => {
    setIsIdle(false)
    clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => {
      setIsIdle(true)
    }, 10000) // 10 seconds idle
  }, [])

  // Track scroll position to update speech context
  const handleScroll = useCallback(() => {
    const sec = getActiveSection()
    setActiveSec((prev) => {
      if (sec !== prev) {
        setIsIdle(false)
        resetIdleTimer()
      }
      return sec
    })
  }, [resetIdleTimer])

  // Derive speechText dynamically during render phase to avoid unnecessary state hooks
  const speechText = isIdle
    ? 'System idle. Classified records are waiting, Agent.'
    : (sectionSpeeches[activeSec] || 'Awaiting instruction.')

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('mousemove', resetIdleTimer)
    window.addEventListener('keydown', resetIdleTimer)
    
    // Async initial load to satisfy React 19 compiler warnings
    const t = setTimeout(() => {
      handleScroll()
      resetIdleTimer()
    }, 50)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', resetIdleTimer)
      window.removeEventListener('keydown', resetIdleTimer)
      clearTimeout(t)
      clearTimeout(idleTimer.current)
    }
  }, [handleScroll, resetIdleTimer])

  // Typewriter effect (Uses absolute string accumulation to completely eliminate race conditions)
  useEffect(() => {
    let charIdx = 0
    let currentText = ''

    const interval = setInterval(() => {
      if (charIdx === 0) {
        setTypedText('')
      }
      if (charIdx < speechText.length) {
        currentText += speechText[charIdx]
        setTypedText(currentText)
        charIdx++
      } else {
        clearInterval(interval)
      }
    }, 20)

    return () => {
      clearInterval(interval)
    }
  }, [speechText])

  return (
    <div className="fixed bottom-6 right-6 z-40 max-w-sm w-[90vw] pointer-events-auto">
      <motion.div
        className="cyber-panel p-4 rounded-xl border border-primary/20 relative overflow-hidden"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        whileHover={{ boxShadow: '0 0 25px rgba(0, 255, 255, 0.15)', borderColor: 'rgba(0, 255, 255, 0.4)' }}
      >
        {/* Glowing border accent */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary via-primary-dark to-accent" />

        <div className="flex items-start gap-3 relative z-10">
          {/* Cyber avatar indicator */}
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 rounded-lg bg-dark-bg border border-primary/40 flex items-center justify-center relative overflow-hidden">
              <span className="text-xl">🤖</span>
              {/* Spinning scanning radar */}
              <div className="absolute inset-0 border border-t-accent/60 rounded-full animate-spin-slow" />
            </div>
            {/* Status dot */}
            <span className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ${isIdle ? 'bg-warning animate-pulse' : 'bg-accent animate-pulse-dot'} border border-black`} />
          </div>

          {/* Dialogue block */}
          <div className="flex-grow min-w-0 font-mono">
            <div className="flex items-center justify-between text-[8px] text-text-muted mb-1.5 font-bold uppercase tracking-widest">
              <span>CYBER_GUARDIAN_AI</span>
              <span className={isIdle ? 'text-warning' : 'text-accent'}>{isIdle ? 'IDLE' : 'ONLINE'}</span>
            </div>
            
            <p className="text-text-secondary text-[11px] leading-relaxed select-text min-h-[42px] break-words font-mono">
              {typedText}
              <motion.span
                className="inline-block w-1.5 h-3.5 bg-accent ml-0.5 align-middle"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              />
            </p>
          </div>
        </div>

        {/* Small cosmetic lines */}
        <div className="flex justify-between items-center mt-3 pt-2 border-t border-dark-border/60 text-[8px] text-text-muted font-mono tracking-wider">
          <div>LOC: {activeSec.toUpperCase()}</div>
          <div>MEM: OK</div>
        </div>
      </motion.div>
    </div>
  )
}
