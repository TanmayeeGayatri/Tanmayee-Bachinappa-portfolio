'use client'
import { useEffect, useRef } from 'react'

const SKILL_GROUPS = [
  {
    category: 'Core Languages',
    icon: '{}',
    skills: [
      { name: 'Java', level: 95 },
      { name: 'Python', level: 85 },
      { name: 'C++ / C#', level: 70 },
      { name: 'SQL / Bash', level: 80 },
    ],
  },
  {
    category: 'Backend & Frameworks',
    icon: '⚙',
    skills: [
      { name: 'Spring Boot', level: 95 },
      { name: 'Django REST / FastAPI', level: 82 },
      { name: 'Microservices Architecture', level: 90 },
      { name: 'REST APIs / OpenAPI', level: 92 },
    ],
  },
  {
    category: 'Messaging & Distributed',
    icon: '⇄',
    skills: [
      { name: 'Apache Kafka', level: 92 },
      { name: 'Event-Driven Architecture', level: 90 },
      { name: 'Redis / Caching', level: 85 },
      { name: 'AWS SNS / SQS', level: 78 },
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: '◈',
    skills: [
      { name: 'AWS (EC2, S3, RDS, EKS)', level: 88 },
      { name: 'Docker / Kubernetes', level: 87 },
      { name: 'CI/CD (GitHub Actions, Jenkins)', level: 85 },
      { name: 'Terraform / Helm', level: 72 },
    ],
  },
  {
    category: 'Databases',
    icon: '⊞',
    skills: [
      { name: 'PostgreSQL / MySQL', level: 90 },
      { name: 'MongoDB', level: 78 },
      { name: 'DynamoDB / Aurora', level: 75 },
      { name: 'Supabase', level: 80 },
    ],
  },
]

const CERTIFICATIONS = [
  { title: 'JPMorgan Chase Software Engineering', issuer: 'JPMorgan Chase' },
  { title: 'Walmart Global Tech Advanced Software Engineering', issuer: 'Walmart' },
  { title: 'Adobe UX Foundation Learning Journey', issuer: 'Adobe' },
  { title: 'Introduction to Packet Tracer', issuer: 'Cisco' },
  { title: 'Programming Essentials in Python', issuer: 'Cisco / DeepLearning.ai' },
]

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          // Animate skill bars
          e.target.querySelectorAll('.skill-bar-fill').forEach((bar) => {
            bar.classList.add('animated')
          })
        }
      }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-32 relative">
      <div className="absolute right-0 top-1/4 w-80 h-80 rounded-full bg-[var(--accent-secondary)] opacity-5 blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="section-label mb-4 reveal">Skills</div>
        <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--text-primary)] mb-16 reveal">
          Technology I've<br /><em className="text-[var(--accent-primary)]">shipped with.</em>
        </h2>

        {/* Skill groups */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SKILL_GROUPS.map((group, gi) => (
            <div
              key={gi}
              className="reveal glow-border card-hover border border-[var(--border)] bg-[var(--bg-card)] p-6 rounded-sm"
              style={{ transitionDelay: `${gi * 0.08}s` }}
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="font-mono text-[var(--accent-primary)] text-sm">{group.icon}</span>
                <span className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase">{group.category}</span>
              </div>
              <div className="space-y-4">
                {group.skills.map((skill, si) => (
                  <div key={si}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs text-[var(--text-secondary)]">{skill.name}</span>
                      <span className="font-mono text-xs text-[var(--accent-primary)] opacity-60">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ '--skill-level': `${skill.level / 100}` } as React.CSSProperties & { '--skill-level': string }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Certifications card */}
          <div className="reveal glow-border card-hover border border-[var(--border)] bg-[var(--bg-card)] p-6 rounded-sm">
            <div className="flex items-center gap-2 mb-5">
              <span className="font-mono text-[var(--accent-primary)] text-sm">✦</span>
              <span className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase">Certifications</span>
            </div>
            <div className="space-y-3">
              {CERTIFICATIONS.map((cert, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--accent-primary)] flex-shrink-0"></span>
                  <div>
                    <div className="text-xs text-[var(--text-secondary)] leading-relaxed">{cert.title}</div>
                    <div className="font-mono text-xs text-[var(--text-muted)]">{cert.issuer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key competencies as a flat list */}
        <div className="reveal border-t border-[var(--border)] pt-12">
          <div className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-6">Systems Competencies</div>
          <div className="flex flex-wrap gap-3">
            {[
              'Distributed Systems Design',
              'Event-Driven Architecture',
              'High-Performance API Design',
              'Database Optimization',
              'Horizontal Scalability',
              'Fault Tolerance Patterns',
              'CI/CD Automation',
              'Observability & Monitoring',
              'Asynchronous Processing',
              'Container Orchestration',
              'Cloud-Native Architecture',
              'System Reliability Engineering',
              'OAuth2 / Security',
              'Agile / Scrum',
              'Code Review & Mentorship',
            ].map(c => (
              <span key={c} className="font-body text-sm px-3 py-1.5 border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-muted)] transition-all duration-200 cursor-default rounded-sm">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
