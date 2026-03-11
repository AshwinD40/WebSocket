import { useState } from 'react'

const withAlpha = (color, hexAlpha, mixAlpha) => {
  if (typeof color === 'string' && color.startsWith('var(')) {
    return `color-mix(in srgb, ${color} ${mixAlpha}%, transparent)`
  }
  return `${color}${hexAlpha}`
}

export function CodeBlock({ children, title }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    const text = typeof children === 'string' ? children : ''
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="my-3 overflow-hidden rounded-[10px] border border-border">
      <div className="flex items-center justify-between gap-2.5 border-b border-border bg-surface px-3 py-1.5">
        <div className="flex min-w-0 items-center gap-2 overflow-hidden">
          <div className="flex shrink-0 gap-[5px]">
            <span className="block h-[10px] w-[10px] rounded-full bg-[#ff5f57]" />
            <span className="block h-[10px] w-[10px] rounded-full bg-[#febc2e]" />
            <span className="block h-[10px] w-[10px] rounded-full bg-[#28c840]" />
          </div>
          {title && (
            <span className="truncate font-mono text-[11px] text-muted">
              {title}
            </span>
          )}
        </div>
        <button
          onClick={copy}
          className={`shrink-0 rounded-[5px] border border-border px-[9px] py-[2px] font-mono text-[10px] transition-colors ${
            copied ? 'text-green' : 'text-muted'
          }`}
        >
          {copied ? '✓ copied' : 'copy'}
        </button>
      </div>
      <pre
        className="m-0 overflow-x-auto bg-surface px-[18px] py-4 font-mono text-[12.5px] leading-[1.9] text-[#c9d1d9]"
        style={{ WebkitOverflowScrolling: 'touch', tabSize: 2 }}
      >
        <code className="block min-w-max">{children}</code>
      </pre>
    </div>
  )
}

const INFO = {
  info: { bg: '#06b6d410', border: '#06b6d435', icon: '💡', label: 'NOTE', color: '#06b6d4' },
  warn: { bg: '#f59e0b10', border: '#f59e0b35', icon: '⚠️', label: 'WARNING', color: '#f59e0b' },
  danger: { bg: '#f43f5e10', border: '#f43f5e35', icon: '🚨', label: 'DANGER', color: '#f43f5e' },
  success: { bg: '#22c55e10', border: '#22c55e35', icon: '✅', label: 'TIP', color: '#22c55e' },
}

export function InfoBox({ type = 'info', children }) {
  const s = INFO[type]
  return (
    <div
      className="my-[14px] flex items-start gap-2.5 rounded-[9px] border px-[14px] py-[11px]"
      style={{ background: s.bg, borderColor: s.border }}
    >
      <span className="mt-px shrink-0 text-[15px]">{s.icon}</span>
      <div className="min-w-0 flex-1">
        <span
          className="mr-2 font-mono text-[10px] font-bold tracking-[1px]"
          style={{ color: s.color }}
        >
          {s.label}
        </span>
        <span className="text-[13.5px] leading-[1.65] text-slate-400">{children}</span>
      </div>
    </div>
  )
}

export function CompareTable({ headers, rows }) {
  return (
    <div
      className="my-[14px] overflow-x-auto rounded-[9px] border border-border"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      <table className="w-full min-w-[420px] border-collapse font-mono text-[12.5px]">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                className="whitespace-nowrap border-b border-border bg-surface px-[13px] py-[9px] text-left text-[10.5px] font-semibold uppercase tracking-[0.8px] text-muted"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i < rows.length - 1 ? 'border-b border-border' : ''}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-[13px] py-[9px] align-top text-[12.5px] ${j === 0 ? 'text-text' : 'text-muted'}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Badge({ children, color = '#06b6d4' }) {
  return (
    <span
      className="rounded-full border px-[10px] py-[2px] font-mono text-[11px] font-semibold tracking-[0.4px]"
      style={{
        background: withAlpha(color, '18', 15),
        borderColor: withAlpha(color, '40', 25),
        color,
      }}
    >
      {children}
    </span>
  )
}

export function SectionH({ children, color = '#06b6d4' }) {
  return (
    <h3
      className="mb-2.5 mt-7 flex flex-wrap items-center gap-2 font-mono text-[13.5px] font-bold"
      style={{ color }}
    >
      {children}
    </h3>
  )
}
