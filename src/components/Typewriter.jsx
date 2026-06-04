import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const roles = [
  'Aspiring SOC Analyst',
  'Cybersecurity Student',
  'Team Leader & Coordinator',
  'Open Source Enthusiast',
]

export default function Typewriter() {
  const [index, setIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[index]
    let timeout

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 80)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 40)
    } else if (deleting && charIndex === 0) {
      timeout = setTimeout(() => {
        setDeleting(false)
        setIndex((i) => (i + 1) % roles.length)
      }, 100)
    }
    return () => clearTimeout(timeout)
  }, [charIndex, deleting, index])

  return (
    <motion.span
      className="text-primary-light inline-block"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <span className="text-text-muted">&lt;</span>
      {roles[index].slice(0, charIndex)}
      <span className="text-accent animate-pulse">|</span>
      <span className="text-text-muted">/&gt;</span>
    </motion.span>
  )
}
