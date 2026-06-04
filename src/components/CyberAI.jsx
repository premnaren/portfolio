import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import * as THREE from 'three'

// Enable/disable the temporary debugging overlay panel
const SHOW_DEBUG_PANEL = true

// ─── Section Configuration ────────────────────────────────────────────────
const sections = [
  { id: 'hero',       label: 'INITIALIZING ACCESS',     color: '#00FFFF' }, // Neon Cyan
  { id: 'about',      label: 'DOWNLOADING DOSSIER',     color: '#0099FF' }, // Electric Blue
  { id: 'education',  label: 'RESOLVING ACADEMICS',     color: '#00FFFF' }, // Neon Cyan
  { id: 'skills',     label: 'MAPPING WEAPONRY',        color: '#39FF14' }, // Neon Green
  { id: 'experience', label: 'DECODING OPERATIONS',     color: '#39FF14' }, // Neon Green
  { id: 'projects',   label: 'EXFILTRATING SYSTEMS',     color: '#00FFFF' }, // Neon Cyan
  { id: 'contact',    label: 'OPENING REVERSE SHELL',   color: '#FF003C' }, // Warning Red
]

function getActiveSection() {
  const scrollY = window.scrollY + window.innerHeight * 0.4
  for (let i = sections.length - 1; i >= 0; i--) {
    const el = document.getElementById(sections[i].id)
    if (el && scrollY >= el.offsetTop) return sections[i].id
  }
  return 'hero'
}

// ─── Cyberspace Canvas Component (WebGL Core + 2D Exfiltration Overlay) ────
function CyberspaceCanvas({ activeSection, glitching, setDebugInfo }) {
  const containerRef = useRef(null)
  const canvas2DRef = useRef(null)
  const animRef = useRef(null)
  const mousePos = useRef({ x: 0, y: 0 })
  const lastMouseX = useRef(0)
  const lastMouseY = useRef(0)
  
  // References
  const glitchingRef = useRef(glitching)
  const targetElements = useRef([])
  const terminalScreenPos = useRef({ x: 150, y: 400 })

  useEffect(() => {
    glitchingRef.current = glitching
  }, [glitching])

  // Mouse move event hook
  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current.x = (e.clientX / window.innerWidth) - 0.5
      mousePos.current.y = (e.clientY / window.innerHeight) - 0.5
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Scan section headers and cards to draw exfiltration curves
  useEffect(() => {
    const scanTargets = () => {
      const sectionEl = document.getElementById(activeSection)
      if (sectionEl) {
        const headers = Array.from(sectionEl.querySelectorAll('.hackable-header'))
        const items = Array.from(sectionEl.querySelectorAll('.hackable-card, .hackable-target, a[href^="#"]'))
        targetElements.current = [
          ...headers.map(el => ({ el, type: 'header', key: activeSection + '-hdr' })),
          ...items.slice(0, 3).map((el, i) => ({ el, type: 'card', key: activeSection + '-item-' + i }))
        ]
      }
    }
    scanTargets()
    const timer = setInterval(scanTargets, 1500)
    return () => clearInterval(timer)
  }, [activeSection])


  // ─── 3D WEBGL GRAPHICS RENDER LOOP ───
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let w = container.clientWidth
    let h = container.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000)
    camera.position.set(0, 0, 70)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(w, h)
    
    const isMobile = window.innerWidth < 768
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = false

    container.appendChild(renderer.domElement)

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0x0a0a20, 2.0)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0x00FFFF, 3.0)
    keyLight.position.set(-15, 25, 20)
    scene.add(keyLight)

    const holoLight = new THREE.PointLight(0x00FFFF, 3.0, 50)
    holoLight.position.set(0, 0, 0)
    scene.add(holoLight)

    // ─── Procedural Cyber AI Core Geometry ───
    const cyberAIGroup = new THREE.Group()
    scene.add(cyberAIGroup)

    // 1. Inner Wireframe Core Processor (Polygonal Wireframe Shell)
    const innerGeo = new THREE.IcosahedronGeometry(5.2, 2)
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x00FFFF,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })
    const innerMesh = new THREE.Mesh(innerGeo, innerMat)
    cyberAIGroup.add(innerMesh)

    // 2. Outer Core Particle shell
    const particleCount = 380
    const particleGeo = new THREE.BufferGeometry()
    const posArray = new Float32Array(particleCount * 3)
    const initialPositions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      const radius = 8.2 + (Math.random() - 0.5) * 0.5 // minor shell variance

      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = radius * Math.sin(phi) * Math.sin(theta)
      const z = radius * Math.cos(phi)

      posArray[i * 3] = x
      posArray[i * 3 + 1] = y
      posArray[i * 3 + 2] = z

      initialPositions[i * 3] = x
      initialPositions[i * 3 + 1] = y
      initialPositions[i * 3 + 2] = z
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3))

    // Canvas texture generator for soft rounded glowing particles
    const createParticleTexture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 16
      canvas.height = 16
      const ctx = canvas.getContext('2d')
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8)
      grad.addColorStop(0, 'rgba(255,255,255,1)')
      grad.addColorStop(0.3, 'rgba(255,255,255,0.7)')
      grad.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 16, 16)
      return new THREE.CanvasTexture(canvas)
    }

    const particleMat = new THREE.PointsMaterial({
      color: 0x00FFFF,
      size: 0.65,
      map: createParticleTexture(),
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particleSystem = new THREE.Points(particleGeo, particleMat)
    cyberAIGroup.add(particleSystem)

    // 3. Concentration Quantum Gyro-Rings
    const rings = []
    const ringCount = 3
    const ringRadii = [11.0, 13.2, 15.4]
    const ringSpeeds = [
      { x: 0.7, y: 0.4, z: 0.1 },
      { x: 0.1, y: 0.8, z: 0.3 },
      { x: 0.4, y: 0.2, z: 0.9 }
    ]

    for (let i = 0; i < ringCount; i++) {
      const torusGeo = new THREE.TorusGeometry(ringRadii[i], 0.05, 8, 64)
      const torusMat = new THREE.MeshBasicMaterial({
        color: 0x00FFFF,
        transparent: true,
        opacity: 0.22 + (i * 0.06),
        wireframe: true,
      })
      const ringMesh = new THREE.Mesh(torusGeo, torusMat)
      
      // Randomize initial tilt angles
      ringMesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      )

      cyberAIGroup.add(ringMesh)
      rings.push({ mesh: ringMesh, speeds: ringSpeeds[i], mat: torusMat })
    }

    // Setup responsive layouts
    const handleLayoutUpdate = (wVal) => {
      const mob = wVal < 768
      const tab = wVal >= 768 && wVal < 1024

      if (mob) {
        cyberAIGroup.position.set(0, -18, -8)
        cyberAIGroup.scale.set(0.65, 0.65, 0.65)
      } else if (tab) {
        cyberAIGroup.position.set(-4, -16, -5)
        cyberAIGroup.scale.set(0.8, 0.8, 0.8)
      } else {
        cyberAIGroup.position.set(-18.5, -14, 0)
        cyberAIGroup.scale.set(1.0, 1.0, 1.0)
      }
    }
    handleLayoutUpdate(w)

    // FPS diagnostics
    let lastFPSUpdate = performance.now()
    let frameCount = 0

    // Color management targets
    const targetColor = new THREE.Color()

    // ─── Render Animation Tick ───
    const clock = new THREE.Clock()
    const animate = () => {
      const delta = clock.getDelta()
      const time = clock.getElapsedTime()

      // ── FPS Metrics ──
      frameCount++
      const now = performance.now()
      if (now >= lastFPSUpdate + 1000) {
        const computedFPS = Math.round((frameCount * 1000) / (now - lastFPSUpdate))
        setDebugInfo(prev => ({
          ...prev,
          fps: computedFPS,
        }))
        frameCount = 0
        lastFPSUpdate = now
      }

      // ── Animate Outer Particles (Breathing/Pulsing Core) ──
      const posAttr = particleGeo.attributes.position
      for (let i = 0; i < particleCount; i++) {
        const wave = Math.sin(time * 2.8 + i * 0.12) * 0.05
        posAttr.setX(i, initialPositions[i * 3] * (1.0 + wave))
        posAttr.setY(i, initialPositions[i * 3 + 1] * (1.0 + wave))
        posAttr.setZ(i, initialPositions[i * 3 + 2] * (1.0 + wave))
      }
      posAttr.needsUpdate = true

      // Core rotation
      particleSystem.rotation.y = time * 0.15
      particleSystem.rotation.x = time * 0.08
      
      innerMesh.rotation.y = -time * 0.18
      innerMesh.rotation.z = time * 0.1

      // Ring containment rotation
      rings.forEach(ring => {
        ring.mesh.rotation.x += ring.speeds.x * delta
        ring.mesh.rotation.y += ring.speeds.y * delta
        ring.mesh.rotation.z += ring.speeds.z * delta
      })

      // ── Core Color Lerp Transition ──
      const sectionEl = document.getElementById(getActiveSection())
      const targetHex = sections.find(s => s.id === (sectionEl?.id || 'hero'))?.color || '#00FFFF'
      targetColor.set(targetHex)

      // Smooth color morphing across all materials
      innerMat.color.lerp(targetColor, 0.04)
      particleMat.color.lerp(targetColor, 0.04)
      rings.forEach(ring => ring.mat.color.lerp(targetColor, 0.04))
      holoLight.color.lerp(targetColor, 0.04)
      keyLight.color.lerp(targetColor, 0.04)

      // ── Cursor tracking (Gyroscopic Tilt) ──
      const mobDevice = window.innerWidth < 768
      if (!mobDevice) {
        const lerpedMouseX = THREE.MathUtils.lerp(lastMouseX.current, mousePos.current.x, 0.08)
        const lerpedMouseY = THREE.MathUtils.lerp(lastMouseY.current, mousePos.current.y, 0.08)
        lastMouseX.current = lerpedMouseX
        lastMouseY.current = lerpedMouseY

        cyberAIGroup.rotation.y = lerpedMouseX * 0.7
        cyberAIGroup.rotation.x = -lerpedMouseY * 0.5
      }

      // ── Glitch Displacement Effects ──
      if (glitchingRef.current) {
        const glitchVal = (Math.random() - 0.5) * 1.5
        cyberAIGroup.position.x += glitchVal
        cyberAIGroup.position.y += glitchVal
        
        // Displace particle vertices wildly
        for (let i = 0; i < particleCount; i++) {
          const explode = 1.0 + (Math.random() - 0.5) * 0.18
          posAttr.setX(i, initialPositions[i * 3] * explode)
          posAttr.setY(i, initialPositions[i * 3 + 1] * explode)
          posAttr.setZ(i, initialPositions[i * 3 + 2] * explode)
        }
        posAttr.needsUpdate = true

        // Scale wireframe core randomly
        const scaleVal = 1.0 + (Math.random() - 0.5) * 0.12
        innerMesh.scale.set(scaleVal, scaleVal, scaleVal)

        setTimeout(() => handleLayoutUpdate(window.innerWidth), 45)
      } else {
        innerMesh.scale.set(1.0, 1.0, 1.0)
      }

      // Project target core coordinates onto 2D canvas overlay
      const projVector = new THREE.Vector3()
      cyberAIGroup.getWorldPosition(projVector)
      projVector.project(camera)
      terminalScreenPos.current = {
        x: (projVector.x * 0.5 + 0.5) * window.innerWidth,
        y: (-(projVector.y * 0.5) + 0.5) * window.innerHeight,
      }

      renderer.render(scene, camera)
      animRef.current = requestAnimationFrame(animate)
    }
    animate()

    // Handle viewport resize hook
    const handleResize = () => {
      if (!containerRef.current) return
      w = containerRef.current.clientWidth
      h = containerRef.current.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      renderer.setPixelRatio(window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio, 2))
      handleLayoutUpdate(w)
    }
    window.addEventListener('resize', handleResize)

    // ─── Disposal Cleanups ───
    return () => {
      window.removeEventListener('resize', handleResize)
      if (animRef.current) cancelAnimationFrame(animRef.current)
      
      renderer.dispose()
      ambientLight.dispose()
      keyLight.dispose()
      holoLight.dispose()

      innerGeo.dispose()
      innerMat.dispose()
      particleGeo.dispose()
      particleMat.dispose()
      
      rings.forEach(ring => {
        ring.mesh.geometry.dispose()
        ring.mesh.material.dispose()
      })

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [setDebugInfo])

  // ─── 2. 2D DATA OVERLAY: CYBER LASERS, EXFILTRATION & MATRIX PARTICLES ───
  useEffect(() => {
    const canvas = canvas2DRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w, h

    const resizeCanvas = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const isMobile = window.innerWidth < 768

    // Falling matrix background drops
    const particleDensity = isMobile ? 12 : 45
    const matrixDrops = Array.from({ length: Math.floor(w / particleDensity) }, (_, i) => ({
      x: i * particleDensity + Math.random() * 10,
      y: Math.random() * h - h,
      speed: (1.5 + Math.random() * 2.0) * (isMobile ? 0.75 : 1.0),
      len: Math.floor(Math.random() * 10 + 5),
      chars: []
    }))

    const activeBeams = new Map()
    let sparks = []
    let frame = 0
    let lastSectionId = null

    const render2D = () => {
      frame++
      ctx.clearRect(0, 0, w, h)

      const startX = terminalScreenPos.current.x
      const startY = terminalScreenPos.current.y

      // Falling green matrix streams
      ctx.font = '8px monospace'
      matrixDrops.forEach((drop) => {
        drop.y += drop.speed
        if (drop.y > h) {
          drop.y = -drop.len * 9
          drop.x = Math.random() * w
        }

        if (frame % 8 === 0 || drop.chars.length === 0) {
          drop.chars = Array.from({ length: drop.len }, () => Math.random() > 0.5 ? '1' : '0')
        }

        for (let j = 0; j < drop.len; j++) {
          const cy = drop.y + j * 9
          if (cy < 0 || cy > h) continue
          const isLead = j === drop.len - 1
          const alpha = (j / drop.len) * 0.15
          ctx.fillStyle = isLead ? '#39FF14' : `rgba(57, 255, 20, ${alpha})`
          ctx.fillText(drop.chars[j], drop.x, cy)
        }
      })

      // Draw exfiltration curves connecting AI Core screen position to DOM elements
      const currentTargets = targetElements.current
      const currentKeys = new Set(currentTargets.map((t) => t.key))

      for (const k of activeBeams.keys()) {
        if (!currentKeys.has(k)) activeBeams.delete(k)
      }

      currentTargets.forEach((target) => {
        const rect = target.el.getBoundingClientRect()
        if (rect.top === 0 && rect.bottom === 0) return

        const targetX = rect.left + rect.width / 2
        const targetY = rect.top + rect.height / 2

        let beam = activeBeams.get(target.key)
        if (!beam) {
          beam = {
            targetEl: target.el,
            type: target.type,
            key: target.key,
            particles: [],
            beamColor: target.type === 'header' ? 'rgba(0, 255, 255, 0.45)' : 'rgba(0, 153, 255, 0.25)',
            lineWidth: target.type === 'header' ? 1.5 : 0.6,
          }
          activeBeams.set(target.key, beam)
        }

        beam.targetX = targetX
        beam.targetY = targetY

        // Spawn exfiltration packet nodes
        const spawnRate = isMobile ? 60 : (target.type === 'header' ? 20 : 50)
        if (frame % spawnRate === 0) {
          beam.particles.push({
            t: 1.0,
            speed: 0.012 + Math.random() * 0.008,
            char: Math.random() > 0.4 ? (Math.random() > 0.5 ? '1' : '0') : (Math.floor(Math.random() * 16)).toString(16).toUpperCase(),
          })
        }
      })

      // Draw active beams and animate particles
      activeBeams.forEach((beam) => {
        const tx = beam.targetX
        const ty = beam.targetY

        const ctrlX = (startX + tx) / 2 + (startY - ty) * 0.15
        const ctrlY = (startY + ty) / 2 - Math.abs(startX - tx) * 0.1

        ctx.strokeStyle = beam.beamColor
        ctx.lineWidth = beam.lineWidth
        ctx.beginPath()
        ctx.moveTo(startX, startY)
        ctx.quadraticCurveTo(ctrlX, ctrlY, tx, ty)
        ctx.stroke()

        // Animate Sparks and Packets
        beam.particles = beam.particles.filter((p) => {
          p.t -= p.speed
          if (p.t <= 0.0) {
            const sparksLimit = isMobile ? 1 : 3
            for (let s = 0; s < sparksLimit; s++) {
              sparks.push({
                x: startX + (Math.random() - 0.5) * 8,
                y: startY + (Math.random() - 0.5) * 8,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                color: '#00FFFF',
                alpha: 1.0,
                decay: 0.035,
              })
            }
            return false
          }

          const mt = 1 - p.t
          const px = mt * mt * startX + 2 * mt * p.t * ctrlX + p.t * p.t * tx
          const py = mt * mt * startY + 2 * mt * p.t * ctrlY + p.t * p.t * ty

          ctx.fillStyle = beam.type === 'header' ? '#00FFFF' : '#0099FF'
          ctx.font = 'bold 9px monospace'
          ctx.fillText(p.char, px, py)

          if (Math.abs(p.t - 0.98) < 0.01) {
            if (beam.type === 'header' && lastSectionId !== activeSection) {
              lastSectionId = activeSection
              window.dispatchEvent(new CustomEvent('hack-section-header', { detail: { sectionId: activeSection } }))
            }

            const hitSparks = isMobile ? 2 : 5
            for (let s = 0; s < hitSparks; s++) {
              sparks.push({
                x: tx,
                y: ty,
                vx: (Math.random() - 0.5) * 3,
                vy: (Math.random() - 0.5) * 3,
                color: '#39FF14',
                alpha: 1.0,
                decay: 0.03,
              })
            }
          }
          return true
        })
      })

      // Render sparks
      sparks = sparks.filter((s) => {
        s.x += s.vx
        s.y += s.vy
        s.alpha -= s.decay
        if (s.alpha <= 0) return false

        ctx.fillStyle = s.color
        ctx.globalAlpha = s.alpha
        ctx.beginPath()
        ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1.0
        return true
      })

      animRef.current = requestAnimationFrame(render2D)
    }
    render2D()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [activeSection])

  const activeColor = sections.find(s => s.id === activeSection)?.color || '#00FFFF'

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
      {/* 3D Container */}
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full transition-opacity duration-500"
        style={{
          opacity: window.innerWidth < 768 ? 0.30 : (window.innerWidth < 1024 ? 0.45 : 0.65)
        }}
      />

      {/* 2D Canvas */}
      <canvas ref={canvas2DRef} className="absolute inset-0 w-full h-full block" />

      {/* Scanning laser sweep line */}
      <div className="absolute inset-0 overflow-hidden z-2">
        <motion.div
          className="absolute left-0 right-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, transparent, ${activeColor}99, transparent)`,
            boxShadow: `0 0 12px ${activeColor}`,
          }}
          animate={{ top: ['-2px', '100%'] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'linear', repeatDelay: 1.5 }}
        />
      </div>
    </div>
  )
}

// ─── Main Controller ───────────────────────────────────────────────────────
export default function CyberAI() {
  const [activeSec, setActiveSec] = useState('hero')
  const [glitching, setGlitching] = useState(false)
  const glitchTimer = useRef(null)

  // Floating Cyber Debug Panel states
  const [debugInfo, setDebugInfo] = useState({
    fps: 60,
  })
  const [showDebug, setShowDebug] = useState(false)

  const updateSection = useCallback(() => {
    const secId = getActiveSection()
    setActiveSec((prev) => {
      if (secId !== prev) {
        setGlitching(true)
        clearTimeout(glitchTimer.current)
        glitchTimer.current = setTimeout(() => setGlitching(false), 240)
      }
      return secId
    })
  }, [])

  useEffect(() => {
    updateSection()
    window.addEventListener('scroll', updateSection, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateSection)
      clearTimeout(glitchTimer.current)
    }
  }, [updateSection])

  // Random ambient glitch loops
  useEffect(() => {
    const loop = () => {
      const wait = 6000 + Math.random() * 5000
      glitchTimer.current = setTimeout(() => {
        setGlitching(true)
        setTimeout(() => {
          setGlitching(false)
          loop()
        }, 200)
      }, wait)
    }
    loop()
    return () => clearTimeout(glitchTimer.current)
  }, [])

  return (
    <>
      <CyberspaceCanvas
        activeSection={activeSec}
        glitching={glitching}
        setDebugInfo={setDebugInfo}
      />

      {/* Cyber AI Core Debug Panel Overlay */}
      {SHOW_DEBUG_PANEL && (
        <div className="fixed bottom-6 left-6 z-50 font-mono pointer-events-auto select-none">
          <button
            onClick={() => setShowDebug(!showDebug)}
            className="px-3 py-1.5 rounded-lg bg-dark-bg/80 border border-primary/30 hover:border-primary text-[10px] text-primary-light font-bold uppercase tracking-wider cursor-pointer shadow-[0_0_15px_rgba(0,255,255,0.1)] transition-all duration-200"
          >
            {showDebug ? '[-] HIDE_DEBUGS' : '[+] SHOW_DEBUGS'}
          </button>

          {showDebug && (
            <motion.div
              className="mt-2.5 p-4 rounded-xl bg-black/90 border border-dark-border cyber-panel w-64 text-[10px] space-y-2 text-text-secondary shadow-[0_0_25px_rgba(0,0,0,0.5)]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex justify-between border-b border-dark-border/60 pb-1.5 font-bold text-primary">
                <span>CYBER_AI_DIAGNOSTICS</span>
                <span className="animate-pulse">●</span>
              </div>
              <div className="flex justify-between">
                <span>ACTIVE_SECTION:</span>
                <span className="text-text-primary uppercase font-bold">{activeSec}</span>
              </div>
              <div className="flex justify-between">
                <span>AI_CORE_STATE:</span>
                <span className={glitching ? 'text-warning font-bold animate-pulse' : 'text-accent uppercase font-bold'}>
                  {glitching ? 'PROCESSING_DATAFEED' : 'STEADY_ANALYSIS'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>PARTICLE_COUNT:</span>
                <span className="text-text-primary font-bold">380 NODES</span>
              </div>
              <div className="flex justify-between">
                <span>GYRO_ORBITAL_RINGS:</span>
                <span className="text-accent font-bold">3 LAYER ACTIVE</span>
              </div>
              <div className="flex justify-between">
                <span>SYSTEM_LATENCY:</span>
                <span className={debugInfo.fps >= 55 ? 'text-accent font-bold' : 'text-warning font-bold'}>
                  {debugInfo.fps} FPS
                </span>
              </div>
              <div className="flex justify-between">
                <span>MOBILE_MODE:</span>
                <span className="text-text-primary font-bold">
                  {window.innerWidth < 768 ? 'ENABLED' : 'DISABLED'}
                </span>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </>
  )
}
