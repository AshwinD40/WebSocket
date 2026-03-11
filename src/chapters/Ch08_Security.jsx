import { CodeBlock, InfoBox, CompareTable, SectionH } from '../components/UI.jsx'

export default function Ch08_Security() {
  return (
    <div className="animate-slide-in">
      <p className="text-[14.5px] leading-[1.85] text-slate-400">
        Security is the chapter most tutorials skip - and the one that bites you in production.
        A wide-open WebSocket server is a serious attack surface. Here are every threat and its defense.
      </p>

      <SectionH color="#f43f5e">🔒 1. Always Use wss:{"//"} in Production</SectionH>
      <p className="mb-1 text-[13.5px] leading-[1.8] text-slate-400">
        <code className="font-mono text-rose">ws:{"//"}</code> sends everything as plaintext - anyone on the same network can intercept messages.
        Nginx handles TLS termination so your Node app can stay simple:
      </p>
      <CodeBlock title="nginx.conf - TLS termination for WebSocket">
        {
           `server {
            listen 443 ssl;
            server_name api.example.com;

            ssl_certificate     /etc/ssl/certs/example.crt;
            ssl_certificate_key /etc/ssl/private/example.key;

            location /ws {
              proxy_pass         http://localhost:8080;
              proxy_http_version 1.1;
              proxy_set_header   Upgrade $http_upgrade;    # <- Required for WS
              proxy_set_header   Connection "upgrade";     # <- Required for WS
              proxy_set_header   Host $host;
              proxy_read_timeout 3600s;                    # Keep connection alive
            }
          }`
        }
      </CodeBlock>

      <SectionH color="#f43f5e">🔑 2. JWT Authentication on Connect</SectionH>
      <CodeBlock title="client.js - send token in query string">{`const token = localStorage.getItem('jwt');
const ws = new WebSocket(\`wss://api.example.com/ws?token=\${token}\`);
// Note: can't set custom HTTP headers in browser WebSocket API
// Query string is the standard workaround`}</CodeBlock>

      <CodeBlock title="server.js - verify JWT on every connection">{`const jwt = require('jsonwebtoken');

wss.on('connection', (ws, req) => {
  const url    = new URL(req.url, 'http://localhost');
  const token  = url.searchParams.get('token');

  if (!token) {
    ws.close(4001, 'Missing token');
    return;
  }

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    ws.user = user;   // Attach user info to socket for later use
    console.log('Authenticated user:', user.email);
  } catch (err) {
    ws.close(4001, 'Invalid or expired token');
    return;
  }

  // Now ws.user is always set - safe to use
  ws.on('message', (data) => {
    console.log(\`Message from \${ws.user.email}:\`, data.toString());
  });
});`}</CodeBlock>

      <SectionH color="#f43f5e">🌐 3. Origin Checking (Prevent CSRF)</SectionH>
      <CodeBlock title="server.js - whitelist allowed origins">{`const ALLOWED_ORIGINS = [
  'https://myapp.com',
  'https://www.myapp.com',
  'http://localhost:5173',   // Vite dev server
];

const wss = new WebSocket.Server({
  port: 8080,
  verifyClient: ({ origin, req }, callback) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) {
      callback(true);                        // ✅ Accept
    } else {
      console.warn('Blocked origin:', origin);
      callback(false, 403, 'Forbidden');     // ❌ Reject
    }
  },
});`}</CodeBlock>

      <SectionH color="#f43f5e">⚡ 4. Rate Limiting - Prevent Message Flooding</SectionH>
      <CodeBlock title="server.js - per-client rate limit">{`const MAX_MESSAGES_PER_MINUTE = 100;

wss.on('connection', (ws) => {
  ws.messageCount = 0;
  ws.rateLimitReset = Date.now() + 60_000;

  ws.on('message', (raw) => {
    const now = Date.now();

    // Reset counter every minute
    if (now > ws.rateLimitReset) {
      ws.messageCount  = 0;
      ws.rateLimitReset = now + 60_000;
    }

    ws.messageCount++;

    if (ws.messageCount > MAX_MESSAGES_PER_MINUTE) {
      ws.close(4029, 'Rate limit exceeded');
      return;
    }

    // Process message...
  });
});`}</CodeBlock>

      <SectionH color="#f43f5e">🛡️ 5. Input Validation - Never Trust the Client</SectionH>
      <CodeBlock title="server.js - validate every message">{`ws.on('message', (raw) => {
  // 1. Check size first (before parsing)
  if (raw.length > 65_536) {   // 64KB max
    ws.close(4008, 'Message too large');
    return;
  }

  // 2. Parse safely
  let msg;
  try {
    msg = JSON.parse(raw);
  } catch {
    ws.send(JSON.stringify({ error: 'Invalid JSON' }));
    return;
  }

  // 3. Validate structure
  if (!msg.type || typeof msg.type !== 'string') {
    ws.send(JSON.stringify({ error: 'Missing type field' }));
    return;
  }

  // 4. Validate by type
  if (msg.type === 'chat') {
    if (typeof msg.text !== 'string' || msg.text.length > 500) {
      ws.send(JSON.stringify({ error: 'Invalid message text' }));
      return;
    }
    // 5. Sanitize before storing or broadcasting
    const safe = msg.text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    broadcastToRoom(msg.room, { type: 'chat', text: safe, from: ws.user.name });
  }
});`}</CodeBlock>

      <InfoBox type="danger">
        Never trust data from the client. Validate <strong>every field</strong> - type, format, and length. A malicious client will deliberately send malformed data to crash your server or inject content.
      </InfoBox>

      <SectionH color="#f43f5e">📋 Full Security Checklist</SectionH>
      <CompareTable
        headers={['Threat', 'Defense']}
        rows={[
          ['Eavesdropping / MITM', 'Use wss:// (TLS) - never ws:// in production'],
          ['Unauthorized access', 'Verify JWT on every connection attempt'],
          ['CSRF / connection hijack', 'Check Origin header with whitelist'],
          ['Message flooding', 'Per-client rate limiting (max N/min)'],
          ['Oversized payloads', 'Check raw.length before parsing'],
          ['XSS via WebSocket', 'Sanitize all string content before broadcasting'],
          ['Zombie connections', 'Heartbeat ping/pong with terminate() (Ch. 6)'],
          ['Brute force auth', 'Delay or ban after N failed auth attempts'],
          ['Info leakage in errors', 'Never send stack traces or DB errors to client'],
        ]}
      />
    </div>
  )
}