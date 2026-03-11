import { CodeBlock, InfoBox, SectionH } from '../components/UI.jsx'

const READY_STATES = [
  { state: 0, name: 'CONNECTING', colorClass: 'text-amber', desc: 'Handshake in progress' },
  { state: 1, name: 'OPEN', colorClass: 'text-green', desc: 'Ready to send/receive' },
  { state: 2, name: 'CLOSING', colorClass: 'text-orange', desc: 'Close handshake sent' },
  { state: 3, name: 'CLOSED', colorClass: 'text-rose', desc: 'Connection terminated' },
]

export default function Ch02_Server() {
  return (
    <div className="animate-slide-in">
      <p className="text-[14.5px] leading-[1.85] text-slate-400">
        On the server side, Node.js is the most popular choice for WebSocket because it{'\''}s event-driven and non-blocking - perfect for handling thousands of persistent connections.
        The <code className="font-mono text-[13px] text-green">ws</code> library is the standard: fast, minimal, zero dependencies.
      </p>

      <SectionH color="#22c55e">📦 Installation</SectionH>
      <CodeBlock title="terminal">
        {
          `npm init -y
          npm install ws

          # For TypeScript users:
          npm install ws @types/ws`
        }
      </CodeBlock>

      <SectionH color="#22c55e">🖥️ Basic Standalone Server</SectionH>
      <CodeBlock title="server.js">
        {
          `const WebSocket = require('ws');

          // Create WebSocket server on port 8080
          const wss = new WebSocket.Server({ port: 8080 });

          wss.on('connection', (ws, req) => {
            const clientIP = req.socket.remoteAddress;
            console.log('New client:', clientIP);
            console.log('Total connected:', wss.clients.size);

            // Send welcome message to THIS client
            ws.send(JSON.stringify({
              type:    'welcome',
              message: 'Connected! 🎉',
              clients: wss.clients.size,
            }));

            // Handle incoming messages
            ws.on('message', (rawData) => {
              let msg;
              try {
                msg = JSON.parse(rawData);
              } catch {
                ws.send(JSON.stringify({ type: 'error', message: 'Invalid JSON' }));
                return;
              }

              console.log('Received:', msg);

              // Echo back with server timestamp
              ws.send(JSON.stringify({
                type:      'echo',
                original:  msg,
                timestamp: Date.now(),
              }));
            });

            ws.on('close', (code, reason) => {
              console.log('Client left. Code:', code, '| Reason:', reason.toString());
              console.log('Remaining clients:', wss.clients.size);
            });

            ws.on('error', (err) => {
              console.error('Socket error:', err.message);
            });
          });

          wss.on('listening', () => {
            console.log('🚀 WebSocket server on ws://localhost:8080');
          });`
        }
      </CodeBlock>

      <SectionH color="#22c55e">💻 Browser Client</SectionH>
      <CodeBlock title="index.html">
        {
          `const ws = new WebSocket('ws://localhost:8080');

          ws.onopen = () => {
            console.log('✅ Connected!');
            ws.send(JSON.stringify({ type: 'hello', text: 'Hey server!' }));
          };

          ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            console.log('📨 Received:', data);
          };

          ws.onerror = (error) => {
            console.error('❌ Error:', error);
          };

          ws.onclose = (event) => {
            console.log('🔌 Disconnected. Code:', event.code, 'Clean:', event.wasClean);
          };

          // Send a message anytime:
          ws.send(JSON.stringify({ type: 'chat', text: 'Hello everyone!' }));

          // Check connection state:
          // ws.readyState === 0 -> CONNECTING
          // ws.readyState === 1 -> OPEN (can send)
          // ws.readyState === 2 -> CLOSING
          // ws.readyState === 3 -> CLOSED`
        }
      </CodeBlock>

      <SectionH color="#22c55e">🔗 Production Pattern - Express + WebSocket (Same Port)</SectionH>
      <p className="mb-1 text-[13.5px] leading-[1.8] text-slate-400">
        In production, attach WebSocket to an existing HTTP server so both REST and WebSocket share port 443:
      </p>
      <CodeBlock title="server.js (Express + ws on same port)">
        {
          `const express    = require('express');
          const http       = require('http');
          const WebSocket  = require('ws');

          const app    = express();
          const server = http.createServer(app);      // HTTP server
          const wss    = new WebSocket.Server({ server }); // WS shares the same port!

          // Normal REST routes still work
          app.use(express.json());
          app.get('/health', (req, res) => res.json({ status: 'ok' }));
          app.get('/api/users', (req, res) => res.json({ users: [] }));

          // WebSocket connections
          wss.on('connection', (ws) => {
            ws.send(JSON.stringify({ type: 'connected' }));

            ws.on('message', (data) => {
              // handle messages...
            });
          });

          // One port rules them all
          server.listen(3000, () => {
            console.log('REST API  -> http://localhost:3000/api');
            console.log('WebSocket -> ws://localhost:3000');
          });`
        }
      </CodeBlock>

      <SectionH color="#22c55e">📋 WebSocket readyState Reference</SectionH>
      <div className="mt-1 grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-2">
        {READY_STATES.map(s => (
          <div key={s.state} className="rounded-lg border border-border bg-card  px-3 py-2.5 text-center">
            <div className={`font-mono text-lg font-bold ${s.colorClass}`}>{s.state}</div>
            <div className={`my-1 font-mono text-[11px] font-semibold ${s.colorClass}`}>{s.name}</div>
            <div className="text-[11px] text-muted">{s.desc}</div>
          </div>
        ))}
      </div>

      <InfoBox type="warn">
        Always check <code className="font-mono">ws.readyState === 1</code> before calling <code className="font-mono">ws.send()</code> - sending on a non-OPEN socket throws an error.
      </InfoBox>
    </div>
  )
}