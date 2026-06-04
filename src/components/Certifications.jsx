import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GlitchHeader from './GlitchHeader'

const mockCertifications = [
  {
    id: 'cert-1',
    fileName: 'CREDENTIAL_001.BIN',
    title: 'CompTIA Security+',
    issuer: 'CompTIA',
    issueDate: 'May 2026',
    credId: 'SEC-78241A9',
    difficulty: 'MEDIUM',
    skills: ['Network Security', 'Threat Analysis', 'Risk Management', 'Security Controls'],
    color: 'from-cyan-500/20 to-blue-500/20',
    borderColor: 'border-primary/30',
  },
  {
    id: 'cert-2',
    fileName: 'CREDENTIAL_002.BIN',
    title: 'Cisco Certified CyberOps Associate',
    issuer: 'Cisco',
    issueDate: 'Jan 2026',
    credId: 'CCOPS-998124C',
    difficulty: 'LOW',
    skills: ['Security Monitoring', 'Host-based Analysis', 'Network Intrusion', 'Incident Response'],
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-primary-dark/30',
  },
  {
    id: 'cert-3',
    fileName: 'CREDENTIAL_003.BIN',
    title: 'Certified Ethical Hacker (CEH)',
    issuer: 'EC-Council',
    issueDate: 'Apr 2026',
    credId: 'CEH-110432E',
    difficulty: 'HIGH',
    skills: ['Penetration Testing', 'Vulnerability Assessment', 'Exploit Techniques', 'Footprinting'],
    color: 'from-emerald-500/20 to-teal-500/20',
    borderColor: 'border-accent/30',
  },
]

function EncryptedCard({ cert, onDecryptSuccess }) {
  const [isDecrypting, setIsDecrypting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [scrambleText, setScrambleText] = useState('LOCKED_FILE')
  const [isDecrypted, setIsDecrypted] = useState(false)

  const handleDecrypt = () => {
    if (isDecrypting || isDecrypted) return
    setIsDecrypting(true)
    setProgress(0)

    // Decrypting Scramble Text loop
    const chars = '0123456789ABCDEF!@#$%^&*()_+'
    const interval = setInterval(() => {
      let result = ''
      for (let i = 0; i < 12; i++) {
        result += chars[Math.floor(Math.random() * chars.length)]
      }
      setScrambleText(result)
    }, 60)

    // Progress bar loop
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          clearInterval(interval)
          setIsDecrypting(false)
          setIsDecrypted(true)
          onDecryptSuccess(cert.title)
          return 100
        }
        return prev + Math.floor(Math.random() * 8) + 4
      })
    }, 100)
  }

  return (
    <div className={`cyber-panel p-6 rounded-2xl relative overflow-hidden ${cert.borderColor} hackable-card flex flex-col justify-between min-h-[300px]`}>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />

      {/* Header Info */}
      <div className="flex justify-between items-center border-b border-dark-border pb-3 mb-4 font-mono text-[10px] text-text-muted">
        <span>FILE: {cert.fileName}</span>
        <span className={isDecrypted ? 'text-accent' : isDecrypting ? 'text-primary animate-pulse' : 'text-warning'}>
          {isDecrypted ? '● DECRYPTED' : isDecrypting ? '⚡ DECRYPTING' : '🔒 ENCRYPTED'}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!isDecrypted ? (
          // Locked view
          <motion.div
            key="locked"
            className="flex-grow flex flex-col justify-between"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex flex-col items-center justify-center py-6">
              <motion.div
                className="w-16 h-16 rounded-full bg-dark-bg border border-dark-border flex items-center justify-center text-2xl mb-4 relative"
                animate={isDecrypting ? { rotate: 360 } : {}}
                transition={isDecrypting ? { duration: 2, repeat: Infinity, ease: 'linear' } : {}}
              >
                <span>🔑</span>
                {isDecrypting && <span className="absolute inset-0 rounded-full border border-primary animate-ping" />}
              </motion.div>
              <div className="font-mono text-center">
                <span className="text-warning text-xs font-bold uppercase tracking-wider block">CLASSIFIED RECORD</span>
                <span className="text-text-primary text-sm font-bold tracking-widest uppercase block mt-1 font-mono">{scrambleText}</span>
              </div>
            </div>

            <div>
              {isDecrypting && (
                <div className="space-y-1 mb-4 font-mono text-[9px] text-primary-light">
                  <div className="flex justify-between">
                    <span>CRACKING RSA MODULE...</span>
                    <span>{Math.min(progress, 100)}%</span>
                  </div>
                  <div className="w-full bg-dark-bg h-1.5 rounded-full overflow-hidden border border-dark-border">
                    <div className="bg-primary h-full transition-all duration-100" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              )}

              <button
                onClick={handleDecrypt}
                disabled={isDecrypting}
                className="w-full py-3 bg-warning/10 border border-warning/40 hover:bg-warning/25 hover:border-warning/80 hover:text-white text-warning text-xs font-mono rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>&gt;_</span>
                <span>{isDecrypting ? 'DECRYPTING RECORD...' : 'RUN DECRYPTION AGENT'}</span>
              </button>
            </div>
          </motion.div>
        ) : (
          // Decrypted view
          <motion.div
            key="decrypted"
            className="flex-grow flex flex-col justify-between"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div>
              <div className="flex items-center gap-2 mb-2 font-mono text-[10px] text-accent">
                <span>[CLEARANCE APPROVED]</span>
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-1">{cert.title}</h3>
              <p className="text-text-muted text-xs font-mono mb-4">{cert.issuer} · issued {cert.issueDate}</p>

              <div className="space-y-3 mb-4">
                <div>
                  <div className="text-[9px] text-text-muted font-mono uppercase mb-1">Credential Hash</div>
                  <code className="text-[10px] text-primary-light font-mono block bg-black/40 px-2.5 py-1 rounded border border-dark-border">
                    {cert.credId}
                  </code>
                </div>
                <div>
                  <div className="text-[9px] text-text-muted font-mono uppercase mb-1">Skills Ingested</div>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span key={skill} className="px-2 py-0.5 rounded bg-dark-bg border border-dark-border text-[9px] text-text-secondary font-mono">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-dark-border/60 pt-4 flex items-center justify-between text-[9px] text-text-muted font-mono">
              <span>SECURITY_CLASS: A</span>
              <span>VERIFIED: YES</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Certifications() {
  const [decryptedCount, setDecryptedCount] = useState(0)
  const [log, setLog] = useState('Awaiting manual authorization keys...')

  const handleDecryptSuccess = (name) => {
    setDecryptedCount((prev) => prev + 1)
    setLog(`DECRYPTED: ${name.toUpperCase()} credential verified successfully!`)
  }

  return (
    <section id="certifications" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 hex-pattern pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <GlitchHeader text="Credential" highlight="Archives" sectionId="certifications" />

        {/* Global Security Console status */}
        <div className="max-w-4xl mx-auto mb-10 cyber-panel p-4 rounded-xl flex items-center justify-between gap-4 font-mono text-[10px] sm:text-xs">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
            <span className="text-text-secondary">SECURITY CORE VERIFICATION DATABASE</span>
          </div>
          <div className="text-primary-light uppercase tracking-wider hidden sm:block">
            {log}
          </div>
          <div className="px-2.5 py-0.5 rounded bg-dark-bg border border-dark-border text-text-primary">
            STATUS: {decryptedCount}/3 DECRYPTED
          </div>
        </div>

        {/* Grid of Certifications */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-6">
          {mockCertifications.map((cert) => (
            <EncryptedCard key={cert.id} cert={cert} onDecryptSuccess={handleDecryptSuccess} />
          ))}
        </div>
      </div>
    </section>
  )
}
