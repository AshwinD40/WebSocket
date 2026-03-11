import { useState } from 'react'
import { CodeBlock, InfoBox, SectionH } from '../components/UI.jsx'

const ROOMS_DATA = {
  '🎮 Gaming': ['Alice', 'Bob'],
  '💼 Work': ['Carol', 'Dave', 'Eve'],
  '🎵 Music': ['Frank'],
  '📚 Study': ['Grace', 'Henry'],
}

export function Ch04_Rooms() {
  const [joined, setJoined] = useState(null)
  const [msgs, setMsgs] = useState([])
  const [input, setInput] = useState('')

  const send = () => {
    if (!input.trim() || !joined) return
    setMsgs(m => [...m.slice(-5), { room: joined, text: input, t: new Date().toLocaleTimeString() }])
    setInput('')
  }

  const roomMessages = joined ? msgs.filter(m => m.room === joined) : []

  return (
    <div className="animate-slide-in">
      <p className="text-[14.5px] leading-[1.85] text-slate-400">
        Rooms let you group clients so messages only go to people in that group. The <code className="font-mono text-violet">ws</code> library has no built-in rooms -
        you implement them yourself using a <code className="font-mono text-cyan">Map</code> of <code className="font-mono text-cyan">Set</code>s.
      </p>

      <SectionH color="#8b5cf6">🏗️ Room Data Structure</SectionH>
      <CodeBlock>
        {
          `// rooms = Map< roomName: string, clients: Set<WebSocket> >
          const rooms = new Map();

          // Helper: join a room
          function joinRoom(ws, roomName) {
            if (!rooms.has(roomName)) rooms.set(roomName, new Set());
            rooms.get(roomName).add(ws);
            ws.currentRooms = ws.currentRooms || new Set();
            ws.currentRooms.add(roomName);
          }

          // Helper: leave a room
          function leaveRoom(ws, roomName) {
            rooms.get(roomName)?.delete(ws);
            ws.currentRooms?.delete(roomName);
            // Clean up empty rooms
            if (rooms.get(roomName)?.size === 0) rooms.delete(roomName);
          }

          // Helper: broadcast to a room (excluding the sender)
          function toRoom(roomName, data, excludeWs = null) {
            const room = rooms.get(roomName);
            if (!room) return;
            room.forEach((client) => {
              if (client !== excludeWs && client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify(data));
              }
            });
          }

          // Message handler
          ws.on('message', (raw) => {
            const { type, room, text } = JSON.parse(raw);

            if (type === 'join')    { joinRoom(ws, room); }
            if (type === 'leave')   { leaveRoom(ws, room); }
            if (type === 'message') { toRoom(room, { text, from: ws.clientId }, ws); }
          });

          // On disconnect - leave all rooms
          ws.on('close', () => {
            ws.currentRooms?.forEach(room => leaveRoom(ws, room));
          });`
        }
      </CodeBlock>

      <SectionH color="#8b5cf6">🎮 Room Demo - Click to Join</SectionH>
      <div className="mt-2 rounded-[10px] border border-border bg-surface p-[14px]">
        <div className="mb-3 flex flex-wrap gap-2">
          {Object.entries(ROOMS_DATA).map(([name, members]) => {
            const active = joined === name
            return (
              <button
                key={name}
                onClick={() => setJoined(name)}
                className={`rounded-lg border px-[14px] py-2.5 text-left transition-all ${
                  active ? 'border-violet bg-violet/20' : 'border-border bg-card'
                }`}
              >
                <div className={`text-[13px] ${active ? 'font-bold text-violet' : 'font-normal text-text'}`}>{name}</div>
                <div className="mt-0.5 text-[11px] text-muted">{members.length} members</div>
              </button>
            )
          })}
        </div>

        {joined ? (
          <>
            <div className="mb-2 min-h-[70px] rounded-lg bg-card p-2.5 font-mono text-xs">
              <div className="mb-1.5 text-[10px] text-violet">
                📍 {joined} · members: {ROOMS_DATA[joined].join(', ')}
              </div>

              {roomMessages.map((m, i) => (
                <div key={i} className="leading-[1.8] text-text">
                  <span className="text-muted">[{m.t}]</span>{' '}
                  <span className="text-green">You</span>: {m.text}
                </div>
              ))}

              {roomMessages.length === 0 && (
                <div className="text-dim">No messages yet. Say hello!</div>
              )}
            </div>

            <div className="flex gap-1.5">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder={`Message ${joined}...`}
                className="flex-1 rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-xs text-text outline-none"
              />
              <button
                onClick={send}
                className="rounded-md bg-violet px-[14px] py-1.5 text-xs font-bold text-white"
              >
                Send
              </button>
            </div>
          </>
        ) : (
          <div className="p-4 text-center text-xs text-dim">↑ Click a room to join it</div>
        )}
      </div>

      <InfoBox type="success">
        Want rooms with zero boilerplate? <strong>Socket.io</strong> gives you <code className="font-mono">socket.join('room')</code> and <code className="font-mono">io.to('room').emit()</code> built-in. See Chapter 9.
      </InfoBox>
    </div>
  )
}
export default Ch04_Rooms