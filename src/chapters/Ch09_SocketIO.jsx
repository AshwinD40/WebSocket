import { CodeBlock, InfoBox, CompareTable, SectionH } from '../components/UI.jsx'

export default function Ch09_SocketIO() {
  return (
    <div className="animate-slide-in">
      <p className="text-[14.5px] leading-[1.85] text-slate-400">
        Socket.io is a library built <em>on top of</em> WebSocket that bundles rooms, namespaces, auto-reconnect, broadcast helpers, and more - all out of the box.
        It is <strong className="text-text">not</strong> WebSocket itself, but uses it under the hood (with polling fallback).
      </p>

      <SectionH color="#ec4899">📦 Raw ws vs Socket.io - Feature Matrix</SectionH>
      <CompareTable
        headers={['Feature', 'Raw WebSocket', 'Socket.io']}
        rows={[
          ['Auto-reconnect', '❌ Build yourself', '✅ Built-in with backoff'],
          ['Rooms', '❌ Map/Set boilerplate', '✅ socket.join()'],
          ['Namespaces', '❌ Not available', "✅ io.of('/chat')"],
          ['Broadcast helpers', '❌ Manual forEach loop', '✅ socket.broadcast.emit()'],
          ['Acknowledgements', '❌ Build yourself', '✅ Callback pattern'],
          ['Fallback transport', '❌ WS or nothing', '✅ Falls back to HTTP polling'],
          ['Middleware support', '❌ Manual per connection', '✅ io.use((socket, next) => {})'],
          ['Binary data', '✅ Native', '✅ Supported'],
          ['Payload overhead', '✅ Minimal (raw frames)', '⚠️ Slightly larger (protocol layer)'],
        ]}
      />

      <SectionH color="#ec4899">📦 Install Socket.io</SectionH>
      <CodeBlock title="terminal">{`npm install socket.io         # Server
npm install socket.io-client  # Client (or use CDN)`}</CodeBlock>

      <SectionH color="#ec4899">🚀 Same Chat App - raw ws vs Socket.io</SectionH>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-3">
        <div>
          <div className="mb-1 font-mono text-[10.5px] text-muted">RAW WebSocket (~30 lines)</div>
          <CodeBlock>{`const rooms = new Map();

function join(ws, room) {
  if (!rooms.has(room))
    rooms.set(room, new Set());
  rooms.get(room).add(ws);
}

function toRoom(room, data, exc) {
  rooms.get(room)?.forEach(c => {
    if (c !== exc &&
        c.readyState === WS.OPEN)
      c.send(JSON.stringify(data));
  });
}

wss.on('connection', (ws) => {
  ws.on('message', (raw) => {
    const {type,room,text}
      = JSON.parse(raw);
    if (type === 'join')
      join(ws, room);
    if (type === 'message')
      toRoom(room, {text}, ws);
  });
  ws.on('close', () => {
    // cleanup all rooms...
  });
});`}</CodeBlock>
        </div>

        <div>
          <div className="mb-1 font-mono text-[10.5px] text-pink">Socket.io (~8 lines)</div>
          <CodeBlock>{`// Everything built-in!

io.on('connection', (socket) => {

  socket.on('join', (room) => {
    socket.join(room);  // done ✅
  });

  socket.on('message',
    ({ room, text }) => {
      // broadcast to room,
      // excluding sender
      socket.to(room)
        .emit('message', { text });
  });

});
// Zero boilerplate rooms!`}</CodeBlock>
        </div>
      </div>

      <SectionH color="#ec4899">⚡ Acknowledgements - Guaranteed Delivery Pattern</SectionH>
      <CodeBlock title="client.js - send with confirmation callback">{`// Client sends, server confirms receipt
socket.emit('save-post', { title: 'My Post', body: '...' }, (response) => {
  if (response.status === 'ok') {
    console.log('✅ Post saved! ID:', response.id);
  } else {
    console.error('❌ Error:', response.error);
  }
});`}</CodeBlock>

      <CodeBlock title="server.js - respond to the callback">{`socket.on('save-post', async (data, callback) => {
  try {
    const post = await db.posts.create(data);
    callback({ status: 'ok', id: post.id });         // ✅ triggers client callback
  } catch (err) {
    callback({ status: 'error', error: err.message }); // ❌ triggers client callback
  }
});`}</CodeBlock>

      <SectionH color="#ec4899">🏛️ Namespaces - Multiple Apps on One Server</SectionH>
      <CodeBlock title="server.js - namespaces">{`const chatNS  = io.of('/chat');     // -> wss://example.com/chat
const gameNS  = io.of('/game');     // -> wss://example.com/game
const adminNS = io.of('/admin');    // -> wss://example.com/admin

// Admin-only middleware
adminNS.use((socket, next) => {
  const token = socket.handshake.auth.token;
  if (isValidAdminToken(token)) {
    next();                          // Allow
  } else {
    next(new Error('Admin access required'));
  }
});

chatNS.on('connection', (socket) => { /* chat users only */ });
gameNS.on('connection', (socket) => { /* game users only */ });
adminNS.on('connection', (socket) => { /* admins only    */ });`}</CodeBlock>

      <CodeBlock title="client.js - connecting to a namespace">{`import { io } from 'socket.io-client';

// Connect to specific namespace
const chat  = io('https://example.com/chat');
const admin = io('https://example.com/admin', {
  auth: { token: adminToken },
});

chat.on('message', (data) => console.log(data));`}</CodeBlock>

      <SectionH color="#ec4899">🤔 When to Use Which?</SectionH>
      <CompareTable
        headers={['Scenario', 'Use']}
        rows={[
          ['Need maximum performance / binary protocol', '✅ Raw WebSocket'],
          ['Building a custom protocol or game engine', '✅ Raw WebSocket'],
          ['Standard chat / notification app', '✅ Socket.io - faster to build'],
          ['Need rooms, ACKs, namespaces out of the box', '✅ Socket.io'],
          ['Need to support very old browsers', '✅ Socket.io (polling fallback)'],
          ['Microservices with Redis pub/sub', '✅ Socket.io + socket.io-redis adapter'],
        ]}
      />

      <InfoBox type="success">
        <strong>Rule of thumb:</strong> Start with raw WebSocket to understand the fundamentals (this guide!), then reach for Socket.io when you need to ship faster or need its features. Understanding raw WS makes you a much better Socket.io developer too.
      </InfoBox>
    </div>
  )
}
