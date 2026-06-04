import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const bootLines = [
  'INITIALIZING EXPLOIT CONSOLE V4.0.9...',
  'RESOLVING HOST ADDRESS IP: 127.0.0.1...',
  'LOCATING TARGET: K_PREM_NAREN...',
  'ATTACK VECTOR: DEFENSIVE_LOG_ANALYSIS',
  'BYPASSING CORE FIREWALLS...',
  'CRACKING DOSSIER ENCRYPTION: AES-256-GCM',
  'AUTHORIZATION KEY SHA-512... VALIDATED',
  'STATUS: EXFILTRATION CHANNEL STABLE',
  'UPLINK FORWARDED TO SECURE TERMINAL...',
  'ACCESS GRANTED: WELCOME AGENT',
]

export default function SplashScreen({ onFinish }) {
  const [currentLineIdx, setCurrentLineIdx] = useState(0)
  const [lines, setLines] = useState([])
  const [bootComplete, setBootComplete] = useState(false)
  const [showAccess, setShowAccess] = useState(false)
  const canvasRef = useRef(null)

  // 1. Matrix Rain Background in Splash
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = canvas.width = window.innerWidth
    let h = canvas.height = window.innerHeight

    const handleResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const columns = Math.floor(w / 20)
    const yPositions = Array.from({ length: columns }, () => Math.random() * -500)

    let animationId
    const draw = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.15)'
      ctx.fillRect(0, 0, w, h)

      ctx.fillStyle = '#39FF14' // Neon Green
      ctx.font = '10px monospace'

      for (let i = 0; i < yPositions.length; i++) {
        const char = Math.random() > 0.5 ? '1' : '0'
        const x = i * 20
        const y = yPositions[i]

        ctx.fillText(char, x, y)

        if (y > h + 100) {
          yPositions[i] = Math.random() * -200
        } else {
          yPositions[i] += 8
        }
      }
      animationId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  // 2. Terminal Lines Typing Sequence
  useEffect(() => {
    if (currentLineIdx < bootLines.length) {
      const line = bootLines[currentLineIdx]
      let charIdx = 0
      let typedLine = ''

      const interval = setInterval(() => {
        if (charIdx < line.length) {
          typedLine += line[charIdx]
          setLines((prev) => {
            const updated = [...prev]
            updated[currentLineIdx] = typedLine
            return updated
          })
          charIdx++
        } else {
          clearInterval(interval)
          setCurrentLineIdx((prev) => prev + 1)
        }
      }, 15 + Math.random() * 20)

      return () => clearInterval(interval)
    } else {
      // Boot lines finished, show clearance
      setTimeout(() => setShowAccess(true), 400)
      setTimeout(() => setBootComplete(true), 1800)
    }
  }, [currentLineIdx])

  // Trigger callback when complete
  useEffect(() => {
    if (bootComplete) {
      const timer = setTimeout(() => {
        onFinish()
      }, 600)
      return () => clearTimeout(timer)
    }
  }, [bootComplete, onFinish])

  return (
    <AnimatePresence>
      {!bootComplete && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-dark-bg select-none cursor-wait overflow-hidden font-mono p-6 sm:p-12"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Matrix canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 opacity-[0.06] pointer-events-none" />

          {/* Glowing scanner line */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              className="absolute left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-primary/50 to-transparent shadow-[0_0_12px_#00FFFF]"
              animate={{ top: ['0%', '100%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          {/* Header Dashboard Metrics */}
          <div className="relative z-10 flex items-center justify-between border-b border-primary/20 pb-4 text-[10px] sm:text-xs text-primary-light/80">
            <div>SYS_LOG: TERMINAL_BOOT</div>
            <div className="flex items-center gap-3">
              <span className="animate-pulse">● SECURE_LINK</span>
              <span>PORT: 8080</span>
              <span>BAUD: 115200</span>
            </div>
          </div>

          {/* Console Text Lines */}
          <div className="relative z-10 flex-grow my-8 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-black/80 backdrop-blur-md border border-dark-border p-6 rounded-xl cyber-panel shadow-[0_0_30px_rgba(0,255,255,0.05)]">
              <div className="flex items-center gap-2 mb-4 border-b border-dark-border pb-3">
                <span className="w-3.5 h-3.5 rounded-full bg-warning animate-pulse" />
                <span className="w-3.5 h-3.5 rounded-full bg-accent" />
                <span className="w-3.5 h-3.5 rounded-full bg-primary" />
                <span className="text-[10px] text-text-muted uppercase ml-2 tracking-wider">Breach shell session</span>
              </div>
              <div className="space-y-2.5 text-xs sm:text-sm font-mono min-h-[220px]">
                {lines.map((line, i) => {
                  const isLast = i === lines.length - 1
                  const isError = line.includes('WARNING') || line.includes('BYPASSING')
                  const isSuccess = line.includes('ACCESS') || line.includes('GRANTED') || line.includes('VALIDATED')
                  return (
                    <div
                      key={i}
                      className={`${
                        isSuccess
                          ? 'text-accent font-bold'
                          : isError
                          ? 'text-primary-light'
                          : 'text-text-secondary'
                      } flex items-center gap-2`}
                    >
                      <span className="text-primary select-none">&gt;</span>
                      <span>{line}</span>
                      {isLast && currentLineIdx < bootLines.length && (
                        <motion.span
                          className="inline-block w-1.5 h-3 bg-primary"
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity }}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Access Granted Glitch Overlay */}
          <AnimatePresence>
            {showAccess && (
              <motion.div
                className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="px-8 py-5 border-2 border-accent text-accent font-bold text-xl sm:text-3xl tracking-widest relative overflow-hidden bg-accent/5 rounded-xl shadow-[0_0_40px_rgba(57,255,20,0.2)]"
                  initial={{ scale: 0.8, rotateX: 90 }}
                  animate={{ scale: 1, rotateX: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  {/* Glitch block layers */}
                  <span className="absolute inset-0 bg-accent/10 translate-x-full animate-shimmer" />
                  <span className="glitch-text block font-mono">ACCESS GRANTED</span>
                  <div className="absolute top-1 left-2 text-[8px] text-accent/50 tracking-normal font-normal">DECRYPT COMPLETE</div>
                </motion.div>
                <motion.p
                  className="text-text-secondary text-xs sm:text-sm font-mono mt-4 tracking-widest"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  DECRYPTION STATUS: 100% UNLOCKED
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Metrics */}
          <div className="relative z-10 flex items-center justify-between border-t border-primary/20 pt-4 text-[9px] text-text-muted uppercase tracking-wider">
            <div>SECURE SHELL PROTOCOL ACTIVE</div>
            <div>[NODE_001]</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
