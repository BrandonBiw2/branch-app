import React from 'react'
import { clsx } from 'clsx'

// ─── Chip selector ────────────────────────────────────────────────────────────
interface ChipSelectorProps {
  options: readonly string[]
  selected: string[]
  onChange: (selected: string[]) => void
  multi?: boolean
}

export function ChipSelector({ options, selected, onChange, multi = true }: ChipSelectorProps) {
  const toggle = (opt: string) => {
    if (!multi) {
      onChange(selected.includes(opt) ? [] : [opt])
      return
    }
    if (selected.includes(opt)) {
      onChange(selected.filter((s) => s !== opt))
    } else {
      onChange([...selected, opt])
    }
  }

  return (
    <div className="chip-grid">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          className={clsx('chip', selected.includes(opt) && 'selected')}
          onClick={() => toggle(opt)}
          aria-pressed={selected.includes(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

// ─── Enrollment status badge ──────────────────────────────────────────────────
export function EnrollmentBadge({ status }: { status: string }) {
  const labels: Record<string, string> = {
    accepting: 'Accepting Applications',
    waitlist: 'Waitlist',
    closed: 'Closed',
    unknown: 'Status Unknown',
  }
  return (
    <span className={clsx('badge', `status-${status}`)}>
      {labels[status] ?? status}
    </span>
  )
}

// ─── Listing type badge ───────────────────────────────────────────────────────
export function ListingTypeBadge({ type }: { type: string }) {
  if (type === 'real') return null
  return (
    <span className={clsx('badge', type === 'sample' ? 'badge-sample' : 'badge-demo')}>
      {type === 'sample' ? '⚠ Sample listing' : '🔧 Demo listing'}
    </span>
  )
}

// ─── Loading spinner ──────────────────────────────────────────────────────────
export function Spinner({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ animation: 'spin 0.8s linear infinite' }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <circle cx="12" cy="12" r="9" strokeOpacity="0.25" />
      <path d="M12 3a9 9 0 0 1 9 9" strokeLinecap="round" />
    </svg>
  )
}

// ─── Empty state ──────────────────────────────────────────────────────────────
export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon?: React.ReactNode
  title: string
  body?: string
  action?: React.ReactNode
}) {
  return (
    <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--gray-500)' }}>
      {icon && <div style={{ marginBottom: '0.75rem', opacity: 0.5 }}>{icon}</div>}
      <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--gray-700)', marginBottom: '0.4rem' }}>{title}</p>
      {body && <p style={{ fontSize: '0.875rem', maxWidth: 320, margin: '0 auto 1rem' }}>{body}</p>}
      {action}
    </div>
  )
}

// ─── Section header ───────────────────────────────────────────────────────────
export function SectionHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
      <h2 className="section-title" style={{ marginBottom: 0 }}>{title}</h2>
      {action}
    </div>
  )
}

// ─── Info row ─────────────────────────────────────────────────────────────────
export function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontSize: '0.9rem' }}>
      <span style={{ color: 'var(--gray-400)', flexShrink: 0, marginTop: 2 }}>{icon}</span>
      <div>
        <span style={{ color: 'var(--gray-500)', fontSize: '0.78rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</span>
        <p style={{ color: 'var(--gray-800)', marginTop: 1 }}>{value}</p>
      </div>
    </div>
  )
}

// ─── Confirm dialog ───────────────────────────────────────────────────────────
export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  onConfirm,
  onCancel,
  dangerous,
}: {
  open: boolean
  title: string
  body: string
  confirmLabel?: string
  onConfirm: () => void
  onCancel: () => void
  dangerous?: boolean
}) {
  if (!open) return null
  return (
    <div
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
        zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
      }}
      onClick={onCancel}
    >
      <div
        className="card"
        style={{ maxWidth: 420, width: '100%' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="card-body">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{title}</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', marginBottom: '1.25rem' }}>{body}</p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
            <button className="btn btn-ghost btn-sm" onClick={onCancel}>Cancel</button>
            <button
              className={clsx('btn btn-sm', dangerous ? 'btn-primary' : 'btn-navy')}
              style={dangerous ? { background: 'var(--red)' } : {}}
              onClick={onConfirm}
            >
              {confirmLabel ?? 'Confirm'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
