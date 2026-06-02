'use client'
import { useEffect, useRef, useState } from 'react'

const TYPED_STRINGS = [
  'distributed systems',
  'event-driven architecture',
  'high-throughput APIs',
  'cloud-native backends',
]

export default function Hero() {
  const [typedText, setTypedText] = useState('')
  const [stringIdx, setStringIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [mounted, setMounted] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Typewriter effect
  useEffect(() => {
    const current = TYPED_STRINGS[stringIdx]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTypedText(current.slice(0, charIdx + 1))
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 2000)
        } else {
          setCharIdx(c => c + 1)
        }
      } else {
        setTypedText(current.slice(0, charIdx - 1))
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setStringIdx(s => (s + 1) % TYPED_STRINGS.length)
          setCharIdx(0)
        } else {
          setCharIdx(c => c - 1)
        }
      }
    }, deleting ? 40 : 80)
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, stringIdx])

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = []
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.3 + 0.05,
      })
    }

    let animId: number
    function draw() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 229, 160, ${p.opacity})`
        ctx.fill()
      })
      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(q => {
          const d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < 100) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(0, 229, 160, ${0.06 * (1 - d / 100)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(animId)
  }, [])

  const STATS = [
    { value: '4+', label: 'Years Building' },
    { value: '100K+', label: 'Daily API Reqs' },
    { value: '40%', label: 'Avg Perf Gains' },
    { value: 'sub-100ms', label: 'Latency Target' },
  ]

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg">
      {/* Background orbs */}
      <div className="orb w-96 h-96 bg-[var(--accent-primary)] top-20 right-1/4"></div>
      <div className="orb w-80 h-80 bg-[var(--accent-secondary)] bottom-40 left-1/4"></div>

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.6 }}
      />

      {/* Top scan line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-30"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-16">
        {/* Status indicator */}
        <div className={`inline-flex items-center gap-2 mb-10 transition-all duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-primary)]"></span>
          </span>
          <span className="font-mono text-xs text-[var(--accent-primary)] tracking-widest uppercase">Open to opportunities</span>
        </div>

        {/* Name */}
        <div className={`transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="font-mono text-sm text-[var(--text-muted)] tracking-widest mb-3">// engineer</p>
          <h1 className="font-display text-6xl md:text-8xl font-light text-[var(--text-primary)] leading-none tracking-tight mb-2">
            Tanmayee
          </h1>
          <h1 className="font-display text-6xl md:text-8xl font-light leading-none tracking-tight mb-8"
            style={{ color: 'transparent', WebkitTextStroke: '1px rgba(0,229,160,0.6)' }}>
            Bachinappa
          </h1>
        </div>

        {/* Tagline with typewriter */}
        <div className={`mb-10 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] font-light max-w-2xl leading-relaxed">
            Backend engineer architecting{' '}
            <span className="text-[var(--accent-primary)] font-mono">{typedText}</span>
            <span className="animate-blink font-mono text-[var(--accent-primary)]">|</span>
            <br />
            <span className="text-[var(--text-muted)]">that scale reliably under production load.</span>
          </p>
        </div>

        {/* Stack pills */}
        <div className={`flex flex-wrap gap-2 mb-12 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {['Java', 'Spring Boot', 'Apache Kafka', 'AWS', 'PostgreSQL', 'Docker', 'Redis', 'Kubernetes'].map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        {/* CTAs */}
        <div className={`flex flex-wrap gap-4 mb-20 transition-all duration-700 delay-400 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent-primary)] text-[#080b0f] font-mono text-sm font-semibold tracking-wider hover:bg-[#00ffb3] transition-all duration-300 rounded-sm"
          >
            View Work
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="mailto:tanmayeeg3@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border-accent)] text-[var(--text-primary)] font-mono text-sm tracking-wider hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-all duration-300 rounded-sm"
          >
            Get in Touch
          </a>
          <a
            href="https://linkedin.com/in/tbachinappa17"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border)] text-[var(--text-secondary)] font-mono text-sm tracking-wider hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] transition-all duration-300 rounded-sm"
          >
            LinkedIn
          </a>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-px border border-[var(--border)] transition-all duration-700 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {STATS.map((s, i) => (
            <div key={i} className="px-6 py-5 bg-[var(--bg-card)] hover:bg-[rgba(0,229,160,0.03)] transition-colors">
              <div className="font-mono text-2xl font-semibold text-[var(--accent-primary)] mb-1">{s.value}</div>
              <div className="font-body text-xs text-[var(--text-muted)] tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-mono text-xs text-[var(--text-muted)] tracking-widest">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-[var(--accent-primary)] to-transparent"></div>
      </div>
    </section>
  )
}
