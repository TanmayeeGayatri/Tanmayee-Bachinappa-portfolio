'use client'
import { useEffect, useRef } from 'react'

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.15 }
    )
    const reveals = sectionRef.current?.querySelectorAll('.reveal')
    reveals?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const highlights = [
    { icon: '⬡', label: 'Distributed Systems', desc: 'Designed microservices handling millions of async transactions daily' },
    { icon: '⬡', label: 'Event-Driven Design', desc: 'Kafka pipelines across 8+ services for sub-100ms message delivery' },
    { icon: '⬡', label: 'Cloud Infrastructure', desc: 'AWS-native deployments with full observability on EKS + CloudWatch' },
    { icon: '⬡', label: 'Performance Engineering', desc: '30–40% latency reductions through Redis caching and query tuning' },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: text */}
          <div>
            <div className="section-label mb-6 reveal">About</div>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--text-primary)] leading-tight mb-8 reveal">
              Building systems<br />
              <em className="text-[var(--accent-primary)]">that don't break</em><br />
              at scale.
            </h2>
            <div className="space-y-4 text-[var(--text-secondary)] font-body text-base leading-relaxed reveal">
              <p>
                I'm a backend engineer with <span className="text-[var(--text-primary)]">4+ years</span> focused on the hard problems: 
                systems that stay fast under load, pipelines that recover gracefully from failure, 
                and services that scale without re-architecture.
              </p>
              <p>
                My core stack is <span className="text-[var(--text-primary)]">Java, Spring Boot, and Apache Kafka</span> — 
                I've shipped event-driven systems handling millions of daily transactions, 
                optimized PostgreSQL workloads down to the index, and built CI/CD pipelines 
                that cut deploy times by 40%.
              </p>
              <p>
                Currently finishing my <span className="text-[var(--text-primary)]">M.S. in Computer Science</span> at Saint Louis University. 
                I'm actively looking for backend, distributed systems, or cloud engineering roles 
                where I can work on infrastructure that matters.
              </p>
            </div>

            {/* Contact quick info */}
            <div className="mt-8 pt-8 border-t border-[var(--border)] grid grid-cols-2 gap-4 reveal">
              {[
                { label: 'Location', value: 'St. Louis, MO' },
                { label: 'Email', value: 'tanmayeeg3@gmail.com' },
                { label: 'Phone', value: '+1 (314) 448-9022' },
                { label: 'Languages', value: 'English · Hindi · Telugu' },
              ].map(item => (
                <div key={item.label}>
                  <div className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-1">{item.label}</div>
                  <div className="text-sm text-[var(--text-primary)]">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: highlights */}
          <div className="grid grid-cols-1 gap-4">
            {highlights.map((h, i) => (
              <div
                key={h.label}
                className="glow-border card-hover p-6 rounded-sm border border-[var(--border)] bg-[var(--bg-card)] reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <span className="text-[var(--accent-primary)] text-xl mt-0.5">{h.icon}</span>
                  <div>
                    <div className="font-mono text-sm text-[var(--text-primary)] mb-1 tracking-wide">{h.label}</div>
                    <div className="text-sm text-[var(--text-secondary)] leading-relaxed">{h.desc}</div>
                  </div>
                </div>
              </div>
            ))}

            {/* Education card */}
            <div className="glow-border card-hover p-6 rounded-sm border border-[var(--border)] bg-[var(--bg-card)] reveal">
              <div className="flex items-start gap-4">
                <span className="text-[var(--accent-primary)] text-xl mt-0.5">◈</span>
                <div className="flex-1">
                  <div className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-2">Education</div>
                  <div className="font-body text-sm text-[var(--text-primary)] font-medium">M.S. Computer Science</div>
                  <div className="text-sm text-[var(--text-secondary)] mt-0.5">Saint Louis University</div>
                  <div className="font-mono text-xs text-[var(--accent-primary)] mt-2">May 2025</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
