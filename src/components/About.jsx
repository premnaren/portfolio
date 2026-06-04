import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import AnimatedCounter from './AnimatedCounter'
import GlitchHeader from './GlitchHeader'

const stats = [
  { value: 'B.Tech', label: 'CSE - Cyber Security' },
  { value: '7.6', label: 'Current GPA' },
  { value: '2027', label: 'Expected Graduation' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Decorative blobs */}
      <div className="absolute top-10 right-10 w-32 h-32 border border-primary/10 rounded-full animate-float-slow opacity-40" />
      <div className="absolute bottom-10 left-10 w-24 h-24 border border-accent/10 animate-morph animate-float-slow opacity-30" style={{ animationDelay: '-3s' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <GlitchHeader text="About" highlight="Me" sectionId="about" />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Avatar card */}
          <motion.div
            className="lg:col-span-2"
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <div className="relative h-full p-8 rounded-2xl bg-dark-surface/50 backdrop-blur-sm border border-dark-border overflow-hidden group card-overlay hackable-card">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex flex-col items-center justify-center h-full gap-4">
                <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center animate-float">
                  <span className="text-7xl">🛡️</span>
                </div>
                <div className="text-center">
                  <p className="text-text-muted text-sm">Cyber Security & IoT</p>
                  <p className="text-text-primary font-medium">VVIT, Guntur</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="lg:col-span-3 space-y-6"
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <div className="p-8 rounded-2xl bg-dark-surface/50 backdrop-blur-sm border border-dark-border hackable-card">
              <h3 className="text-2xl font-semibold text-text-primary mb-4">
                Cybersecurity Student & <span className="text-primary-light">SOC Aspirant</span>
              </h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                Highly motivated B.Tech student at Vasireddy Venkatadri Institute of Technology
                with a strong background in team coordination and a definitive goal of becoming
                an SOC Analyst.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Proficient in team dynamics, problem-solving, and handling large-scale operations
                through leadership roles at{' '}
                <a href="#" className="underline-slide text-accent hover:text-accent transition-colors">Make A Difference (MAD)</a> and{' '}
                <a href="#" className="underline-slide text-accent hover:text-accent transition-colors">IEEE</a>.
                Actively mastering defensive security, network monitoring, and log analysis.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <AnimatedCounter key={stat.label} {...stat} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
