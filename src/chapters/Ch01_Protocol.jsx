import { useState } from 'react'
import { CodeBlock, InfoBox, CompareTable, SectionH } from '../components/UI.jsx'

const FRAME_PARTS = [
  {
    label: 'FIN bit',
    bits: '1',
    desc: '1 = this is the final fragment of the message. Used for message fragmentation.',
    textClass: 'text-green',
    activeBg: 'bg-green/20',
    activeBorder: 'border-green',
    panelBg: 'bg-green/10',
    panelBorder: 'border-green/35',
  },
  {
    label: 'RSV1-3',
    bits: '000',
    desc: 'Reserved bits - used by WebSocket extensions (e.g. permessage-deflate compression). Usually 000.',
    textClass: 'text-muted',
    activeBg: 'bg-muted/20',
    activeBorder: 'border-muted',
    panelBg: 'bg-muted/10',
    panelBorder: 'border-muted/35',
  },
  {
    label: 'Opcode',
    bits: '0001',
    desc: 'Type of frame: 0x0=continuation, 0x1=text, 0x2=binary, 0x8=close, 0x9=ping, 0xA=pong',
    textClass: 'text-cyan',
    activeBg: 'bg-cyan/20',
    activeBorder: 'border-cyan',
    panelBg: 'bg-cyan/10',
    panelBorder: 'border-cyan/35',
  },
  {
    label: 'MASK bit',
    bits: '1',
    desc: 'Client->Server messages MUST always be masked. Server->Client messages are NOT masked.',
    textClass: 'text-violet',
    activeBg: 'bg-violet/20',
    activeBorder: 'border-violet',
    panelBg: 'bg-violet/10',
    panelBorder: 'border-violet/35',
  },
  {
    label: 'Payload len',
    bits: '7 bit',
    desc: '0-125 = actual length. 126 = next 2 bytes hold the real length. 127 = next 8 bytes hold it.',
    textClass: 'text-amber',
    activeBg: 'bg-amber/20',
    activeBorder: 'border-amber',
    panelBg: 'bg-amber/10',
    panelBorder: 'border-amber/35',
  },
  {
    label: 'Masking key',
    bits: '32 bit',
    desc: "4-byte XOR key used to mask payload bytes. Each payload byte is XOR'd with key[i % 4].",
    textClass: 'text-rose',
    activeBg: 'bg-rose/20',
    activeBorder: 'border-rose',
    panelBg: 'bg-rose/10',
    panelBorder: 'border-rose/35',
  },
  {
    label: 'Payload data',
    bits: '...data...',
    desc: 'The actual message bytes. If masked, each byte = payload[i] XOR maskingKey[i % 4].',
    textClass: 'text-orange',
    activeBg: 'bg-orange/20',
    activeBorder: 'border-orange',
    panelBg: 'bg-orange/10',
    panelBorder: 'border-orange/35',
  },
]

export default function Ch01_Protocol() {
  const [selected, setSelected] = useState(0)
  const selectedPart = FRAME_PARTS[selected]

  return (
    <div className="animate-slide-in">
      <p className="text-[14.5px] leading-[1.85] text-slate-400">
        WebSocket is defined in <strong className="text-text">RFC 6455</strong> (2011). Unlike HTTP which sends data as plain text headers and body,
        WebSocket communicates through compact <em>frames</em> - binary packets with a precise bit-level structure.
        Understanding frames helps you debug at the wire level and understand what your browser is actually sending.
      </p>

      <SectionH color="#06b6d4">🔬 Anatomy of a WebSocket Frame</SectionH>
      <p className="mb-3 text-[13px] text-muted">Click each segment to explore what it does:</p>

      <div className="flex flex-wrap gap-1.5">
        {FRAME_PARTS.map((f, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`min-w-[70px] rounded-[7px] border px-3 py-2 text-left transition-all ${
              selected === i ? `${f.activeBg} ${f.activeBorder}` : 'border-border bg-card '
            }`}
          >
            <div className="mb-[3px] font-mono text-[9.5px] text-muted">{f.label}</div>
            <div className={`font-mono text-[13px] font-bold ${f.textClass}`}>{f.bits}</div>
          </button>
        ))}
      </div>

      <div className={`mt-2.5 rounded-lg border px-[14px] py-[10px] ${selectedPart.panelBg} ${selectedPart.panelBorder}`}>
        <span className={`font-mono text-xs font-bold ${selectedPart.textClass}`}>
          {selectedPart.label}:{' '}
        </span>
        <span className="text-[13.5px] text-slate-400">{selectedPart.desc}</span>
      </div>

      <SectionH color="#06b6d4">🤝 The HTTP Upgrade Handshake</SectionH>
      <p className="mb-1 text-[13.5px] leading-[1.8] text-slate-400">
        Every WebSocket connection starts as a normal HTTP/1.1 request with special headers asking to "upgrade" the protocol:
      </p>

      <CodeBlock title="Step 1 - Client sends HTTP Upgrade request">
        {
          `GET /chat HTTP/1.1
          Host: server.example.com
          Upgrade: websocket
          Connection: Upgrade
          Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==   <- random base64 nonce (16 bytes)
          Sec-WebSocket-Version: 13`
        }
      </CodeBlock>

      <CodeBlock title="Step 2 - Server responds with 101 Switching Protocols">
        {
          `HTTP/1.1 101 Switching Protocols
          Upgrade: websocket
          Connection: Upgrade
          Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
            <- SHA-1( Sec-WebSocket-Key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11" ) -> base64
              This proves the server actually understands WebSocket protocol`
        }
      </CodeBlock>

      <InfoBox type="info">
        After the 101 response, the TCP connection is <strong>repurposed</strong>. The HTTP handshake is over - both sides now speak WebSocket frames directly over the same socket. No more HTTP.
      </InfoBox>

      <SectionH color="#06b6d4">📦 Frame Opcodes - All Types</SectionH>

      <CompareTable
        headers={['Opcode', 'Name', 'Description']}
        rows={[
          ['0x0', 'Continuation', 'A fragment continuing a previous fragmented message'],
          ['0x1', 'Text', 'UTF-8 encoded text data (most common)'],
          ['0x2', 'Binary', 'Raw binary data - images, files, audio, etc.'],
          ['0x8', 'Close', 'Initiates graceful connection teardown'],
          ['0x9', 'Ping', 'Heartbeat request - peer MUST reply with Pong'],
          ['0xA', 'Pong', 'Heartbeat reply to a Ping frame'],
        ]}
      />

      <SectionH color="#06b6d4">🔀 Message Fragmentation</SectionH>
      <p className="mb-1 text-[13.5px] leading-[1.8] text-slate-400">
        Large messages can be split into multiple frames. The FIN bit marks the final fragment:
      </p>
      <CodeBlock>
        {
          `// One logical message split into 3 frames on the wire:
            Frame 1: FIN=0, opcode=0x1 (text), payload="Hello, "
            Frame 2: FIN=0, opcode=0x0 (continuation), payload="this is "
            Frame 3: FIN=1, opcode=0x0 (continuation), payload="fragmented!"

          // Receiver reassembles: "Hello, this is fragmented!"`
        }
      </CodeBlock>

      <InfoBox type="success">
        In practice, <strong>you never deal with fragmentation directly</strong> - the browser and ws library handle it transparently. But knowing it exists helps when debugging low-level network traces.
      </InfoBox>
    </div>
  )
}