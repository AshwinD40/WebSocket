import Ch01 from './Ch01_Protocol.jsx'
import Ch02 from './Ch02_Server.jsx'
import Ch03 from './Ch03_Broadcasting.jsx'
import Ch04 from './Ch04_Rooms.jsx'
import Ch05 from './Ch05_Reconnection.jsx'
import Ch06 from './Ch06_Heartbeat.jsx'
import Ch07 from './Ch07_Comparison.jsx'
import Ch08 from './Ch08_Security.jsx'
import Ch09 from './Ch09_SocketIO.jsx'

export const CHAPTERS = [
  {
    slug:      'protocol',
    icon:      '🔬',
    title:     'Protocol Deep Dive',
    sub:       'Frames, opcodes, handshake',
    color:     '#06b6d4',
    component: Ch01,
    readTime:  '8 min',
    tags:      ['RFC 6455', 'frames', 'handshake'],
  },
  {
    slug:      'server-setup',
    icon:      '🖥️',
    title:     'Server Setup',
    sub:       'Node.js ws library, Express',
    color:     '#22c55e',
    component: Ch02,
    readTime:  '7 min',
    tags:      ['Node.js', 'ws', 'Express'],
  },
  {
    slug:      'broadcasting',
    icon:      '📢',
    title:     'Broadcasting',
    sub:       'Broadcast, unicast, exclude',
    color:     '#f59e0b',
    component: Ch03,
    readTime:  '6 min',
    tags:      ['broadcast', 'unicast', 'rooms'],
  },
  {
    slug:      'rooms',
    icon:      '🏠',
    title:     'Rooms',
    sub:       'Group clients, architecture',
    color:     '#8b5cf6',
    component: Ch04,
    readTime:  '7 min',
    tags:      ['rooms', 'groups', 'Map', 'Set'],
  },
  {
    slug:      'reconnection',
    icon:      '🔄',
    title:     'Reconnection Logic',
    sub:       'Exponential backoff, retries',
    color:     '#f43f5e',
    component: Ch05,
    readTime:  '6 min',
    tags:      ['backoff', 'retry', 'resilience'],
  },
  {
    slug:      'heartbeat',
    icon:      '💓',
    title:     'Heartbeat / Ping-Pong',
    sub:       'Zombie detection, keep-alive',
    color:     '#3b82f6',
    component: Ch06,
    readTime:  '5 min',
    tags:      ['ping', 'pong', 'zombie'],
  },
  {
    slug:      'comparison',
    icon:      '⚖️',
    title:     'WS vs SSE vs Polling',
    sub:       'When to use what',
    color:     '#f97316',
    component: Ch07,
    readTime:  '6 min',
    tags:      ['SSE', 'polling', 'decision'],
  },
  {
    slug:      'security',
    icon:      '🔐',
    title:     'Security',
    sub:       'TLS, auth, rate limiting',
    color:     '#f43f5e',
    component: Ch08,
    readTime:  '9 min',
    tags:      ['TLS', 'JWT', 'CSRF', 'rate-limit'],
  },
  {
    slug:      'socketio',
    icon:      '🚀',
    title:     'Socket.io',
    sub:       'Rooms, namespaces, ACK',
    color:     '#ec4899',
    component: Ch09,
    readTime:  '7 min',
    tags:      ['socket.io', 'rooms', 'namespaces'],
  },
]
