import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import GlitchHeader from './GlitchHeader'

const missions = [
  {
    code: 'MISSION: IEEE_PR_OUTREACH',
    role: 'PR Co-Lead',
    org: 'IEEE Student Branch, VVIT',
    period: 'Mar 2025 - Mar 2026',
    objective: 'Direct promotional campaigns and strategic outreach channels for technical symposium fests.',
    responsibilities: [
      'Coordinated and executed comprehensive PR campaigns for technical events, achieving up to 5,000+ registrations for a 2-day fest.',
      'Refined engagement vectors based on user analytics to optimize registration targets.',
    ],
    tools: ['Analytical Dashboards', 'PR Outreach Software', 'Campaign Architecture'],
    status: 'COMPLETED',
    color: 'border-primary/30',
    indicatorColor: 'bg-primary',
  },
  {
    code: 'MISSION: MAD_COMMUNITY_DEV',
    role: 'Community Organizer',
    org: 'Make A Difference (MAD), Guntur',
    period: 'Apr 2025 - Feb 2026',
    objective: 'Supervise community initiatives, manage regional volunteers, and allocate student educational projects.',
    responsibilities: [
      'Led the planning and execution of community initiatives that impact 500+ students, ensuring smooth coordination of activities.',
      'Managed a team of 10+ Fellows, handling recruitment, onboarding, and task allocation.',
      'Served as the primary point of contact for team coordination and communication.',
    ],
    tools: ['Resource Management', 'Onboarding Pipelines', 'Team Coordination Log'],
    status: 'COMPLETED',
    color: 'border-accent/30',
    indicatorColor: 'bg-accent',
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 hex-pattern pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Decorative motherboard traces */}
      <div className="absolute top-10 right-10 w-24 h-24 border border-primary/10 rounded-full animate-float-slow opacity-40 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <GlitchHeader text="Mission" highlight="Logs" sectionId="experience" />

        <div className="space-y-8 max-w-4xl mx-auto mt-12">
          {missions.map((mission, idx) => (
            <motion.div
              key={mission.code}
              className={`cyber-panel p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between hackable-card ${mission.color}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ scale: 1.01, boxShadow: '0 0 25px rgba(0,255,255,0.08)' }}
            >
              {/* Central scanning laser grid overlay */}
              <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

              <div>
                {/* Header: Mission Code & Period */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-6 border-b border-dark-border pb-4 relative z-10 font-mono">
                  <div>
                    <span className="text-[10px] text-text-muted uppercase tracking-widest block">OPERATIONAL LOG</span>
                    <h3 className="text-sm font-bold text-primary-light mt-0.5">{mission.code}</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-dark-bg border border-dark-border text-text-muted text-[10px]">
                      {mission.period}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-accent/10 border border-accent/30 text-accent text-[9px] font-bold">
                      {mission.status}
                    </span>
                  </div>
                </div>

                {/* Role Details */}
                <div className="grid md:grid-cols-4 gap-6 relative z-10 font-mono mb-6">
                  <div className="md:col-span-1 border-r border-dark-border/60 pr-4">
                    <div className="text-[9px] text-text-muted uppercase">Deployment Role</div>
                    <div className="text-text-primary font-bold text-sm mt-0.5">{mission.role}</div>
                    
                    <div className="text-[9px] text-text-muted uppercase mt-4">Deployment Organization</div>
                    <div className="text-text-secondary font-bold text-xs mt-0.5">{mission.org}</div>
                  </div>

                  <div className="md:col-span-3 pl-0 md:pl-2 space-y-4">
                    <div>
                      <div className="text-[9px] text-text-muted uppercase mb-1">Mission Objective</div>
                      <p className="text-text-secondary text-xs sm:text-sm font-sans leading-relaxed">
                        {mission.objective}
                      </p>
                    </div>

                    <div>
                      <div className="text-[9px] text-text-muted uppercase mb-1">Directives Completed</div>
                      <div className="space-y-2 font-sans">
                        {mission.responsibilities.map((resp, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs text-text-secondary leading-relaxed">
                            <span className="text-accent font-mono select-none mt-0.5">&gt;</span>
                            <span>{resp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tools Ingested */}
              <div className="relative z-10 border-t border-dark-border/60 pt-4 flex flex-wrap items-center justify-between gap-3 text-[9px] font-mono text-text-muted uppercase">
                <div className="flex items-center gap-2">
                  <span>TOOLS_INGESTED:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {mission.tools.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-dark-bg border border-dark-border text-text-secondary text-[8px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <span>ACCESS_LEVEL: LEVEL_4</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
