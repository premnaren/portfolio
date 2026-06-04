import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import GlitchHeader from './GlitchHeader'

const skills = [
  { name: 'Java', level: 45, icon: '☕', color: 'from-orange-500 to-red-500' },
  { name: 'JavaScript', level: 48, icon: '🟨', color: 'from-yellow-400 to-yellow-600' },
  { name: 'Node.js', level: 46, icon: '🟢', color: 'from-green-400 to-green-600' },
  { name: 'HTML', level: 50, icon: '🌐', color: 'from-orange-400 to-red-500' },
  { name: 'CSS', level: 44, icon: '🎨', color: 'from-blue-400 to-blue-600' },
  { name: 'Git', level: 47, icon: '🔀', color: 'from-orange-500 to-red-500' },
  { name: 'Linux', level: 45, icon: '🐧', color: 'from-yellow-300 to-yellow-500' },
  { name: 'MongoDB', level: 42, icon: '🍃', color: 'from-green-500 to-green-700' },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Animated background layers */}
      <div className="absolute inset-0 hex-pattern" />
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-float-slow" />
      <div className="absolute bottom-1/3 -right-48 w-96 h-96 bg-accent/10 rounded-full blur-[100px] animate-float-slow" style={{ animationDelay: '-5s' }} />

      {/* Decorative shapes */}
      <div className="absolute top-10 left-[20%] w-10 h-10 border border-primary/20 rotate-45 animate-float-slow opacity-40" />
      <div className="absolute bottom-20 right-[15%] w-14 h-14 border border-accent/15 rounded-full animate-float-slow opacity-30" style={{ animationDelay: '-3s' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <GlitchHeader text="Skills &" highlight="Tools" sectionId="skills" />

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={container}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={item}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group p-6 rounded-2xl bg-dark-surface/50 backdrop-blur-sm border border-dark-border hover:border-primary/30 transition-all duration-300 relative overflow-hidden hackable-card"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <motion.span
                    className="text-3xl"
                    whileHover={{ rotate: [0, -15, 15, -15, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {skill.icon}
                  </motion.span>
                  <span className="font-semibold text-text-primary">{skill.name}</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-dark-bg overflow-hidden border border-dark-border">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color} relative`}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
