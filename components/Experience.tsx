'use client'
import { useEffect, useRef, useState } from 'react'

const EXPERIENCE = [
  {
    company: 'Community Dreams Foundation',
    role: 'Software Developer',
    period: 'Aug 2025 — May 2026',
    location: 'United States',
    type: 'Part-Time',
    color: '#00e5a0',
    bullets: [
      'Architected full-stack microservices for donor and volunteer management platforms using React, Spring Boot, Supabase, and AWS.',
      'Engineered Apache Kafka event-driven pipelines for donation processing and async communication across distributed services.',
      'Reduced database query latency by <span class="metric">20%</span> through Supabase/PostgreSQL integration, indexing strategies, and Redis caching on high-traffic endpoints.',
      'Built GitHub Actions CI/CD pipelines with Docker containerization, cutting deployment cycles by <span class="metric">30%</span>.',
      'Implemented AWS CloudWatch + Grafana observability stack for real-time incident detection and SLA compliance.',
    ],
    stack: ['Spring Boot', 'React', 'Kafka', 'AWS SNS/SQS', 'Supabase', 'Docker', 'GitHub Actions', 'CloudWatch'],
  },
  {
    company: 'Fidus IT Services',
    role: 'Associate Software Engineer',
    period: 'Jan 2022 — Apr 2024',
    location: 'Hyderabad, India',
    type: 'Full-Time',
    color: '#0090ff',
    bullets: [
      'Developed high-throughput backend microservices in Java and Spring Boot handling <span class="metric">100K+</span> daily API requests with sub-100ms response time.',
      'Designed Kafka-based messaging pipelines across <span class="metric">8+ microservices</span>, improving throughput, resiliency, and horizontal scalability.',
      'Hardened REST APIs with OAuth2, TLS, and RBAC authentication models supporting enterprise-grade security requirements.',
      'Improved database performance by <span class="metric">30–35%</span> through PostgreSQL query tuning, strategic indexing, and Redis caching layer design.',
      'Contributed to Kubernetes CI/CD automation with GitHub Actions and Helm charts, reducing MTTR by <span class="metric">25%</span>.',
      'Mentored junior engineers on scalable backend patterns; conducted production root cause analysis and code reviews.',
    ],
    stack: ['Java', 'Spring Boot', '.NET Core', 'Kafka', 'PostgreSQL', 'Redis', 'Kubernetes', 'Helm', 'OAuth2'],
  },
  {
    company: 'CodeChef, Anurag Chapter',
    role: 'Software Developer',
    period: 'Mar 2020 — Mar 2022',
    location: 'India',
    type: 'Part-Time',
    color: '#7c3aed',
    bullets: [
      'Built backend automation platforms and full-stack apps in Java, Python/Flask, and JavaScript for managing <span class="metric">300+</span> competition participants.',
      'Designed JWT-authenticated REST APIs and real-time participant tracking with optimized database integrations.',
      'Reduced regression defects by <span class="metric">30%</span> by implementing automated test coverage with JUnit, PyTest, and NUnit frameworks.',
      'Containerized services with Docker and established CI/CD pipelines, cutting environment setup time by <span class="metric">40%</span>.',
      'Mentored <span class="metric">20+</span> junior developers in backend optimization, secure coding practices, and debugging methodologies.',
    ],
    stack: ['Java', 'Python', 'Flask', 'PostgreSQL', 'MongoDB', 'Docker', 'JWT', 'JUnit', 'PyTest'],
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const exp = EXPERIENCE[activeIdx]

  return (
    <section id="experience" ref={sectionRef} className="py-32 relative">
      {/* Background accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--border-accent)] to-transparent"></div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="section-label mb-4 reveal">Experience</div>
        <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--text-primary)] mb-16 reveal">
          Where I've shipped<br /><em className="text-[var(--accent-primary)]">production systems.</em>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Tab list */}
          <div className="flex flex-col gap-2 reveal">
            {EXPERIENCE.map((e, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                className={`text-left px-4 py-4 border-l-2 transition-all duration-300 rounded-r-sm ${
                  activeIdx === i
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-muted)]'
                    : 'border-transparent hover:border-[var(--border-accent)] hover:bg-[var(--bg-card)]'
                }`}
              >
                <div className={`font-mono text-xs tracking-widest uppercase mb-1 transition-colors ${
                  activeIdx === i ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
                }`}>{e.period.split('—')[0].trim()}</div>
                <div className={`font-body text-sm font-medium transition-colors ${
                  activeIdx === i ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                }`}>{e.company}</div>
                <div className="font-body text-xs text-[var(--text-muted)] mt-0.5">{e.role}</div>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="md:col-span-2 reveal">
            <div className="glow-border border border-[var(--border)] bg-[var(--bg-card)] p-8 rounded-sm h-full">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6 pb-6 border-b border-[var(--border)]">
                <div>
                  <h3 className="font-display text-2xl font-light text-[var(--text-primary)] mb-1">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm" style={{ color: exp.color }}>{exp.company}</span>
                    <span className="text-[var(--text-muted)]">·</span>
                    <span className="text-xs text-[var(--text-muted)]">{exp.location}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="font-mono text-xs text-[var(--text-muted)] tracking-widest">{exp.period}</span>
                  <span className="tag" style={{ color: exp.color, borderColor: `${exp.color}30`, background: `${exp.color}0f` }}>{exp.type}</span>
                </div>
              </div>

              {/* Bullets */}
              <ul className="space-y-3 mb-6">
                {exp.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: exp.color }}></span>
                    <span dangerouslySetInnerHTML={{ __html: b }} />
                  </li>
                ))}
              </ul>

              {/* Stack */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
                {exp.stack.map(t => (
                  <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-sm bg-[rgba(255,255,255,0.03)] border border-[var(--border)] text-[var(--text-muted)]">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
