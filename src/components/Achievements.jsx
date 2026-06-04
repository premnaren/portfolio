import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import GlitchHeader from './GlitchHeader'

const achievementsList = [
  {
    id: 'ach-1',
    title: 'CTF Gladiator',
    category: 'Cybersecurity',
    xp: 1200,
    icon: '🏆',
    description: 'Bypassed complex web application vulnerability labs and completed cryptography cracking modules.',
    outcome: 'Unlocked flag and bypassed firewalls.',
  },
  {
    id: 'ach-2',
    title: 'PR Campaign Overlord',
    category: 'IEEE Leadership',
    xp: 1500,
    icon: '📣',
    description: 'Coordinated PR outreach for the technical fest, securing 5,000+ registrations within a 2-day period.',
    outcome: 'Maximized VVIT campus engagement record.',
  },
  {
    id: 'ach-3',
    title: 'Synergy Catalyst',
    category: 'MAD Operations',
    xp: 1800,
    icon: '👥',
    description: 'Managed recruitment, onboarding, and coordination of 10+ Fellows, impacting 500+ students.',
    outcome: 'Maintained 100% operational throughput.',
  },
  {
    id: 'ach-4',
    title: 'CryptPACT Developer',
    category: 'Development',
    xp: 1000,
    icon: '🔐',
    description: 'Engineered a zero-knowledge secure communication system with RSA key exchange and AES data security.',
    outcome: 'Secure channel socket fully operational.',
  },
  {
    id: 'ach-5',
    title: 'SOC Analyst Ready',
    category: 'Academic Specialty',
    xp: 1500,
    icon: '🛡️',
    description: 'Mastered the fundamentals of defensive security, network log monitoring, and SIEM architectures.',
    outcome: 'Prepared for Security Operations deployments.',
  },
]

export default function Achievements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [totalXp, setTotalXp] = useState(0)
  const [clickedAch, setClickedAch] = useState(new Set())
  const [unlockedMessage, setUnlockedMessage] = useState('')

  const handleUnlock = (ach) => {
    if (clickedAch.has(ach.id)) return
    setClickedAch((prev) => {
      const next = new Set(prev)
      next.add(ach.id)
      return next
    })
    setTotalXp((prev) => prev + ach.xp)
    setUnlockedMessage(`ACHIEVEMENT UNLOCKED: ${ach.title} (+${ach.xp} XP)`)
    setTimeout(() => setUnlockedMessage(''), 3000)
  }

  return (
    <section id="achievements" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 hex-pattern pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Cyber ambient glows */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <GlitchHeader text="Classified" highlight="Achievements" sectionId="achievements" />

        {/* Global XP Level Bar */}
        <div className="max-w-4xl mx-auto mb-10 cyber-panel p-6 rounded-2xl relative overflow-hidden flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="font-mono text-center sm:text-left">
            <span className="text-[10px] text-text-muted uppercase tracking-widest block">AGENT PROFILE RANKS</span>
            <h3 className="text-xl font-bold text-text-primary mt-0.5">LEVEL 5: SECURITY ANALYST</h3>
          </div>
          
          {/* XP Progress Bar */}
          <div className="w-full sm:w-1/2 font-mono text-xs">
            <div className="flex justify-between text-[10px] text-text-secondary font-semibold uppercase mb-1">
              <span>EXP SCORE INGESTED</span>
              <span className="text-accent">{totalXp} / 7000 XP</span>
            </div>
            <div className="w-full h-3 rounded-full bg-dark-bg border border-dark-border overflow-hidden p-0.5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary via-primary-dark to-accent"
                initial={{ width: 0 }}
                animate={isInView ? { width: `${Math.min((totalXp / 7000) * 100, 100)}%` } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>

        {/* Unlocked Toast Event Message */}
        <AnimatePresence>
          {unlockedMessage && (
            <motion.div
              className="fixed top-20 right-6 z-50 px-6 py-3 border border-accent bg-dark-elevated text-accent font-bold text-xs font-mono rounded-xl shadow-[0_0_20px_rgba(57,255,20,0.15)] flex items-center gap-3"
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.9 }}
            >
              <span className="animate-ping w-2 h-2 rounded-full bg-accent" />
              <span>{unlockedMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Achievements Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mt-6">
          {achievementsList.map((ach) => {
            const isUnlocked = clickedAch.has(ach.id)
            return (
              <motion.div
                key={ach.id}
                onClick={() => handleUnlock(ach)}
                className={`cyber-panel p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[220px] transition-all duration-300 hackable-card ${
                  isUnlocked
                    ? 'border-accent/40 bg-accent/5 shadow-[0_0_15px_rgba(57,255,20,0.05)] cursor-default'
                    : 'border-dark-border/80 hover:border-primary/40 cursor-pointer'
                }`}
                whileHover={!isUnlocked ? { y: -5 } : {}}
              >
                {/* Visual Lock status dot overlay */}
                <div className="absolute top-2 right-2 text-[9px] font-mono font-bold">
                  {isUnlocked ? (
                    <span className="text-accent uppercase">UNLOCKED</span>
                  ) : (
                    <span className="text-text-muted uppercase">LOCKED [+XP]</span>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{ach.icon}</span>
                    <div>
                      <span className="text-[9px] text-text-muted font-mono uppercase tracking-widest block">{ach.category}</span>
                      <h4 className="text-sm font-bold text-text-primary mt-0.5">{ach.title}</h4>
                    </div>
                  </div>

                  <p className="text-text-secondary text-xs leading-relaxed mb-4">
                    {ach.description}
                  </p>
                </div>

                <div>
                  <div className="border-t border-dark-border/60 pt-3 flex justify-between items-center text-[9px] font-mono">
                    <span className="text-text-muted uppercase">XP REWARD:</span>
                    <span className={isUnlocked ? 'text-accent font-bold' : 'text-primary'}>+{ach.xp} XP</span>
                  </div>
                  {isUnlocked && (
                    <motion.div
                      className="text-[9px] font-mono text-accent font-bold mt-1 uppercase"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      &gt; {ach.outcome}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
