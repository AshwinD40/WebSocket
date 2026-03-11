# ⚡ WebSocket Guide — Learn Real-Time from Scratch

A complete, interactive learning site for WebSocket — protocol internals to production patterns.
Built with React + Vite. Zero backend required.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open http://localhost:5173 to view it in the browser.

## 📁 Project Structure

```
websocket-guide/
├── index.html                     # Entry HTML
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                   # React entry point
    ├── App.jsx                    # Router setup
    ├── styles/
    │   └── global.css             # CSS variables + global styles
    ├── components/
    │   ├── UI.jsx                 # Shared: CodeBlock, InfoBox, CompareTable, Badge
    │   ├── Sidebar.jsx            # Left navigation sidebar
    │   └── TopBar.jsx             # Header with breadcrumb + progress
    ├── chapters/
    │   ├── index.js               # Chapter metadata + imports
    │   ├── Ch01_Protocol.jsx      # Protocol deep dive, frame anatomy
    │   ├── Ch02_Server.jsx        # Node.js server setup
    │   ├── Ch03_Broadcasting.jsx  # Broadcast / unicast / exclude
    │   ├── Ch04_Rooms.jsx         # Room architecture
    │   ├── Ch05_Reconnection.jsx  # Exponential backoff
    │   ├── Ch06_Heartbeat.jsx     # Ping-pong, zombie detection
    │   ├── Ch07_Comparison.jsx    # WS vs SSE vs Long Polling
    │   ├── Ch08_Security.jsx      # TLS, JWT, rate limiting, validation
    │   └── Ch09_SocketIO.jsx      # Socket.io features + comparison
    └── pages/
        ├── Home.jsx               # Landing page with chapter grid
        └── Learn.jsx              # Chapter reader layout
```

## 📚 Chapters Covered

| # | Chapter | Topics |
|---|---------|--------|
| 1 | Protocol Deep Dive | RFC 6455, frames, opcodes, handshake |
| 2 | Server Setup | ws library, Express integration |
| 3 | Broadcasting | Broadcast, unicast, exclude patterns |
| 4 | Rooms | Map/Set architecture, room lifecycle |
| 5 | Reconnection | Exponential backoff, jitter, production class |
| 6 | Heartbeat | Ping-pong, zombie detection |
| 7 | WS vs SSE vs Polling | Decision guide, pros/cons |
| 8 | Security | TLS, JWT auth, CSRF, rate limiting, validation |
| 9 | Socket.io | Rooms, namespaces, acknowledgements |

## 🌐 Deploying to Vercel / Netlify

```bash
npm run build
# Deploy the /dist folder
```

Or connect your GitHub repo to Vercel for automatic deployments.

## 🛠️ Adding a New Chapter

1. Create `src/chapters/Ch10_YourTopic.jsx`
2. Add metadata to `src/chapters/index.js`
3. That's it — sidebar, routing, and nav all update automatically

## License

MIT — free to use, share, and build upon.
