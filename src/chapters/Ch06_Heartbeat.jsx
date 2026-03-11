import { useState, useEffect, useRef } from 'react'
import { CodeBlock, InfoBox, SectionH } from '../components/UI.jsx'

function HeartbeatDemo() {
  const [beats, setBeats] = useState([])
  const [alive, setAlive] = useState(true)
  const missRef = useRef(0)

  useEffect(() => {
    if (!alive) return
    const interval = setInterval(() => {
      const responded = Math.random() > 0.15
      if (responded) {
        missRef.current = 0
      } else {
        missRef.current += 1
      }

      const miss = missRef.current
      setBeats(b => [...b.slice(-8), {
        status: responded ? 'pong' : 'missed',
        miss,
        t: new Date().toLocaleTimeString(),
      }])

      if (miss >= 3) setAlive(false)
    }, 1400)

    return () => clearInterval(interval)
  }, [alive])

  const reset = () => {
    missRef.current = 0
    setAlive(true)
    setBeats([])
  }

  return (
    <div className="mt-2.5 overflow-hidden rounded-[10px] border border-border bg-surface">
      <div className="flex items-center gap-2.5 border-b border-border bg-surface px-[14px] py-2">
        <div
          className={`h-[9px] w-[9px] rounded-full ${
            alive
              ? 'bg-green shadow-[0_0_6px_#22c55e] animate-pulse'
              : 'bg-rose shadow-[0_0_6px_#f43f5e]'
          }`}
        />

        <span className={`font-mono text-xs font-bold ${alive ? 'text-green' : 'text-rose'}`}>
          {alive ? 'CLIENT ALIVE' : '💀 ZOMBIE DETECTED - TERMINATING'}
        </span>

        {!alive && (
          <button
            onClick={reset}
            className="ml-auto rounded-md bg-green px-2.5 py-[3px] text-[11px] font-bold text-black"
          >
            Reset
          </button>
        )}
      </div>

      <div className="min-h-[100px] p-[14px] font-mono text-[11.5px]">
        {beats.length === 0 && (
          <div className="text-dim">Heartbeat starting... (85% pong rate simulated)</div>
        )}

        {beats.map((b, i) => (
          <div key={i} className={`leading-8 ${b.status === 'pong' ? 'text-green' : 'text-rose'}`}>
            [{b.t}] PING → {b.status === 'pong' ? '✅ PONG received' : `❌ No response (miss ${b.miss}/3)`}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Ch06_Heartbeat() {
  return (
    <div className="animate-slide-in">
      <p className="text-[14.5px] leading-[1.85] text-slate-400">
        A client can appear connected but be completely unreachable - they closed their laptop, lost network silently, or the OS killed the app.
        These are called <strong className="text-blue">zombie connections</strong>. They consume server memory forever.
        Heartbeats detect and terminate them.
      </p>

      <SectionH color="#3b82f6">💓 Live Heartbeat Simulation (15% packet loss)</SectionH>
      <HeartbeatDemo />

      <SectionH color="#3b82f6">💻 Server-Side Heartbeat Implementation</SectionH>
      <CodeBlock title="server.js - ping/pong cleanup">
        {
          `const PING_INTERVAL = 30_000;  // Ping every 30 seconds

          wss.on('connection', (ws) => {
            ws.isAlive = true;

            // Mark alive every time a pong comes in
            ws.on('pong', () => {
              ws.isAlive = true;
            });
          });

          // Every 30s: check who's alive, terminate zombies
          const heartbeat = setInterval(() => {
            wss.clients.forEach((ws) => {
              if (ws.isAlive === false) {
                console.log('💀 Zombie detected - terminating connection');
                return ws.terminate();    // Force close - no graceful handshake
              }

              // Reset flag then send ping
              // If no pong arrives before next interval -> zombie
              ws.isAlive = false;
              ws.ping();
            });
          }, PING_INTERVAL);

          wss.on('close', () => clearInterval(heartbeat));`
        }
      </CodeBlock>

      <InfoBox type="info">
        The browser{"'"}s WebSocket API handles protocol-level pong frames <strong>automatically</strong> - the browser responds to server pings without any JavaScript. You don{"'"}t need to write pong handling code in your client.
      </InfoBox>

      <SectionH color="#3b82f6">💻 App-Level Heartbeat (JSON ping)</SectionH>
      <p className="mb-1 text-[13.5px] leading-[1.8] text-slate-400">
        If you want heartbeats visible in your app{"'"}s message handler (useful for debugging):
      </p>
      <CodeBlock title="client.js - application-level heartbeat">
        {
          `// Send a JSON ping every 25s (before server's 30s timeout)
          const pingInterval = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ type: 'ping', timestamp: Date.now() }));
            }
          }, 25_000);

          ws.onmessage = (e) => {
            const data = JSON.parse(e.data);
            if (data.type === 'pong') return;   // Ignore heartbeat acks
            handleMessage(data);                // Handle real messages
          };

          ws.onclose = () => clearInterval(pingInterval);`
        }
      </CodeBlock>

      <CodeBlock title="server.js - respond to JSON pings">
        {
          `ws.on('message', (raw) => {
            const msg = JSON.parse(raw);

            if (msg.type === 'ping') {
              ws.send(JSON.stringify({
                type:    'pong',
                echo:    msg.timestamp,
                latency: Date.now() - msg.timestamp,
              }));
              return;
            }

            // Handle other messages...
          });`
        }
      </CodeBlock>
    </div>
  )
}
