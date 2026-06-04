import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import GlitchHeader from './GlitchHeader'

const leadershipOps = [
  {
    org: 'IEEE Student Branch, VVIT',
    role: 'PR Co-Lead',
    metrics: [
      { value: '5,000+', label: 'Fest Registrations' },
      { value: '2-Day', label: 'Technical Fest Operations' },
      { value: '100%', label: 'Campaign Coverage' },
    ],
    duties: [
      'Coordinated and executed comprehensive PR campaigns for high-impact technical events.',
      'Directed promotional strategy for a 2-day technical fest, achieving 4,000 - 5,000 registrations through targeted outreach and social media operations.',
      'Correlated event analytics to refine future outreach and improve registration rates by 25%.',
    ],
    color: 'border-primary/30',
  },
  {
    org: 'Make A Difference (MAD), Guntur',
    role: 'Community Organizer',
    metrics: [
      { value: '10+', label: 'Fellows Managed' },
      { value: '500+', label: 'Students Impacted' },
      { value: '3+', label: 'Core Departments Managed' },
    ],
    duties: [
      'Led the planning, tactical execution, and audit of community initiatives impacting 500+ students.',
      'Managed recruitment, onboarding, task allocation, and performance appraisal of a team of 10+ fellows.',
      'Served as the primary liaison between executive leadership and ground operational teams to maintain synergy.',
    ],
    color: 'border-accent/30',
  },
]

export default function Leadership() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="leadership" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 hex-pattern pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Futuristic dashboard elements */}
      <div className="absolute top-10 left-5 w-48 h-48 border border-dashed border-accent/5 rounded-full pointer-events-none animate-spin-slow" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <GlitchHeader text="Leadership" highlight="Operations" sectionId="leadership" />

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
          {leadershipOps.map((op, index) => (
            <motion.div
              key={op.org}
              className={`cyber-panel p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between hackable-card ${op.color}`}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)' }}
            >
              {/* Motherboard circuit lines background */}
              <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

              <div>
                {/* Organization and Role */}
                <div className="flex justify-between items-start mb-6 border-b border-dark-border pb-4 relative z-10">
                  <div>
                    <span className="text-[10px] text-text-muted font-mono uppercase tracking-widest block">OPERATIONAL DEPLOYMENT</span>
                    <h3 className="text-xl font-bold text-text-primary mt-1">{op.role}</h3>
                    <p className="text-primary-light text-xs font-mono mt-0.5">{op.org}</p>
                  </div>
                  <span className="text-2xl">⚡</span>
                </div>

                {/* Metrics grids */}
                <div className="grid grid-cols-3 gap-3 mb-6 relative z-10">
                  {op.metrics.map((m) => (
                    <div key={m.label} className="p-3 bg-black/40 border border-dark-border/40 rounded-xl text-center">
                      <div className="text-accent text-lg sm:text-xl font-bold font-mono tracking-tight leading-none">{m.value}</div>
                      <div className="text-[8px] text-text-muted font-mono mt-1 uppercase leading-snug">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Duties */}
                <div className="space-y-3 mb-6 relative z-10 font-sans">
                  <span className="text-[10px] text-text-muted font-mono uppercase tracking-wider block mb-1.5">&gt; DIRECTIVES_EXECUTED</span>
                  {op.duties.map((duty, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm text-text-secondary leading-relaxed">
                      <span className="text-primary font-mono select-none mt-0.5">&gt;</span>
                      <span>{duty}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status footer */}
              <div className="relative z-10 border-t border-dark-border/60 pt-4 flex items-center justify-between text-[8px] font-mono text-text-muted uppercase">
                <span>SECTOR: LEADER_REP_{index}</span>
                <span className="text-accent">VERIFICATION STATUS: 100% OK</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
