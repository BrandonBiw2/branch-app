import React from 'react'
import { Link } from 'react-router-dom'
import { clsx } from 'clsx'
import type { ProgramMatch } from '../types'
import { useAppStore, useActiveProfile } from '../store/appStore'
import { Bookmark, BookmarkCheck, ExternalLink, ArrowRight } from 'lucide-react'

interface ProgramCardProps {
  match: ProgramMatch
  showReasons?: boolean
  compact?: boolean
  distanceMiles?: number
  distancePrecise?: boolean
}

function EnrollmentBadge({ status }: { status: string }) {
  const labels: Record<string, string> = {
    accepting: 'Accepting',
    waitlist: 'Waitlist',
    closed: 'Closed',
    unknown: 'Status unknown',
  }
  const cls: Record<string, string> = {
    accepting: 'badge-green',
    waitlist: 'badge-yellow',
    closed: 'badge-red',
    unknown: 'badge-gray',
  }
  return <span className={clsx('badge', cls[status] ?? 'badge-gray')}>{labels[status] ?? status}</span>
}

export function ProgramCard({ match, showReasons = true, compact = false, distanceMiles, distancePrecise }: ProgramCardProps) {
  const { program, organization, reasons, warnings } = match
  const activeProfile = useActiveProfile()
  const { saveProgram, unsaveProgram, activeProfileId } = useAppStore()

  const isSaved = activeProfile?.savedProgramIds.includes(program.id) ?? false

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!activeProfileId) return
    if (isSaved) unsaveProgram(activeProfileId, program.id)
    else saveProgram(activeProfileId, program.id)
  }

  const isSample = program.listingType === 'sample' || program.listingType === 'demo'

  return (
    <div className="program-card">
      {/* Content */}
      <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {/* Header row: org name + save button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
          <div className="program-card-org">{organization.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
            {isSample && (
              <span className="badge badge-sample" style={{ fontSize: '0.68rem' }}>
                {program.listingType === 'demo' ? 'Demo' : 'Sample'}
              </span>
            )}
            {program.enrollmentStatus !== 'unknown' && (
              <EnrollmentBadge status={program.enrollmentStatus} />
            )}
            <button
              onClick={handleSave}
              style={{
                color: isSaved ? 'var(--cobalt)' : 'var(--gray-400)',
                background: 'none', border: 'none', cursor: activeProfileId ? 'pointer' : 'not-allowed',
                padding: '0.1rem', lineHeight: 1,
              }}
              aria-label={isSaved ? 'Remove from saved' : 'Save program'}
              title={activeProfileId ? (isSaved ? 'Remove from saved' : 'Save') : 'Sign in to save'}
            >
              {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            </button>
          </div>
        </div>

        {/* Program name */}
        <div className="program-card-name">{program.name}</div>

        {/* Description (compact mode skips it) */}
        {!compact && (
          <p className="program-card-desc">{program.shortDescription}</p>
        )}

        {/* Meta badges */}
        <div className="program-card-meta" style={{ marginTop: '0.25rem' }}>
          {program.cost === 'free' && <span className="badge badge-green">Free</span>}
          {program.stipendAvailable && <span className="badge badge-accent">Stipend</span>}
          {program.region === 'champaign-urbana' && (
            <span className="badge" style={{ background: 'var(--orange-pale)', color: 'var(--orange)' }}>Champaign–Urbana</span>
          )}
          {distanceMiles !== undefined && (
            <span
              title={distancePrecise ? `${distanceMiles.toFixed(2)} mi straight-line` : 'Approximate — citywide program'}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.2rem',
                fontSize: '0.72rem', fontWeight: 600,
                color: distancePrecise ? 'var(--gray-600)' : 'var(--gray-400)',
                background: 'var(--gray-100)',
                padding: '0.15rem 0.55rem', borderRadius: 'var(--radius-full)',
              }}
            >
              {distancePrecise ? '📍' : '~'}{' '}
              {distanceMiles < 0.1 ? '< 0.1 mi' : distanceMiles < 10 ? `${distanceMiles.toFixed(1)} mi` : `${Math.round(distanceMiles)} mi`}
              {!distancePrecise && <span style={{ fontSize: '0.65rem', opacity: 0.7 }}>approx</span>}
            </span>
          )}
        </div>

        {/* Match reasons */}
        {showReasons && reasons.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.25rem' }}>
            {reasons.slice(0, 2).map((r, i) => (
              <span key={i} className="badge badge-dark" style={{ fontSize: '0.7rem' }}>✓ {r.label}</span>
            ))}
          </div>
        )}

        {/* Warnings */}
        {showReasons && warnings.length > 0 && !compact && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
            {warnings.slice(0, 1).map((w, i) => (
              <span key={i} className="badge badge-yellow" style={{ fontSize: '0.7rem' }}>⚠ {w.label}</span>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="program-card-actions">
        <Link
          to={`/program/${program.id}`}
          className="btn btn-dark btn-sm btn-pill"
          style={{ flex: 1, justifyContent: 'center' }}
        >
          View details <ArrowRight size={13} />
        </Link>
        {program.officialApplicationUrl && program.officialApplicationUrl !== '#demo' && (
          <a
            href={program.officialApplicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm btn-pill"
            onClick={e => e.stopPropagation()}
          >
            <ExternalLink size={13} /> Official site
          </a>
        )}
      </div>
    </div>
  )
}
