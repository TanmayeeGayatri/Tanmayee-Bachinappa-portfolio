'use client'
import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.15 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText('tanmayeeg3@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const LINKS = [
    {
      label: 'Email',
      value: 'tanmayeeg3@gmail.com',
      href: 'mailto:tanmayeeg3@gmail.com',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/tbachinappa17',
      href: 'https://linkedin.com/in/tbachinappa17',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: 'Phone',
      value: '+1 (314) 448-9022',
      href: 'tel:+13144489022',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,229,160,0.03)] to-transparent pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="section-label mb-4 reveal">Contact</div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--text-primary)] mb-6 reveal leading-tight">
              Let's build<br /><em className="text-[var(--accent-primary)]">something serious.</em>
            </h2>
            <p className="text-[var(--text-secondary)] mb-10 leading-relaxed reveal">
              I'm actively seeking backend, distributed systems, and cloud engineering roles.
              If you're working on infrastructure that needs to scale — or a team that values
              engineering quality — I'd like to talk.
            </p>

            {/* Contact cards */}
            <div className="space-y-3 reveal">
              {LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--border-accent)] hover:bg-[var(--accent-muted)] transition-all duration-300 rounded-sm card-hover"
                >
                  <span className="text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors">{link.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-0.5">{link.label}</div>
                    <div className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors truncate">{link.value}</div>
                  </div>
                  <svg className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right: quick copy + availability */}
          <div className="reveal">
            {/* Availability */}
            <div className="glow-border border border-[var(--border-accent)] bg-[var(--bg-card)] p-8 rounded-sm mb-6">
              <div className="flex items-center gap-2 mb-6">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--accent-primary)]"></span>
                </span>
                <span className="font-mono text-xs text-[var(--accent-primary)] tracking-widest uppercase">Available for opportunities</span>
              </div>

              <div className="space-y-4 text-sm text-[var(--text-secondary)]">
                <div className="flex justify-between items-center pb-3 border-b border-[var(--border)]">
                  <span>Role type</span>
                  <span className="text-[var(--text-primary)] font-mono text-xs">Full-time / Contract</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[var(--border)]">
                  <span>Focus area</span>
                  <span className="text-[var(--text-primary)] font-mono text-xs">Backend / Cloud</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[var(--border)]">
                  <span>Work mode</span>
                  <span className="text-[var(--text-primary)] font-mono text-xs">Remote / Hybrid</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Location</span>
                  <span className="text-[var(--text-primary)] font-mono text-xs">St. Louis, MO / Open</span>
                </div>
              </div>

              <button
                onClick={copyEmail}
                className="mt-8 w-full py-3 border border-[var(--border-accent)] text-[var(--accent-primary)] font-mono text-sm tracking-wider hover:bg-[var(--accent-muted)] transition-all duration-300 rounded-sm flex items-center justify-center gap-2"
              >
                {copied ? (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy Email Address
                  </>
                )}
              </button>
            </div>

            {/* Languages */}
            <div className="border border-[var(--border)] bg-[var(--bg-card)] p-6 rounded-sm">
              <div className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-4">Languages</div>
              <div className="space-y-2">
                {[
                  { lang: 'English', level: 'Full Professional', pct: 95 },
                  { lang: 'Hindi', level: 'Native', pct: 100 },
                  { lang: 'Telugu', level: 'Native', pct: 100 },
                  { lang: 'German', level: 'Elementary', pct: 20 },
                ].map(l => (
                  <div key={l.lang} className="flex items-center gap-3">
                    <span className="text-xs text-[var(--text-secondary)] w-16 flex-shrink-0">{l.lang}</span>
                    <div className="flex-1 skill-bar">
                      <div className="skill-bar-fill animated" style={{ width: `${l.pct}%`, transform: 'none' }}></div>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)] w-28 text-right flex-shrink-0">{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
