import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import GlitchHeader from './GlitchHeader'

const contactInfo = [
  { icon: '📧', label: 'SECURE_EMAIL', value: 'premnaren33@gmail.com', href: 'mailto:premnaren33@gmail.com' },
  { icon: '📍', label: 'GEO_COORDINATES', value: 'Guntur, Andhra Pradesh' },
  { icon: '📱', label: 'COMMS_CHANNEL', value: '9381142488', href: 'tel:9381142488' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSending, setIsSending] = useState(false)
  const [isSent, setIsSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return
    setIsSending(true)
    setTimeout(() => {
      setIsSending(false)
      setIsSent(true)
    }, 2000)
  }

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }))
  }

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 mesh-bg pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Cyber circuit designs */}
      <div className="absolute bottom-10 left-10 w-24 h-24 border border-dashed border-primary/5 rounded-full pointer-events-none animate-float-slow" />
      <div className="absolute top-1/3 right-10 w-32 h-32 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <GlitchHeader text="Secure" highlight="Uplink" sectionId="contact" />

        <div className="grid lg:grid-cols-5 gap-8 max-w-4xl mx-auto mt-12">
          {/* Contact form */}
          <motion.div
            className="lg:col-span-3 w-full"
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {isSent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-2xl bg-dark-surface/50 backdrop-blur-sm border border-accent/50 text-center relative overflow-hidden font-mono"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent pointer-events-none" />
                <motion.div
                  className="w-16 h-16 mx-auto rounded-full bg-accent/10 border border-accent/40 flex items-center justify-center mb-6"
                  animate={{ scale: [1, 1.1, 1], boxShadow: ['0 0 0px rgba(57,255,20,0)', '0 0 20px rgba(57,255,20,0.3)', '0 0 0px rgba(57,255,20,0)'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-3xl">🔑</span>
                </motion.div>
                <h3 className="text-xl font-bold text-text-primary mb-2 uppercase tracking-wider">UPLINK TRANSMISSION OK</h3>
                <p className="text-accent text-[10px] uppercase tracking-widest mb-6">Handshake secured · payload exfiltrated</p>
                
                <div className="p-4 rounded-xl bg-black/50 border border-dark-border text-left text-xs text-text-secondary space-y-2 mb-6">
                  <p className="text-primary-light">&gt; encrypting message content... [OK]</p>
                  <p className="text-primary-light">&gt; establishing ssl connection to premnaren33@gmail.com... [OK]</p>
                  <p className="text-accent">&gt; data packets transmitted. status code: 200 SUCCESS</p>
                </div>
                
                <button
                  onClick={() => { setIsSent(false); setFormData({ name: '', email: '', subject: '', message: '' }) }}
                  className="px-6 py-2.5 bg-dark-bg border border-dark-border hover:border-accent/60 hover:text-accent rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer"
                >
                  &gt;_ SEND_NEW_TRANSMISSION
                </button>
              </motion.div>
            ) : isSending ? (
              <div className="p-8 rounded-2xl bg-dark-surface/50 backdrop-blur-sm border border-primary/30 flex flex-col items-center justify-center min-h-[390px] relative overflow-hidden font-mono text-center">
                <div className="spinner mb-6" />
                <h3 className="text-lg font-bold text-text-primary mb-2 uppercase tracking-wider">ESTABLISHING ENCRYPTED SOCKET...</h3>
                <p className="text-text-muted text-xs animate-pulse">&gt;_ Negotiating DH-Key-Exchange (Curve25519)...</p>
                <div className="absolute left-0 top-0 w-full h-1 bg-gradient-to-r from-primary to-accent animate-shimmer" />
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl bg-dark-surface/50 backdrop-blur-sm border border-dark-border space-y-5 hackable-card font-mono text-xs"
              >
                <div className="flex items-center gap-2 border-b border-dark-border pb-3 mb-4 text-[10px] text-text-muted uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 rounded-full bg-warning animate-pulse" />
                  <span>TRANSMIT REVERSE SHELL DATA</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-[10px] text-text-secondary uppercase mb-2">Sender Name</label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="IDENTIFIER"
                      className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-text-primary placeholder-text-muted focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,255,255,0.15)] transition-all duration-200 font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[10px] text-text-secondary uppercase mb-2">Sender Comms Port</label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="email@port.com"
                      className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-text-primary placeholder-text-muted focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,255,255,0.15)] transition-all duration-200 font-mono text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-[10px] text-text-secondary uppercase mb-2">Transmission Subject</label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="TOPIC_HEADER"
                    className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-text-primary placeholder-text-muted focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,255,255,0.15)] transition-all duration-200 font-mono text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-[10px] text-text-secondary uppercase mb-2">Encrypted Payload</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Enter classified message body..."
                    className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-text-primary placeholder-text-muted focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,255,255,0.15)] transition-all duration-200 resize-none font-mono text-xs"
                  />
                </div>
                <motion.button
                  type="submit"
                  className="w-full px-6 py-3.5 bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:shadow-primary/35 text-black font-bold rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <span>[EXECUTE_TRANSMISSION]</span>
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Contact info cards */}
          <motion.div
            className="lg:col-span-2 space-y-4"
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {contactInfo.map((info) => (
              <motion.a
                key={info.label}
                href={info.href || '#'}
                {...(info.href ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="block p-6 rounded-2xl bg-dark-surface/50 backdrop-blur-sm border border-dark-border hover:border-primary/40 transition-all duration-300 relative group hackable-card font-mono"
                whileHover={{ y: -4, x: 4 }}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative flex items-center gap-4">
                  <motion.span
                    className="text-3xl"
                    whileHover={{ scale: 1.15, rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.3 }}
                  >
                    {info.icon}
                  </motion.span>
                  <div>
                    <p className="text-text-muted text-[10px] uppercase tracking-wider">{info.label}</p>
                    <p className="text-text-primary text-xs font-bold mt-0.5 break-all">{info.value}</p>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
