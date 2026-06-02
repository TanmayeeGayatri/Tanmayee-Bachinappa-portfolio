export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[var(--text-muted)] tracking-widest">TB</span>
          <span className="w-1 h-1 rounded-full bg-[var(--border-accent)]"></span>
          <span className="font-mono text-xs text-[var(--text-muted)]">Backend Systems Engineer</span>
        </div>
        <div className="font-mono text-xs text-[var(--text-muted)] tracking-wide">
          tanmayeeg3@gmail.com · St. Louis, MO
        </div>
        <div className="font-mono text-xs text-[var(--text-muted)]">
          Built with Next.js · Tailwind
        </div>
      </div>
    </footer>
  )
}
