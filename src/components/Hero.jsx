import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef } from 'react'
import Typewriter from './Typewriter'

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
}
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

// Holographic keyboard key component
function HoloKey({ char, delay, x, y, repeatDelay }) {
  return (
    <motion.div
      className="absolute font-mono text-[7px] font-bold select-none pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.9, 0.5, 0.9],
        scale: [0.8, 1, 0.9, 1],
        textShadow: [
          '0 0 4px #00FFFF',
          '0 0 10px #00FFFF, 0 0 20px #00FFFF',
          '0 0 4px #00FFFF',
          '0 0 10px #00FFFF',
        ],
      }}
      transition={{
        duration: 1.6,
        delay,
        repeat: Infinity,
        repeatDelay,
      }}
      style={{ color: '#00FFFF', left: x, top: y }}
    >
      {char}
    </motion.div>
  )
}

const keysData = [
  { char: '>', x: '8%',  y: '62%', delay: 0.2, repeatDelay: 0.5 },
  { char: '{', x: '14%', y: '66%', delay: 0.5, repeatDelay: 1.1 },
  { char: '0', x: '20%', y: '64%', delay: 0.8, repeatDelay: 0.7 },
  { char: '1', x: '26%', y: '67%', delay: 0.3, repeatDelay: 1.4 },
  { char: '}', x: '32%', y: '63%', delay: 1.1, repeatDelay: 0.9 },
  { char: '#', x: '10%', y: '70%', delay: 0.9, repeatDelay: 1.6 },
  { char: '$', x: '16%', y: '72%', delay: 0.4, repeatDelay: 0.4 },
  { char: '/', x: '22%', y: '71%', delay: 0.7, repeatDelay: 1.2 },
  { char: '&', x: '28%', y: '73%', delay: 1.4, repeatDelay: 0.8 },
]

// Floating data chip
function DataChip({ text, x, y, delay }) {
  return (
    <motion.div
      className="absolute font-mono text-[8px] px-1.5 py-0.5 rounded pointer-events-none"
      style={{
        left: x, top: y,
        background: 'rgba(0,255,255,0.08)',
        border: '1px solid rgba(0,255,255,0.3)',
        color: '#00FFFF',
        backdropFilter: 'blur(4px)',
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{
        opacity: [0, 1, 0.7, 1],
        y: [10, 0, -5, 0],
        boxShadow: [
          '0 0 0px rgba(0,255,255,0)',
          '0 0 8px rgba(0,255,255,0.4)',
          '0 0 4px rgba(0,255,255,0.2)',
          '0 0 8px rgba(0,255,255,0.4)',
        ],
      }}
      transition={{ duration: 3, delay, repeat: Infinity }}
    >
      {text}
    </motion.div>
  )
}

const chips = [
  { text: 'SYN_ACK', x: '5%',  y: '30%', delay: 0 },
  { text: '0x4A2F', x: '28%', y: '20%', delay: 0.8 },
  { text: 'ROOT', x: '3%',   y: '50%', delay: 1.4 },
  { text: 'BYPASS', x: '25%', y: '78%', delay: 0.4 },
  { text: 'nc -lvp', x: '6%', y: '85%', delay: 2.1 },
]

// Pre-define particle sparks properties to be pure during render
const sparkParticles = Array.from({ length: 12 }, (_, i) => ({
  left: `${10 + Math.sin(i * 1.1) * 18}%`,
  top: `${60 + Math.cos(i * 0.9) * 10}%`,
  width: 2 + (i % 3) * 0.8,
  height: 2 + (i % 3) * 0.8,
  delay: i * 0.18,
  duration: 1.2 + i * 0.15,
  colorIndex: i % 3,
}))

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const rawY   = useTransform(scrollYProgress, [0, 1], [0, 80])
  const rawX   = useTransform(scrollYProgress, [0, 1], [0, -30])
  const charY  = useSpring(rawY,  { stiffness: 60, damping: 20 })
  const charX  = useSpring(rawX,  { stiffness: 60, damping: 20 })
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* ── Background layers ─────────────────────────────── */}
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute inset-0 hex-pattern" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-dark-bg" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary-dark/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '-1.5s' }} />
      <div className="absolute top-1/2 left-[15%] w-64 h-64 bg-accent/5 rounded-full blur-[90px] animate-pulse" style={{ animationDelay: '-3s' }} />

      {/* ── Main grid ─────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex items-center min-h-screen">

        {/* ════ CHARACTER COLUMN ════ */}
        <motion.div
          className="absolute left-0 bottom-0 w-[480px] h-[92vh] pointer-events-none"
          style={{ y: charY, x: charX, opacity }}
        >

          {/* ── Cinematic entrance ── */}
          <motion.div
            className="relative w-full h-full"
            initial={{ x: -220, opacity: 0, filter: 'blur(20px)' }}
            animate={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          >

            {/* Ground glow beneath character */}
            <motion.div
              className="absolute bottom-[6%] left-[10%] w-[80%] h-[8%] rounded-full blur-[40px]"
              style={{ background: 'radial-gradient(ellipse, rgba(0,255,255,0.3) 0%, transparent 70%)' }}
              animate={{ opacity: [0.5, 1, 0.5], scaleX: [0.9, 1.1, 0.9] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Holographic screen glow (in front of the laptop area) */}
            <motion.div
              className="absolute"
              style={{
                left: '28%', top: '38%', width: '55%', height: '35%',
                background: 'radial-gradient(ellipse at 50% 60%, rgba(0,255,255,0.18) 0%, transparent 70%)',
                filter: 'blur(8px)',
              }}
              animate={{ opacity: [0.6, 1, 0.6], scale: [0.97, 1.03, 0.97] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Visor glow */}
            <motion.div
              className="absolute"
              style={{
                left: '24%', top: '14%', width: '28%', height: '10%',
                background: 'rgba(0,255,255,0.25)',
                filter: 'blur(10px)',
                borderRadius: '50%',
              }}
              animate={{ opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Holographic keyboard keys */}
            {keysData.map((k, i) => (
              <HoloKey key={i} {...k} />
            ))}

            {/* Data chips floating around */}
            {chips.map((c, i) => (
              <DataChip key={i} {...c} />
            ))}

            {/* Particle sparks from keyboard */}
            {sparkParticles.map((p, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full pointer-events-none"
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.width,
                  height: p.height,
                  background: p.colorIndex === 0 ? '#00ffff' : p.colorIndex === 1 ? '#0099ff' : '#ffffff',
                }}
                animate={{
                  y: [0, -(20 + i * 8)],
                  x: [(i % 2 === 0 ? 1 : -1) * i * 3],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  repeatDelay: 0.8,
                }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* ════ CONTENT COLUMN ════ */}
        <motion.div
          className="relative z-10 ml-auto w-full max-w-2xl text-center lg:text-left lg:ml-[40%]"
          variants={stagger}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={fadeUp} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary-light text-sm font-medium animate-pulse-border">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-dot" />
              Open to opportunities
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-text-primary leading-tight mb-4"
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-primary-light via-accent to-primary-light bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient font-mono">
              K Prem Naren
            </span>
          </motion.h1>

          <motion.div variants={fadeUp} className="text-xl sm:text-2xl text-text-secondary max-w-xl mb-3">
            B.Tech CSE · Cybersecurity · SOC Aspirant
          </motion.div>

          <motion.div variants={fadeUp} className="text-lg sm:text-xl max-w-xl mb-10 font-medium">
            <Typewriter />
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
            <motion.a
              href="#projects"
              className="relative px-8 py-3.5 bg-gradient-to-r from-primary to-primary-dark text-black font-bold rounded-xl overflow-hidden group shadow-lg shadow-primary/25"
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,255,255,0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="absolute inset-0 bg-white/15 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative flex items-center gap-2 font-mono">
                View Projects
                <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </motion.a>
            <motion.a
              href="#contact"
              className="px-8 py-3.5 border border-dark-border hover:border-primary/50 text-text-primary rounded-xl font-medium transition-all duration-200 font-mono"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get in Touch
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex items-center justify-center lg:justify-start gap-4">
            {[
              { href: 'https://github.com/premnaren', label: 'GitHub', path: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' },
              { href: 'https://www.linkedin.com/in/prem-naren-kanakamedala-225289305', label: 'LinkedIn', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
              { href: 'mailto:premnaren33@gmail.com', label: 'Email', path: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z' },
            ].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-dark-surface/50 backdrop-blur-sm border border-dark-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d={s.path} />
                </svg>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <span className="text-text-muted text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div
          className="w-[1px] h-10 bg-gradient-to-b from-accent/80 to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
