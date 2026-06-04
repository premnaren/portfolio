import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import GlitchHeader from './GlitchHeader'

const projects = [
  {
    title: 'CryptPACT',
    code: 'PROJECT_FILE: CRYPT_PACT_V2.0',
    subtitle: 'Secure Communication & Encrypted Storage System',
    objective: 'Engineer a zero-knowledge secure communication system with end-to-end encryption to prevent adversary interception and server-side compromise.',
    features: [
      'Implemented hybrid encryption protocol using RSA (4096-bit asymmetric key exchange) and AES (256-bit symmetric payload data security).',
      'Configured secure real-time WebSocket pipelines for encrypted chat sessions.',
      'Constructed MongoDB database schemas containing zero-knowledge hashed user identifiers and encrypted message vaults.',
    ],
    outcomes: 'Established a fully functional, zero-knowledge threat-proof communications module demonstrating cryptographic strength against man-in-the-middle attacks.',
    tags: ['HTML', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'WebSockets', 'JWT', 'RSA', 'AES'],
    image: '🔒',
    github: 'https://github.com/premnaren/cryptpact',
    live: 'https://cryptpact.onrender.com/',
    color: 'border-primary/30',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 mesh-bg pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Cyber overlay elements */}
      <div className="absolute bottom-20 left-[10%] w-16 h-16 border border-dashed border-primary/5 rounded-full pointer-events-none animate-spin-slow" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <GlitchHeader text="Classified" highlight="Projects" sectionId="projects" />

        <div className="max-w-2xl mx-auto mt-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              className={`cyber-panel p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between hackable-card ${project.color}`}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)' }}
            >
              {/* Grid backdrop */}
              <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

              <div>
                {/* Header: Project Code & Logo Badge */}
                <div className="flex justify-between items-start mb-6 border-b border-dark-border pb-4 relative z-10 font-mono">
                  <div>
                    <span className="text-[10px] text-text-muted uppercase tracking-widest block">REPOSITORY FILE</span>
                    <h3 className="text-base font-bold text-text-primary mt-0.5">{project.code}</h3>
                    <p className="text-primary-light text-xs mt-0.5">{project.subtitle}</p>
                  </div>
                  <span className="text-3xl">{project.image}</span>
                </div>

                {/* Tech specifications */}
                <div className="space-y-4 mb-6 relative z-10 font-mono">
                  <div>
                    <span className="text-[9px] text-text-muted uppercase block mb-1">&gt; OBJECTIVE</span>
                    <p className="text-text-secondary text-xs font-sans leading-relaxed">
                      {project.objective}
                    </p>
                  </div>

                  <div>
                    <span className="text-[9px] text-text-muted uppercase block mb-1">&gt; CORE_FEATURES</span>
                    <div className="space-y-1.5 font-sans">
                      {project.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed">
                          <span className="text-accent font-mono select-none mt-0.5">&gt;</span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] text-text-muted uppercase block mb-1">&gt; OPERATIONAL_OUTCOME</span>
                    <p className="text-text-secondary text-xs font-sans leading-relaxed">
                      {project.outcomes}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                {/* Ingested Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6 relative z-10 font-mono">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded bg-dark-bg border border-dark-border text-[9px] text-text-muted hover:border-primary/40 hover:text-primary-light transition-all duration-200">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="relative z-10 flex items-center gap-3 border-t border-dark-border/60 pt-4 font-mono text-xs">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow py-2.5 bg-primary/10 border border-primary/30 hover:bg-primary/20 hover:border-primary/60 text-primary-light text-center rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>&gt;_ SOURCE</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow py-2.5 bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:shadow-primary/30 text-black font-bold text-center rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>⚡ ACCESS_LIVE</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
