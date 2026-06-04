import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function AnimatedCounter({ value, label, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="text-center p-6 rounded-2xl bg-dark-surface border border-dark-border hover:border-primary/30 transition-all duration-300 group">
      <motion.div
        className="text-2xl font-bold bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {value}{suffix}
      </motion.div>
      <p className="text-text-muted text-sm mt-1">{label}</p>
      <div className="w-0 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-3 group-hover:w-3/4 transition-all duration-300" />
    </div>
  )
}
