import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopBar from '../components/TopBar.jsx'
import { CHAPTERS } from '../chapters/index.js'

export default function Learn() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 768)

  useEffect(() => {
    const handler = () => {
      const mobile = window.innerWidth <= 768
      if (mobile) setSidebarOpen(false)
    }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  const activeIdx = CHAPTERS.findIndex(c => c.slug === slug)
  const idx = activeIdx >= 0 ? activeIdx : 0
  const ch = CHAPTERS[idx]
  const ChComponent = ch.component

  const goPrev = () => idx > 0 && navigate(`/learn/${CHAPTERS[idx - 1].slug}`)
  const goNext = () => idx < CHAPTERS.length - 1 && navigate(`/learn/${CHAPTERS[idx + 1].slug}`)

  return (
    <div className="relative flex h-screen overflow-hidden bg-bg">
      {sidebarOpen && <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />}

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopBar activeSlug={ch.slug} onMenuClick={() => setSidebarOpen(s => !s)} />

        <main className="w-full flex-1 overflow-y-auto overflow-x-hidden px-4 pb-[60px] pt-5 sm:px-6 md:px-9 md:pb-20 md:pt-7">
          <div className="mb-7 max-w-[900px]">
            <div className="mb-2.5 flex flex-wrap items-start gap-3.5">
              <span className="mt-0.5 text-4xl leading-none">{ch.icon}</span>
              <div className="min-w-[200px] flex-1">
                <div
                  className="mb-[5px] font-mono text-[10.5px] font-bold uppercase tracking-[1.2px]"
                  style={{ color: ch.color }}
                >
                  Chapter {idx + 1} of {CHAPTERS.length} · {ch.readTime} read
                </div>
                <h1 className="m-0 text-[clamp(20px,4vw,28px)] font-extrabold leading-[1.2] tracking-[-0.5px]">
                  {ch.title}
                </h1>
              </div>
            </div>

            <div className="mb-3 flex flex-wrap gap-1.5">
              {ch.tags.map(tag => (
                <span
                  key={tag}
                  className="rounded-full border px-[9px] py-[2px] font-mono text-[10px]"
                  style={{
                    background: `${ch.color}12`,
                    borderColor: `${ch.color}25`,
                    color: ch.color,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div
              className="h-0.5 rounded-full"
              style={{ background: `linear-gradient(90deg, ${ch.color}, transparent)` }}
            />
          </div>

          <div className="w-full max-w-[900px]">
            <ChComponent key={ch.slug} />
          </div>

          <div className="mt-12 flex max-w-[900px] flex-col gap-2.5 border-t border-white/10 pt-6 md:flex-row">
            {idx > 0 ? (
              <button
                onClick={goPrev}
                className="flex min-w-0 flex-1 items-center gap-2.5 rounded-[9px] border border-white/10 bg-white/[0.06] px-4 py-[14px] text-left backdrop-blur-xl transition-all duration-200"
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = `${CHAPTERS[idx - 1].color}60`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'
                }}
              >
                <span className="shrink-0 text-lg text-muted">←</span>
                <div className="min-w-0">
                  <div className="mb-0.5 font-mono text-[10px] text-muted">Previous</div>
                  <div className="truncate whitespace-nowrap text-[13px] font-semibold text-text">
                    {CHAPTERS[idx - 1].icon} {CHAPTERS[idx - 1].title}
                  </div>
                </div>
              </button>
            ) : <div className="flex-1" />}

            {idx < CHAPTERS.length - 1 ? (
              <button
                onClick={goNext}
                className="flex min-w-0 flex-1 items-center justify-end gap-2.5 rounded-[9px] border border-white/10 bg-white/[0.06] px-4 py-[14px] text-right backdrop-blur-xl transition-all duration-200"
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = `${CHAPTERS[idx + 1].color}60`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'
                }}
              >
                <div className="min-w-0">
                  <div className="mb-0.5 font-mono text-[10px] text-muted">Next</div>
                  <div className="truncate whitespace-nowrap text-[13px] font-semibold text-text">
                    {CHAPTERS[idx + 1].icon} {CHAPTERS[idx + 1].title}
                  </div>
                </div>
                <span className="shrink-0 text-lg text-muted">→</span>
              </button>
            ) : (
              <div className="flex-1 rounded-[9px] border border-green/20 bg-white/[0.06] px-4 py-[14px] text-center backdrop-blur-xl">
                <div className="mb-1 text-[22px]">🎉</div>
                <div className="text-[13px] font-bold text-green">Course Complete!</div>
                <div className="mt-0.5 text-[11px] text-muted">You know WebSocket inside out</div>
              </div>
            )}
          </div>

          <div className="mt-6 max-w-[900px] text-center">
            <Link to="/" className="font-mono text-xs text-muted transition-colors hover:text-text">
              ← Back to Home
            </Link>
          </div>
        </main>
      </div>
    </div>
  )
}