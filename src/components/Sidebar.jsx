import { useParams, useNavigate } from 'react-router-dom'
import { CHAPTERS } from '../chapters/index.js'

export default function Sidebar({ isOpen, onClose }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const activeSlug = slug || CHAPTERS[0].slug

  const handleNav = (chSlug) => {
    navigate(`/learn/${chSlug}`)
    if (window.innerWidth <= 768) onClose()
  }

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-[49] bg-transparent md:hidden" onClick={onClose} />

      <aside className="fixed inset-y-0 left-0 z-50 flex h-full w-[260px] shrink-0 flex-col overflow-y-auto border-r border-white/10 bg-white/5 shadow-drawer backdrop-blur-2xl md:static md:z-auto md:shadow-none">
        <div className="flex items-center gap-2.5 h-16 border-b border-white/10 shrink-0 px-[14px]">
          <div className="flex w-[30px] h-8 shrink-0 items-center justify-center rounded-[7px] bg-gradient-to-br from-cyan to-violet text-sm">⚡</div>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-extrabold">WS Guide</div>
            <div className="font-mono text-[9.5px] text-muted">websocket • from scratch</div>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 rounded-md border border-white/10 bg-white/5 px-[7px] py-[3px] text-xs text-muted transition-colors hover:text-text"
          >✕</button>
        </div>

        <div className="px-4 pb-[5px] pt-3 font-mono text-[9.5px] font-bold uppercase tracking-[1.2px] text-muted">
          Chapters
        </div>

        <nav className="flex-1 px-2 pb-4">
          {CHAPTERS.map((ch) => {
            const active = ch.slug === activeSlug
            return (
              <button
                key={ch.slug}
                onClick={() => handleNav(ch.slug)}
                className={`mb-0.5 flex w-full items-start gap-2.5 rounded-[7px] border px-[10px] py-[9px] text-left transition-colors ${
                  active ? '' : 'border-transparent hover:bg-white/[0.06]'
                }`}
                style={active ? { background: `${ch.color}15`, borderColor: `${ch.color}45` } : undefined}
              >
                <span className="mt-px shrink-0 text-[15px]">{ch.icon}</span>
                <div className="min-w-0 flex-1">
                  <div
                    className={`mb-0.5 text-[12.5px] leading-[1.35] ${active ? 'font-bold' : 'font-normal text-text'}`}
                    style={active ? { color: ch.color } : undefined}
                  >
                    {ch.title}
                  </div>
                  <div className="truncate text-[10.5px] text-muted">{ch.sub}</div>
                </div>
                {active && (
                  <div className="mt-1.5 h-[5px] w-[5px] shrink-0 rounded-full" style={{ background: ch.color }} />
                )}
              </button>
            )
          })}
        </nav>

        <div className="border-t border-white/10 px-4 py-3 font-mono text-[10.5px] text-muted">
          <div>9 chapters · interactive</div>
          <div className="mt-[3px] text-white/20">Built for devs, by devs</div>
        </div>
      </aside>
    </>
  )
}