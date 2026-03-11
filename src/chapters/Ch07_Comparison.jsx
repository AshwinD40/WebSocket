import { useState } from 'react'
import { CodeBlock, CompareTable, SectionH } from '../components/UI.jsx'

const OPTIONS = {
  WebSocket: {
    colorClass: 'text-cyan',
    borderClass: 'border-cyan/35',
    panelClass: 'bg-cyan/10 border-cyan/25',
    activeBtn: 'border-cyan bg-cyan/20 text-cyan',
    icon: '⚡',
    pros: ['Full-duplex - both sides send at any time', 'Lowest latency (binary frames, no HTTP overhead)', 'Works in all modern browsers', 'Supports binary data natively'],
    cons: ['More complex server setup', 'Stateful - harder to scale horizontally', 'Some corporate firewalls/proxies block ws://'],
    useWhen: 'Chat, games, live collaboration, trading, real-time dashboards, anything bidirectional',
    code: `const ws = new WebSocket('wss://api.example.com/ws');
          ws.onmessage = (e) => console.log(e.data);
          ws.send('Hello!');
          // Both sides can send at any time`,
  },
  'SSE (EventSource)': {
    colorClass: 'text-green',
    borderClass: 'border-green/35',
    panelClass: 'bg-green/10 border-green/25',
    activeBtn: 'border-green bg-green/20 text-green',
    icon: '📡',
    pros: ['Extremely simple - plain HTTP', 'Auto-reconnect built into the browser', 'Works through every proxy and firewall', 'Great browser support'],
    cons: ['One-way only (server -> client)', 'Max 6 connections per domain in browser', 'No binary data natively'],
    useWhen: 'News feeds, notifications, live logs, stock prices (read-only), server-to-client push',
    code: `const es = new EventSource('/stream');
          es.onmessage = (e) => console.log(e.data);
          // ONLY server -> client
          // Use fetch() for client -> server`,
  },
  'Long Polling': {
    colorClass: 'text-amber',
    borderClass: 'border-amber/35',
    panelClass: 'bg-amber/10 border-amber/25',
    activeBtn: 'border-amber bg-amber/20 text-amber',
    icon: '🔄',
    pros: ['Works everywhere - pure HTTP', 'Zero special server setup', 'Simple to implement and debug'],
    cons: ['High latency (full request cycle per message)', 'Wastes bandwidth and server resources', 'Doesn\'t scale to many users'],
    useWhen: 'Legacy browser support, very infrequent updates, when WebSocket is unavailable',
    code: `async function poll() {
            const res  = await fetch('/poll');
            const data = await res.json();
            handleData(data);
            poll();  // Immediately poll again
          }
          poll();`,
  },
}

export function Ch07_Comparison() {
  const [selected, setSelected] = useState('WebSocket')
  const sel = OPTIONS[selected]

  return (
    <div className="animate-slide-in">
      <p className="text-[14.5px] leading-[1.85] text-slate-400">
        WebSocket isn't always the right tool. Here's an honest side-by-side comparison to help you pick the right real-time technology for the job.
      </p>

      <div className="my-4 flex flex-wrap gap-2">
        {Object.keys(OPTIONS).map(k => (
          <button
            key={k}
            onClick={() => setSelected(k)}
            className={`rounded-lg border px-[18px] py-2 text-[13px] transition-all ${
              selected === k
                ? OPTIONS[k].activeBtn + ' font-bold'
                : 'border-border text-muted hover:text-text'
            }`}
          >
            {OPTIONS[k].icon} {k}
          </button>
        ))}
      </div>

      <div className={`rounded-[10px] border bg-card p-[18px] ${sel.borderClass}`}>
        <div className="mb-[14px] grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
          <div>
            <div className="mb-2 font-mono text-[11px] font-bold text-green">✅ PROS</div>
            {sel.pros.map((p, i) => (
              <div key={i} className="text-[13px] leading-[1.9] text-slate-400">· {p}</div>
            ))}
          </div>

          <div>
            <div className="mb-2 font-mono text-[11px] font-bold text-rose">❌ CONS</div>
            {sel.cons.map((c, i) => (
              <div key={i} className="text-[13px] leading-[1.9] text-slate-400">· {c}</div>
            ))}
          </div>
        </div>

        <div className={`mb-3 rounded-md border px-3 py-2 ${sel.panelClass}`}>
          <span className={`font-mono text-[10.5px] font-bold ${sel.colorClass}`}>USE WHEN: </span>
          <span className="text-[13px] text-slate-400">{sel.useWhen}</span>
        </div>

        <CodeBlock>{sel.code}</CodeBlock>
      </div>

      <SectionH color="#f97316">📊 Decision Table</SectionH>
      <CompareTable
        headers={['You need...', 'Best choice']}
        rows={[
          ['Server pushes to client only (feeds, alerts)', '✅ SSE - simpler, less overhead'],
          ['Client and server both send (chat, games)', '✅ WebSocket'],
          ['No real-time at all', '✅ Fetch / REST - no WS needed'],
          ['Must work on legacy / bad proxy networks', '✅ Long Polling or SSE'],
          ['Sub-10ms latency (trading, multiplayer)', '✅ WebSocket only'],
          ['Serverless or edge deployment', '✅ SSE (WebSocket is tricky on serverless)'],
          ['Very simple, one-developer project', '✅ SSE if read-only, WS if interactive'],
        ]}
      />
    </div>
  )
}
export default Ch07_Comparison