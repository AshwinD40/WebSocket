import { useState } from 'react'
import { CodeBlock, InfoBox, CompareTable, SectionH } from '../components/UI.jsx'

const CLIENTS = ['Alice 🧑', 'Bob 👨', 'Carol 👩', 'Dave 🧔']

const MODE_STYLES = {
  broadcast: {
    active: 'border-green bg-green/25 text-green',
    marker: 'text-green',
    leftBorder: 'border-l-green',
    sendBtn: 'bg-green',
  },
  unicast: {
    active: 'border-cyan bg-cyan/25 text-cyan',
    marker: 'text-cyan',
    leftBorder: 'border-l-cyan',
    sendBtn: 'bg-cyan',
  },
  exclude: {
    active: 'border-amber bg-amber/25 text-amber',
    marker: 'text-amber',
    leftBorder: 'border-l-amber',
    sendBtn: 'bg-amber',
  },
}

function BroadcastDemo() {
  const [messages, setMessages] = useState([])
  const [sender, setSender] = useState(CLIENTS[0])
  const [input, setInput] = useState('')
  const [mode, setMode] = useState('broadcast')
  const [target, setTarget] = useState(CLIENTS[1])

  const send = () => {
    if (!input.trim()) return
    setMessages(m => [...m.slice(-5), {
      from: sender, text: input, mode, target, id: Date.now(),
    }])
    setInput('')
  }

  const getReceivers = (m) => {
    if (m.mode === 'broadcast') return CLIENTS.filter(c => c !== m.from)
    if (m.mode === 'unicast') return [m.target]
    return CLIENTS.filter(c => c !== m.from && c !== m.target)
  }

  return (
    <div className="mt-2.5 overflow-hidden rounded-[10px] border border-border bg-surface">
      <div className="flex flex-wrap items-center gap-2.5 border-b border-border bg-surface px-[14px] py-2">
        <span className="font-mono text-[11px] text-muted">mode:</span>
        {Object.keys(MODE_STYLES).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-[5px] border px-2.5 py-[3px] font-mono text-[11px] transition-colors ${
              mode === m ? MODE_STYLES[m].active : 'border-border text-muted hover:text-text'
            }`}
          >
            {m}
          </button>
        ))}
        <span className="ml-auto text-[11px] text-muted">👥 {CLIENTS.length} clients</span>
      </div>

      <div className="p-[14px]">
        <div className="mb-3 flex flex-wrap gap-2">
          <select
            value={sender}
            onChange={e => setSender(e.target.value)}
            className="rounded-md border border-border bg-card px-2 py-[5px] font-mono text-xs text-text"
          >
            {CLIENTS.map(c => <option key={c}>{c}</option>)}
          </select>

          {mode !== 'broadcast' && (
            <select
              value={target}
              onChange={e => setTarget(e.target.value)}
              className="rounded-md border border-border bg-card px-2 py-[5px] font-mono text-xs text-text"
            >
              {CLIENTS.filter(c => c !== sender).map(c => <option key={c}>{c}</option>)}
            </select>
          )}

          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Type a message..."
            className="min-w-[120px] flex-1 rounded-md border border-border bg-card px-2.5 py-[5px] font-mono text-xs text-text outline-none"
          />

          <button
            onClick={send}
            className={`rounded-md px-4 py-[5px] text-xs font-bold text-black ${MODE_STYLES[mode].sendBtn}`}
          >
            Send
          </button>
        </div>

        <div className="min-h-[100px] font-mono text-xs">
          {messages.length === 0 ? (
            <div className="py-5 text-center text-xs text-dim">
              Send a message to see delivery in action
            </div>
          ) : messages.map(m => (
            <div
              key={m.id}
              className={`mb-2 rounded-[7px] border-l-[3px] bg-card px-2.5 py-2 ${MODE_STYLES[m.mode].leftBorder}`}
            >
              <div className="mb-1">
                <span className={MODE_STYLES[m.mode].marker}>{m.from}</span>
                <span className="text-muted"> → </span>
                <span className={MODE_STYLES[m.mode].marker}>
                  {m.mode === 'broadcast' ? 'ALL' : m.mode === 'unicast' ? m.target : `ALL except ${m.target}`}
                </span>
                <span className="text-dim"> · </span>
                <span className="text-text">{m.text}</span>
              </div>

              <div className="flex flex-wrap gap-1">
                <span className="text-[10px] text-muted">delivered to:</span>
                {getReceivers(m).map(r => (
                  <span
                    key={r}
                    className="rounded border border-green/30 bg-green/15 px-1.5 py-[1px] text-[10px] text-green"
                  >
                    📨 {r}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Ch03_Broadcasting() {
  return (
    <div className="animate-slide-in">
      <p className="text-[14.5px] leading-[1.85] text-slate-400">
        Broadcasting is what makes WebSocket genuinely powerful. One message sent by the server can instantly reach thousands of connected clients.
        There are three distinct sending patterns every real-time app uses.
      </p>

      <CompareTable
        headers={['Pattern', 'Who receives?', 'Real-world example']}
        rows={[
          ['Broadcast', 'Every connected client', 'Live score update, breaking news, system alert'],
          ['Unicast', 'One specific client', 'Private message, personal notification'],
          ['Exclude', 'Everyone except the sender', 'Chat: show your message to others, not yourself'],
        ]}
      />

      <SectionH color="#f59e0b">🎮 Interactive Demo - Try All 3 Modes</SectionH>
      <BroadcastDemo />

      <SectionH color="#f59e0b">💻 Server Code - All 3 Patterns</SectionH>
      <CodeBlock title="server.js - broadcasting patterns">
        {
          `const { WebSocket } = require('ws');

          wss.on('connection', (ws) => {
            ws.on('message', (data) => {
              const msg = JSON.parse(data);

              // -- BROADCAST: to ALL connected clients ---------------------
              wss.clients.forEach((client) => {
                if (client.readyState === WebSocket.OPEN) {
                  client.send(JSON.stringify(msg));
                }
              });


              // -- EXCLUDE: to all EXCEPT the sender -----------------------
              wss.clients.forEach((client) => {
                if (client !== ws && client.readyState === WebSocket.OPEN) {
                  client.send(JSON.stringify(msg));
                }
              });


              // -- UNICAST: to ONE specific client -------------------------
              // You must track clients by ID (see below)
              const targetWs = clientMap.get(msg.targetId);
              if (targetWs?.readyState === WebSocket.OPEN) {
                targetWs.send(JSON.stringify(msg));
              }
            });
          });`
        }
      </CodeBlock>

      <SectionH color="#f59e0b">🗂️ Tracking Clients by ID</SectionH>
      <CodeBlock title="server.js - client registry with UUID">
        {
          `const { v4: uuidv4 } = require('uuid');   // npm install uuid
          const clientMap = new Map();               // clientId -> ws socket

          wss.on('connection', (ws) => {
            const clientId = uuidv4();
            ws.clientId = clientId;
            clientMap.set(clientId, ws);

            // Tell the client their own ID
            ws.send(JSON.stringify({ type: 'identity', id: clientId }));

            ws.on('close', () => {
              clientMap.delete(clientId);
              console.log(\`\${clientId} left. \${clientMap.size} clients remaining.\`);
            });
          });`
        }
      </CodeBlock>

      <InfoBox type="info">
        The <code className="font-mono">wss.clients</code> property is a <strong>Set</strong> of all active socket connections. Iterating it is O(n) - for very large connection pools, consider using your own Map for faster lookups.
      </InfoBox>
    </div>
  )
}
