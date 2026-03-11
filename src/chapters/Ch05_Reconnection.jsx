import { useState, useEffect, useRef } from 'react'
import { CodeBlock, InfoBox, SectionH } from '../components/UI.jsx'

function ReconnectDemo() {
  const [state, setState] = useState('disconnected')
  const [log, setLog] = useState([])
  const [attempt, setAttempt] = useState(0)
  const timerRef = useRef(null)
  const attemptRef = useRef(0)

  const addLog = (msg, colorClass) => setLog(l => [...l.slice(-7), { msg, colorClass, t: new Date().toLocaleTimeString() }])

  const connect = (att = 0) => {
    setState('connecting')
    addLog(`Attempting connection... (try #${att + 1})`, 'text-amber')

    timerRef.current = setTimeout(() => {
      const success = Math.random() > 0.45
      if (success) {
        setState('connected')
        attemptRef.current = 0
        setAttempt(0)
        addLog('✅ Connected!', 'text-green')
      } else {
        setState('disconnected')
        const nextAttempt = att + 1
        attemptRef.current = nextAttempt
        setAttempt(nextAttempt)
        const delay = Math.min(1000 * Math.pow(2, att), 30000)
        addLog(`❌ Failed. Retry in ${(delay / 1000).toFixed(1)}s (backoff)`, 'text-rose')
        timerRef.current = setTimeout(() => connect(nextAttempt), Math.min(delay, 2500))
      }
    }, 900)
  }

  const disconnect = () => {
    clearTimeout(timerRef.current)
    setState('disconnected')
    attemptRef.current = 0
    setAttempt(0)
    addLog('🔌 Disconnected manually', 'text-muted')
  }

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const stateColorClass = {
    connected: 'text-green',
    connecting: 'text-amber',
    disconnected: 'text-rose',
  }[state]

  const stateDotClass = {
    connected: 'bg-green shadow-[0_0_6px_#22c55e]',
    connecting: 'bg-amber shadow-[0_0_6px_#f59e0b] animate-pulse',
    disconnected: 'bg-rose shadow-[0_0_6px_#f43f5e]',
  }[state]

  return (
    <div className="mt-2.5 overflow-hidden rounded-[10px] border border-border bg-surface">
      <div className="flex items-center gap-2.5 border-b border-border bg-surface px-[14px] py-2">
        <div className={`h-[9px] w-[9px] rounded-full ${stateDotClass}`} />
        <span className={`font-mono text-xs font-bold ${stateColorClass}`}>{state.toUpperCase()}</span>

        {attempt > 0 && (
          <span className="rounded-full border border-rose/40 bg-rose/15 px-2 py-[1px] font-mono text-[10px] text-rose">
            attempt #{attempt}
          </span>
        )}

        <div className="ml-auto flex gap-1.5">
          <button
            onClick={() => connect(0)}
            disabled={state !== 'disconnected'}
            className={`rounded-md px-3 py-1 text-[11px] font-bold text-black ${
              state === 'disconnected' ? 'bg-green cursor-pointer' : 'bg-dim cursor-not-allowed'
            }`}
          >
            Connect
          </button>
          <button
            onClick={disconnect}
            disabled={state === 'disconnected'}
            className={`rounded-md px-3 py-1 text-[11px] font-bold text-black ${
              state !== 'disconnected' ? 'bg-rose cursor-pointer' : 'bg-dim cursor-not-allowed'
            }`}
          >
            Disconnect
          </button>
        </div>
      </div>

      <div className="min-h-[100px] p-[14px] font-mono text-[11.5px]">
        {log.length === 0 && (
          <div className="text-dim">Click "Connect" - 55% chance of success per attempt (simulated)</div>
        )}
        {log.map((l, i) => (
          <div key={i} className={`leading-8 ${l.colorClass}`}>
            [{l.t}] {l.msg}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Ch05_Reconnection() {
  return (
    <div className="animate-slide-in">
      <p className="text-[14.5px] leading-[1.85] text-slate-400">
        Networks fail. Servers restart. Mobile users {`switch`} between WiFi and LTE. A production WebSocket app 
        <strong className="text-text"> must handle reconnection automatically</strong>.
        The key strategy is <strong className="text-rose">exponential backoff</strong> - waiting progressively longer between retries.
      </p>

      <SectionH color="#f43f5e">📈 Exponential Backoff Formula</SectionH>
      <div className="mt-2 rounded-[9px] border border-border bg-card px-[18px] py-[14px] font-mono">
        <div className="mb-2 text-sm text-cyan">
          delay = min( baseDelay * 2<sup>attempt</sup>, maxDelay )
        </div>
        <div className="flex flex-wrap gap-2.5">
          {[['1s', 'try #1'], ['2s', 'try #2'], ['4s', 'try #3'], ['8s', 'try #4'], ['16s', 'try #5'], ['30s ⬆', 'try #6+']].map(([delay, label]) => (
            <div key={label} className="text-center">
              <div className="text-[15px] font-bold text-rose">{delay}</div>
              <div className="text-[10px] text-muted">{label}</div>
            </div>
          ))}
        </div>
      </div>

      <SectionH color="#f43f5e">🔄 Live Reconnection Simulation</SectionH>
      <ReconnectDemo />

      <SectionH color="#f43f5e">💻 Production Reconnection Class</SectionH>
      <CodeBlock title="reconnecting-ws.js">
        {
          `class ReconnectingWebSocket {
            constructor(url, options = {}) {
              this.url         = url;
              this.maxRetries  = options.maxRetries  ?? Infinity;
              this.baseDelay   = options.baseDelay   ?? 1000;      // 1s
              this.maxDelay    = options.maxDelay    ?? 30000;     // 30s
              this.jitter      = options.jitter      ?? true;      // randomize
              this.attempt     = 0;
              this.shouldClose = false;

              // Callbacks - override these
              this.onopen    = () => {};
              this.onmessage = () => {};
              this.onerror   = () => {};
              this.onclose   = () => {};

              this.connect();
            }

            connect() {
              if (this.shouldClose) return;
              this.ws = new WebSocket(this.url);

              this.ws.onopen = (e) => {
                console.log('✅ Connected!');
                this.attempt = 0;              // Reset on success
                this.onopen(e);
              };

              this.ws.onmessage = (e) => this.onmessage(e);
              this.ws.onerror   = (e) => this.onerror(e);

              this.ws.onclose = (e) => {
                this.onclose(e);

                if (!this.shouldClose && this.attempt < this.maxRetries) {
                  let delay = Math.min(
                    this.baseDelay * Math.pow(2, this.attempt),
                    this.maxDelay
                  );
                  // Add jitter to avoid thundering herd
                  if (this.jitter) delay += Math.random() * 1000;

                  console.log(\`Retry #\${this.attempt + 1} in \${Math.round(delay)}ms\`);
                  setTimeout(() => this.connect(), delay);
                  this.attempt++;
                }
              };
            }

            send(data) {
              if (this.ws?.readyState === WebSocket.OPEN) {
                this.ws.send(data);
                return true;
              }
              console.warn('Cannot send - not connected');
              return false;
            }

            close() {
              this.shouldClose = true;
              this.ws?.close(1000, 'Normal closure');
            }
          }

          // -- Usage ----------------------------------------------------
          const ws = new ReconnectingWebSocket('wss://api.example.com/ws', {
            maxRetries: 10,
            baseDelay:  1000,
            maxDelay:   30000,
            jitter:     true,
          });

          ws.onopen    = ()  => console.log('Connected!');
          ws.onmessage = (e) => console.log(JSON.parse(e.data));`
        }
      </CodeBlock>

      <InfoBox type="warn">
        Never retry immediately on failure. <strong>Thundering herd problem</strong>: if your server restarts and 10,000 clients all reconnect at the exact same millisecond, the server dies before it can serve anyone. Jitter (<code className="font-mono">+ Math.random() * 1000</code>) staggers attempts across clients.
      </InfoBox>
    </div>
  )
}
