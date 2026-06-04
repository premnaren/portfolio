import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import GlitchHeader from './GlitchHeader'

const educationDetails = {
  degree: 'B.Tech - Computer Science and Engineering',
  specialization: 'Cyber Security & IoT including Blockchain Technology',
  institution: 'Vasireddy Venkatadri Institute of Technology (VVIT)',
  location: 'Guntur, Andhra Pradesh, India',
  period: 'Expected Graduation: 2027',
  gpa: 'GPA: 7.6 / 10',
  description: 'Actively pivoting to master the fundamentals of defensive security, network monitoring, and log analysis. Curated courses include cryptography protocols, security operations center (SOC) fundamentals, wireless node protection, blockchain smart contract audit principles, and hands-on laboratory hacking sessions.',
}

export default function Education() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section id="education" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 hex-pattern pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Decorative cybernetic overlay rings */}
      <div className="absolute top-1/4 -right-24 w-80 h-80 rounded-full border border-primary/5 pointer-events-none flex items-center justify-center animate-spin-slow">
        <div className="w-64 h-64 rounded-full border border-dashed border-primary/10" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={containerRef}>
        <GlitchHeader text="Academic" highlight="Coordinates" sectionId="education" />

        <div className="max-w-4xl mx-auto mt-12 grid md:grid-cols-5 gap-8 items-stretch">
          {/* Diagnostic Metrics Left Column */}
          <motion.div 
            className="md:col-span-2 flex flex-col justify-between gap-4 animate-fade-in"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="cyber-panel p-6 rounded-2xl relative overflow-hidden flex-grow hackable-card flex flex-col justify-center">
              <div className="absolute top-2 right-2 text-[9px] font-mono text-primary/40">SYS_STATS</div>
              <h4 className="text-xs font-mono font-bold text-primary mb-4 uppercase tracking-wider">&gt; ACADEMIC_INDEX</h4>
              <div className="space-y-4">
                <div>
                  <div className="text-[10px] text-text-muted font-mono uppercase">Current Target</div>
                  <div className="text-text-primary font-bold text-lg">B.Tech Degree</div>
                </div>
                <div>
                  <div className="text-[10px] text-text-muted font-mono uppercase">Performance Metric</div>
                  <div className="text-accent font-bold text-2xl font-mono">{educationDetails.gpa.split(': ')[1]}</div>
                </div>
                <div>
                  <div className="text-[10px] text-text-muted font-mono uppercase">Completeness</div>
                  <div className="w-full bg-dark-bg h-2 rounded-full overflow-hidden mt-1 border border-dark-border">
                    <motion.div 
                      className="bg-gradient-to-r from-primary to-accent h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '75%' } : {}}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    />
                  </div>
                  <div className="flex justify-between text-[8px] text-text-muted font-mono mt-1">
                    <span>Y1-Y3 COMPLETED</span>
                    <span>75%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Timeline Card Column */}
          <motion.div 
            className="md:col-span-3 cyber-panel p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between hackable-card"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {/* Holographic grid grid-lines */}
            <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs text-primary-light font-mono font-medium">
                  {educationDetails.period}
                </span>
                <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-xs text-accent font-mono font-medium">
                  Guntur, AP
                </span>
              </div>

              <h3 className="text-2xl font-bold text-text-primary leading-tight mb-1">
                {educationDetails.degree}
              </h3>
              <p className="text-primary-light font-mono text-xs mb-6">
                {educationDetails.specialization}
              </p>

              <div className="border-l border-primary/20 pl-4 py-2 my-4 relative">
                {/* Glowing packet node trigger */}
                <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-accent border-2 border-dark-bg animate-pulse-dot" />
                
                <h4 className="text-text-primary font-semibold text-sm">
                  {educationDetails.institution}
                </h4>
                <p className="text-text-muted text-xs font-mono">{educationDetails.location}</p>
              </div>

              <p className="text-text-secondary text-sm leading-relaxed mb-6 font-sans">
                {educationDetails.description}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-dark-border pt-4 text-[10px] font-mono text-text-muted">
              <span>STATUS: ACADEMIC_UPLINK_STABLE</span>
              <span>VERIFIED: 100% OK</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
