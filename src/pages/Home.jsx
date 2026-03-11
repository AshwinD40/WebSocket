import { Link } from 'react-router-dom'
import { CHAPTERS } from '../chapters/index.js'

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-bg">
      <nav className="sticky top-0 z-50 flex h-16 items-center justify-between gap-2.5 border-b border-white/10 bg-white/5 px-4 backdrop-blur-2xl">
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-cyan to-violet text-[13px]">⚡</div>
          <span className="whitespace-nowrap text-[13.5px] font-extrabold tracking-[0.2px]">WS Guide</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[11px] text-muted min-[500px]:inline">9 chapters · free</span>
          <Link
            to="/learn"
            className="shrink-0 whitespace-nowrap rounded-[7px] bg-cyan px-[14px] py-[7px] text-[12.5px] font-bold text-black"
          >
            Start →
          </Link>
        </div>
      </nav>

      <section className="relative mx-auto max-w-[680px] px-5 pb-[50px] pt-[60px] text-center max-md:px-4 max-md:pb-10 max-md:pt-[50px]">
        <div className="pointer-events-none absolute left-1/2 top-10 h-[320px] w-[320px] -translate-x-1/2 bg-[radial-gradient(circle,_#06b6d412_0%,_transparent_70%)]" />

        <div className="mb-[22px] inline-flex items-center gap-[7px] rounded-full border border-white/10 bg-white/[0.06] px-[13px] py-[5px] backdrop-blur-xl">
          <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-green animate-pulse-soft" />
          <span className="font-mono text-[11px] text-muted">Open Source · No Login Required</span>
        </div>

        <h1 className="mb-[18px] text-[clamp(26px,8vw,52px)] font-extrabold leading-[1.15] tracking-[-0.5px]">
          WebSocket{' '}
          <br className="hidden max-md:block" />
          <span className="bg-[linear-gradient(135deg,_#06b6d4,_#8b5cf6,_#ec4899)] bg-clip-text text-transparent">
            from Scratch
          </span>
        </h1>

        <p className="mx-auto mb-[30px] max-w-[480px] text-[clamp(13px,2.5vw,15.5px)] leading-[1.8] text-slate-400">
          A complete, interactive guide to real-time web communication.
          Protocol internals, server setup, security, and production patterns — all in one place.
        </p>

        <div className="flex flex-wrap justify-center gap-2.5">
          <Link
            to="/learn"
            className="inline-flex items-center gap-[7px] rounded-[9px] bg-gradient-to-br from-cyan to-violet px-6 py-[11px] text-sm font-bold text-white"
          >
            Start Reading ⚡
          </Link>
          <Link
            to="/learn/protocol"
            className="rounded-[9px] border border-white/10 bg-white/[0.06] px-6 py-[11px] text-sm text-text backdrop-blur-xl"
          >
            Chapter 1 →
          </Link>
        </div>

        <div className="mt-11 flex flex-wrap justify-center gap-[clamp(16px,5vw,32px)]">
          {[['9', 'Chapters'], ['Interactive', 'Demos'], ['All', 'Free'], ['Production', 'Patterns']].map(([num, label]) => (
            <div key={label} className="text-center">
              <div className="font-mono text-lg font-extrabold text-text">{num}</div>
              <div className="mt-0.5 text-[11px] text-muted">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-4 pb-[60px] pt-4">
        <div className="mb-7 text-center">
          <h2 className="mb-1.5 text-xl font-extrabold">What You{'\''}ll Learn</h2>
          <p className="text-[13.5px] text-muted">From zero to production-ready WebSocket knowledge</p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-2.5 max-md:grid-cols-1">
          {CHAPTERS.map((ch, i) => (
            <Link key={ch.slug} to={`/learn/${ch.slug}`}>
              <div
                className="h-full cursor-pointer rounded-[10px] border border-white/10 bg-white/[0.06] p-[15px] backdrop-blur-xl transition-all duration-200"
                onMouseEnter={e => {
                  e.currentTarget.style.border = `1px solid ${ch.color}50`
                  e.currentTarget.style.background = `${ch.color}10`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.border = '1px solid rgba(255,255,255,0.10)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                }}
              >
                <div className="mb-[9px] flex items-center gap-[9px]">
                  <span className="text-lg">{ch.icon}</span>
                  <span className="font-mono text-[9.5px] font-bold tracking-[0.8px]" style={{ color: ch.color }}>
                    CH {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="ml-auto font-mono text-[10px] text-muted">{ch.readTime}</span>
                </div>
                <div className="mb-1 text-[13px] font-bold text-text">{ch.title}</div>
                <div className="mb-[9px] text-[11.5px] leading-[1.5] text-muted">{ch.sub}</div>
                <div className="flex flex-wrap gap-1">
                  {ch.tags.map(tag => (
                    <span
                      key={tag}
                      className="rounded-full border px-[7px] py-[1px] font-mono text-[9.5px]"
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
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-[18px] text-center font-mono text-[11.5px] text-muted">
        websocket-guide · built for developers · completely free
      </footer>
    </div>
  )
}