import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Clock, ClipboardList, Trash2, Plus, X, ChevronDown, ChevronUp } from 'lucide-react'
import { useAppStore, useActiveProfile, type ProgramInterestStatus } from '../store/appStore'
import { getProgramById, getOrganizationById } from '../data/programs'
import { EmptyState } from '../components/ui'

const STATUS_OPTIONS: { value: ProgramInterestStatus; label: string; color: string }[] = [
  { value: 'interested',           label: '⭐ Interested',          color: '#1a56db' },
  { value: 'want-to-apply',        label: '📝 Want to apply',       color: '#7c3aed' },
  { value: 'planning-to-contact',  label: '📞 Planning to contact', color: '#d97706' },
  { value: 'applied',              label: '✓ Applied',              color: '#059669' },
  { value: 'participating',        label: '🏃 Participating',        color: '#16a34a' },
  { value: 'no-longer-interested', label: '✕ No longer interested', color: '#6b7280' },
]

const DEFAULT_CHECKLIST = [
  'Review eligibility requirements',
  'Confirm schedule and location',
  'Check cost or financial assistance',
  'Contact the organization',
  'Prepare required materials',
  'Complete the official application',
  'Follow up after applying',
]

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  const hrs = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

// ─── Tracking card for a single program ──────────────────────────────────────
function TrackingCard({ profileId, programId }: { profileId: string; programId: string }) {
  const { trackingByProfile, setTrackingStatus, updateTracking, toggleChecklistItem, addChecklistItem, removeChecklistItem, addChecklistItem: _addItem } = useAppStore()
  const tracking = trackingByProfile[profileId]?.[programId]
  const [expanded, setExpanded] = useState(false)
  const [newItemLabel, setNewItemLabel] = useState('')
  const [noteText, setNoteText] = useState(tracking?.note ?? '')
  const [noteEditing, setNoteEditing] = useState(false)

  const program = getProgramById(programId)
  const org = program ? getOrganizationById(program.organizationId) : null
  if (!program || !org) return null

  const checklist = tracking?.checklist ?? []
  const done = checklist.filter(i => i.checked).length

  const ensureDefaultChecklist = () => {
    if (checklist.length > 0) return
    DEFAULT_CHECKLIST.forEach(label => addChecklistItem(profileId, programId, label))
  }

  const statusConfig = STATUS_OPTIONS.find(s => s.value === tracking?.status)

  return (
    <div className="card card-body" style={{ marginBottom: '0.75rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--cobalt)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {org.name}
          </div>
          <Link to={`/program/${program.id}`} style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--ink)', textDecoration: 'none' }}>
            {program.name}
          </Link>
        </div>
        <button
          onClick={() => setExpanded(e => !e)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)', padding: '0.25rem' }}
          aria-label={expanded ? 'Collapse' : 'Expand'}
        >
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {/* Status selector */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
        {STATUS_OPTIONS.map(opt => (
          <button
            key={opt.value}
            onClick={() => setTrackingStatus(profileId, programId, tracking?.status === opt.value ? undefined : opt.value)}
            style={{
              padding: '0.2rem 0.65rem', borderRadius: 'var(--radius-full)',
              fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
              background: tracking?.status === opt.value ? opt.color : 'var(--gray-100)',
              color: tracking?.status === opt.value ? 'white' : 'var(--gray-600)',
              border: `1.5px solid ${tracking?.status === opt.value ? opt.color : 'var(--gray-200)'}`,
              transition: 'all 120ms',
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {tracking?.statusUpdatedAt && (
        <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginBottom: '0.5rem' }}>
          Status updated {relativeTime(tracking.statusUpdatedAt)}
        </div>
      )}

      {/* Checklist progress bar */}
      {checklist.length > 0 && (
        <div style={{ marginBottom: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--gray-500)', marginBottom: '0.2rem' }}>
            <span>Checklist</span>
            <span>{done} of {checklist.length} steps</span>
          </div>
          <div style={{ height: 4, background: 'var(--gray-100)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${checklist.length > 0 ? (done / checklist.length) * 100 : 0}%`, background: 'var(--cobalt)', transition: 'width 300ms', borderRadius: 999 }} />
          </div>
        </div>
      )}

      {/* Expanded details */}
      {expanded && (
        <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {/* Checklist */}
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--gray-600)', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Steps</span>
              {checklist.length === 0 && (
                <button
                  onClick={ensureDefaultChecklist}
                  className="btn btn-xs btn-outline"
                  style={{ fontSize: '0.72rem', padding: '0.15rem 0.5rem' }}
                >
                  Add default steps
                </button>
              )}
            </div>
            {checklist.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.3rem 0', borderBottom: '1px solid var(--gray-100)' }}>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => toggleChecklistItem(profileId, programId, item.id)}
                  style={{ accentColor: 'var(--cobalt)', width: 16, height: 16, flexShrink: 0, cursor: 'pointer' }}
                />
                <span style={{
                  flex: 1, fontSize: '0.875rem',
                  color: item.checked ? 'var(--gray-400)' : 'var(--gray-700)',
                  textDecoration: item.checked ? 'line-through' : 'none',
                }}>
                  {item.label}
                </span>
                {item.completedAt && (
                  <span style={{ fontSize: '0.68rem', color: 'var(--gray-400)' }}>{relativeTime(item.completedAt)}</span>
                )}
                <button
                  onClick={() => removeChecklistItem(profileId, programId, item.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-300)', padding: '0.1rem' }}
                  aria-label="Remove step"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            {/* Add item */}
            <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.5rem' }}>
              <input
                className="form-input"
                style={{ flex: 1, fontSize: '0.82rem', padding: '0.3rem 0.6rem' }}
                placeholder="Add a step…"
                value={newItemLabel}
                onChange={e => setNewItemLabel(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && newItemLabel.trim()) {
                    addChecklistItem(profileId, programId, newItemLabel.trim())
                    setNewItemLabel('')
                  }
                }}
              />
              <button
                className="btn btn-sm btn-outline"
                onClick={() => { if (newItemLabel.trim()) { addChecklistItem(profileId, programId, newItemLabel.trim()); setNewItemLabel('') } }}
                disabled={!newItemLabel.trim()}
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Note */}
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--gray-600)', marginBottom: '0.35rem' }}>Private note</div>
            {noteEditing ? (
              <div>
                <textarea
                  className="form-input"
                  rows={3}
                  style={{ width: '100%', fontSize: '0.85rem', resize: 'vertical' }}
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  placeholder="Add notes for yourself…"
                />
                <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.4rem' }}>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => { updateTracking(profileId, programId, { note: noteText }); setNoteEditing(false) }}
                  >
                    Save note
                  </button>
                  <button className="btn btn-sm btn-ghost" onClick={() => setNoteEditing(false)}>Cancel</button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => setNoteEditing(true)}
                style={{
                  minHeight: 36, padding: '0.4rem 0.6rem',
                  background: 'var(--gray-50)', borderRadius: 'var(--radius)',
                  border: '1px solid var(--gray-200)', cursor: 'pointer',
                  fontSize: '0.85rem', color: tracking?.note ? 'var(--gray-700)' : 'var(--gray-400)',
                }}
              >
                {tracking?.note || 'Click to add a note…'}
              </div>
            )}
            <p style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginTop: '0.3rem' }}>
              Notes are stored only on this device and are not shared with organizations.
            </p>
          </div>

          {/* Official next step */}
          {program.officialApplicationUrl && program.officialApplicationUrl !== '#demo' && (
            <a href={program.officialApplicationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary" style={{ alignSelf: 'flex-start' }}>
              Official application →
            </a>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function OpportunitiesPage() {
  const activeProfile = useActiveProfile()
  const { activeProfileId, recentlyViewedByProfile, clearRecentlyViewed, trackingByProfile } = useAppStore()
  const [activeTab, setActiveTab] = useState<'tracked' | 'recent'>('tracked')

  if (!activeProfileId || !activeProfile) {
    return (
      <div className="page container">
        <div className="page-header" style={{ marginBottom: '1.25rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>My Opportunities</h1>
        </div>
        <EmptyState
          icon={<ClipboardList size={40} />}
          title="Create a profile first"
          body="Complete onboarding to track your opportunities and viewing history."
          action={<Link to="/onboarding" className="btn btn-primary btn-sm">Get started</Link>}
        />
      </div>
    )
  }

  const recentlyViewed = recentlyViewedByProfile[activeProfileId] ?? []
  const profileTracking = trackingByProfile[activeProfileId] ?? {}

  // Programs with any tracking status
  const trackedProgramIds = Object.keys(profileTracking).filter(id => {
    const t = profileTracking[id]
    return t?.status || (t?.checklist?.length ?? 0) > 0 || t?.note
  })

  // Overview counts
  const wantToApply = trackedProgramIds.filter(id => profileTracking[id]?.status === 'want-to-apply').length
  const applied = trackedProgramIds.filter(id => profileTracking[id]?.status === 'applied').length
  const participating = trackedProgramIds.filter(id => profileTracking[id]?.status === 'participating').length

  return (
    <div className="page">
      <div className="page-header" style={{ marginBottom: '1.25rem' }}>
        <div className="container">
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--white)' }}>My Opportunities</h1>
          <p style={{ fontSize: '0.875rem', opacity: 0.75, marginTop: '0.25rem', color: 'rgba(255,255,255,0.72)' }}>
            {activeProfile.preferredName}'s tracker
          </p>
        </div>
      </div>

      <div className="container">
        {/* Overview cards */}
        {trackedProgramIds.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1.25rem' }}>
            {[
              { label: 'Want to apply', count: wantToApply, color: '#7c3aed' },
              { label: 'Applied', count: applied, color: '#059669' },
              { label: 'Participating', count: participating, color: '#16a34a' },
            ].map(({ label, count, color }) => (
              <div key={label} style={{ padding: '0.75rem', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--gray-200)', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color }}>{count}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--gray-500)' }}>{label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid var(--gray-200)', marginBottom: '1.25rem' }}>
          {(['tracked', 'recent'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '0.6rem 1.1rem', fontSize: '0.875rem', fontWeight: 600,
                background: 'none', border: 'none', cursor: 'pointer',
                borderBottom: activeTab === tab ? '2px solid var(--cobalt)' : '2px solid transparent',
                color: activeTab === tab ? 'var(--cobalt)' : 'var(--gray-500)',
                marginBottom: -2, transition: 'all 150ms',
              }}
            >
              {tab === 'tracked' ? (
                <><ClipboardList size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.3rem' }} />Tracked ({trackedProgramIds.length})</>
              ) : (
                <><Clock size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.3rem' }} />Recently viewed ({recentlyViewed.length})</>
              )}
            </button>
          ))}
        </div>

        {/* Tracked tab */}
        {activeTab === 'tracked' && (
          <div>
            {trackedProgramIds.length === 0 ? (
              <EmptyState
                icon={<ClipboardList size={40} />}
                title="No programs tracked yet"
                body="Open any program, save it, and use the Track button to set a status and checklist."
                action={<Link to="/explore" className="btn btn-primary btn-sm">Browse programs</Link>}
              />
            ) : (
              <div>
                {/* Group by status */}
                {STATUS_OPTIONS.map(status => {
                  const ids = trackedProgramIds.filter(id => profileTracking[id]?.status === status.value)
                  if (ids.length === 0) return null
                  return (
                    <div key={status.value} style={{ marginBottom: '1rem' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: status.color, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.5rem' }}>
                        {status.label} ({ids.length})
                      </div>
                      {ids.map(id => <TrackingCard key={id} profileId={activeProfileId} programId={id} />)}
                    </div>
                  )
                })}
                {/* Unstatused (checklist/note only) */}
                {(() => {
                  const unstatused = trackedProgramIds.filter(id => !profileTracking[id]?.status)
                  if (unstatused.length === 0) return null
                  return (
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.5rem' }}>
                        No status set ({unstatused.length})
                      </div>
                      {unstatused.map(id => <TrackingCard key={id} profileId={activeProfileId} programId={id} />)}
                    </div>
                  )
                })()}
              </div>
            )}
          </div>
        )}

        {/* Recently viewed tab */}
        {activeTab === 'recent' && (
          <div>
            {recentlyViewed.length === 0 ? (
              <EmptyState
                icon={<Clock size={40} />}
                title="No recently viewed programs"
                body="Programs you open will appear here so you can easily find them again."
                action={<Link to="/explore" className="btn btn-primary btn-sm">Browse programs</Link>}
              />
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.75rem' }}>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => clearRecentlyViewed(activeProfileId)}
                    style={{ fontSize: '0.78rem', color: 'var(--gray-400)' }}
                  >
                    <Trash2 size={13} /> Clear history
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {recentlyViewed.map(({ programId, viewedAt }) => {
                    const prog = getProgramById(programId)
                    const orgR = prog ? getOrganizationById(prog.organizationId) : null
                    if (!prog || !orgR) return null
                    return (
                      <div key={programId} className="card card-body" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--cobalt)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{orgR.name}</div>
                          <Link to={`/program/${programId}`} style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--ink)', textDecoration: 'none' }}>
                            {prog.name}
                          </Link>
                          <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: '0.1rem' }}>
                            Viewed {relativeTime(viewedAt)}
                            {prog.cost === 'free' && <span style={{ marginLeft: '0.5rem', color: '#16a34a', fontWeight: 600 }}>Free</span>}
                          </div>
                        </div>
                        <Link to={`/program/${programId}`} className="btn btn-sm btn-outline" style={{ flexShrink: 0 }}>
                          View →
                        </Link>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="alert alert-info" style={{ marginTop: '1.5rem', fontSize: '0.8rem' }}>
          <strong>Your data stays on this device.</strong> Status, notes, and checklist progress are stored in your browser. They are not synced across devices and are not shared with organizations.
        </div>
      </div>
    </div>
  )
}
