'use client'
import { useEffect, useRef } from 'react'

const PROJECTS = [
  {
    number: '01',
    title: 'Intelligent Notification & Reminder System',
    tagline: 'High-throughput event-driven messaging at production scale',
    description:
      'A microservices-based notification platform delivering scheduled, recurring, and event-driven reminders across distributed services. Designed for reliability-first operation with graceful degradation under load.',
    highlights: [
      { metric: '40%', label: 'delivery performance boost via Redis batching' },
      { metric: 'sub-100ms', label: 'end-to-end notification latency' },
      { metric: 'auto-scaled', label: 'on AWS EKS with Kafka consumer groups' },
    ],
    architecture: ['Kafka topic partitioning for parallel consumer processing', 'Redis pipeline batching to reduce broker round-trips', 'JWT-secured REST APIs documented via OpenAPI/Swagger', 'AWS EKS deployment with autoscaling and readiness probes'],
    stack: ['Spring Boot', 'Apache Kafka', 'Redis', 'PostgreSQL', 'Docker', 'AWS EKS', 'OpenAPI', 'JWT'],
    featured: true,
    color: '#00e5a0',
  },
  {
    number: '02',
    title: 'Expense & Inventory Management Platform',
    tagline: 'Full-stack RBAC platform with streamlined CI/CD',
    description:
      'A role-based access control platform for expense tracking and inventory operations. Built with a clean separation between frontend and backend services, containerized for consistent multi-environment deployment.',
    highlights: [
      { metric: '40%', label: 'reduction in manual tracking effort' },
      { metric: '<30 min', label: 'CI/CD cycle time from hours' },
      { metric: '3-role', label: 'RBAC system with JWT auth' },
    ],
    architecture: ['Django REST Framework with JWT authentication', 'CircleCI parallel test execution pipeline', 'Docker Hub versioned image registry', 'SQLite3 with ORM-level query optimization'],
    stack: ['React.js', 'Django REST', 'SQLite3', 'Docker', 'JWT', 'CircleCI'],
    featured: true,
    color: '#0090ff',
  },
  {
    number: '03',
    title: 'Enterprise Async Transaction Backend',
    tagline: 'Kafka-driven microservices for high-volume enterprise data',
    description:
      'Scalable enterprise backend services processing high-volume transactions asynchronously. Built at Fidus IT to support critical business workflows with fault tolerance and horizontal scalability.',
    highlights: [
      { metric: '100K+', label: 'daily API requests handled' },
      { metric: '8+', label: 'microservices connected via Kafka' },
      { metric: '25%', label: 'MTTR reduction via Kubernetes automation' },
    ],
    architecture: ['Event-driven pub/sub with Kafka topic isolation', 'OAuth2 + TLS + RBAC security stack', 'PostgreSQL read replicas with query tuning', 'Helm chart-managed Kubernetes deployments'],
    stack: ['Java', 'Spring Boot', '.NET Core', 'Kafka', 'OAuth2', 'Kubernetes', 'Helm', 'PostgreSQL'],
    featured: false,
    color: '#7c3aed',
  },
]

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-label mb-4 reveal">Projects</div>
        <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--text-primary)] mb-4 reveal">
          Systems built to<br /><em className="text-[var(--accent-primary)]">survive production.</em>
        </h2>
        <p className="text-[var(--text-secondary)] mb-16 max-w-xl reveal">
          Each project represents a real architectural challenge — not a tutorial project.
        </p>

        <div className="space-y-8">
          {PROJECTS.map((project, i) => (
            <article
              key={i}
              className={`reveal card-hover glow-border border rounded-sm bg-[var(--bg-card)] overflow-hidden ${
                project.featured ? 'border-[var(--border-accent)]' : 'border-[var(--border)]'
              }`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {project.featured && (
                <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}></div>
              )}

              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-mono text-xs" style={{ color: project.color }}>/{project.number}</span>
                      {project.featured && <span className="tag">Featured</span>}
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-light text-[var(--text-primary)] mb-2 leading-tight">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-[var(--text-muted)] tracking-wide mb-4">{project.tagline}</p>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-3">
                      {project.highlights.map((h, j) => (
                        <div key={j} className="p-3 rounded-sm bg-[rgba(255,255,255,0.02)] border border-[var(--border)]">
                          <div className="font-mono text-base font-semibold mb-0.5" style={{ color: project.color }}>{h.metric}</div>
                          <div className="text-xs text-[var(--text-muted)] leading-tight">{h.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: architecture + stack */}
                  <div className="flex flex-col justify-between">
                    {/* Architecture decisions */}
                    <div className="mb-6">
                      <div className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">Architecture</div>
                      <ul className="space-y-2">
                        {project.architecture.map((a, j) => (
                          <li key={j} className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                            <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: project.color }}></span>
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Stack */}
                    <div>
                      <div className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">Stack</div>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map(t => (
                          <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-sm border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-accent)] transition-colors cursor-default">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
