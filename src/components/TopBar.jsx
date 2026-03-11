import { Link } from 'react-router-dom'
import { CHAPTERS } from '../chapters/index.js'

export default function TopBar({ activeSlug, onMenuClick }) {
  const activeIdx = CHAPTERS.findIndex(c => c.slug === activeSlug)
  const ch = CHAPTERS[activeIdx] || CHAPTERS[0]

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2.5 border-b border-white/10 bg-white/5 px-4 backdrop-blur-2xl shadow-header shadow-dim">
      <button
        onClick={onMenuClick}
        className="shrink-0 rounded-md border border-white/10 bg-white/[0.06] px-[9px] py-[5px] text-[13px] leading-none text-muted transition-colors hover:text-text"
        title="Toggle sidebar"
      >☰</button>

      <div className="flex min-w-0 flex-1 items-center gap-[5px] overflow-hidden font-mono text-xs">
        <Link to="/" className="shrink-0 text-muted transition-colors hover:text-text">ws-guide</Link>
        <span className="shrink-0 text-white/20">/</span>
        <span className="truncate font-semibold" style={{ color: ch.color }}>
          ch{String(activeIdx + 1).padStart(2, '0')}-{ch.slug}
        </span>
      </div>

      <div className="hidden shrink-0 items-center gap-1 sm:flex">
        {CHAPTERS.map((c, i) => (
          <Link key={c.slug} to={`/learn/${c.slug}`} title={c.title}>
            <div
              className="h-[5px] rounded-full transition-all duration-200"
              style={{
                width: i === activeIdx ? 16 : 5,
                background: i === activeIdx ? ch.color : i < activeIdx ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.10)',
              }}
            />
          </Link>
        ))}
      </div>

      <div className="shrink-0 whitespace-nowrap rounded-md border border-white/10 bg-white/[0.06] px-[9px] py-[3px] font-mono text-[11px] text-muted backdrop-blur-xl">
        {activeIdx + 1}/{CHAPTERS.length}
      </div>
    </header>
  )
}