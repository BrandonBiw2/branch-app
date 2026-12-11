import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ExternalLink, Bookmark,
  BookmarkCheck, AlertTriangle, ArrowLeft, Share2, Printer, ClipboardList,
} from 'lucide-react'
import { getProgramById, getOrganizationById } from '../data/programs'
import { buildMatch, getAlternatives } from '../lib/matching'
import { useAppStore, useActiveProfile } from '../store/appStore'
import { EnrollmentBadge, ListingTypeBadge, SectionHeader } from '../components/ui'
import { ProgramCard } from '../components/ProgramCard'
import { AskFAB } from '../components/AskFAB'
import { clsx } from 'clsx'

type FeedbackSignal = 'interested' | 'too-far' | 'wrong-schedule' | 'already-participated' | 'want-different'

const FEEDBACK_OPTIONS: { signal: FeedbackSignal; label: string }[] = [
  { signal: 'interested', label: '⭐ Interested' },
  { signal: 'too-far', label: '📍 Too far' },
  { signal: 'wrong-schedule', label: '🕐 Wrong schedule' },
  { signal: 'already-participated', label: '✓ Already participated' },
  { signal: 'want-different', label: '↩ Want something different' },
]

// Prewritten inquiry template
function buildInquiryTemplate(programName: string, orgName: string): string {
  return `Hello,\n\nI'm interested in learning more about ${programName} at ${orgName}.\n\nCould you please confirm:\n- Current availability and whether enrollment is open\n- Age or grade eligibility requirements\n- Meeting times and location\n- Any required documents or registration steps\n- Whether there is a cost or any financial assistance available\n\nThank you for your time.`
}

export default function ProgramDetailPage() {
  const { id } = useParams<{ id: string }>()
  const activeProfile = useActiveProfile()
  const { saveProgram, unsaveProgram, setFeedback, activeProfileId, recordView } = useAppStore()
  const navigate = useNavigate()
  const [inquiryCopied, setInquiryCopied] = useState(false)
  const [shareToast, setShareToast] = useState('')

  const program = id ? getProgramById(id) : undefined
  const org = program ? getOrganizationById(program.organizationId) : undefined

  // Record this view in recently viewed history
  useEffect(() => {
    if (activeProfileId && program) {
      recordView(activeProfileId, program.id)
    }
  }, [activeProfileId, program?.id])

  if (!program || !org) {
    return (
      <div className="page container" style={{ paddingTop: '2rem', textAlign: 'center' }}>
        <p>Program not found.</p>
        <Link to="/explore" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>← Back to Explore</Link>
      </div>
    )
  }

  const match = activeProfile ? buildMatch(program, activeProfile) : null
  const isSaved = activeProfile?.savedProgramIds.includes(program.id) ?? false
  const currentFeedback = activeProfile?.feedbackByProgramId[program.id]

  const alternatives = activeProfile ? getAlternatives(program.id, activeProfile, 2) : []

  const handleSave = () => {
    if (!activeProfileId) return
    if (isSaved) unsaveProgram(activeProfileId, program.id)
    else saveProgram(activeProfileId, program.id)
  }

  const handleFeedback = (signal: FeedbackSignal) => {
    if (!activeProfileId) return
    if (currentFeedback?.signal === signal) {
      setFeedback(activeProfileId, program.id, null)
    } else {
      setFeedback(activeProfileId, program.id, signal)
    }
  }

  const costLabel =
    program.cost === 'free'
      ? 'Free'
      : program.cost === 'varies'
      ? 'Cost varies'
      : `$${program.cost}`

  return (
    <div className="page">
      {/* Back link */}
      <div className="container" style={{ paddingTop: '1rem', marginBottom: '0.5rem' }}>
        <button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => navigate(-1)}>
          <ArrowLeft size={16} /> Back
        </button>
      </div>

      {/* Header */}
      <div className="page-header" style={{ marginBottom: '1.25rem' }}>
        <div className="container">
          <div style={{ fontSize: '0.8rem', fontWeight: 600, opacity: 0.75, marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {org.name}
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, lineHeight: 1.2, marginBottom: '0.75rem' }}>
            {program.name}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            <EnrollmentBadge status={program.enrollmentStatus} />
            {program.cost === 'free' && <span className="badge badge-green">Free</span>}
            {program.stipendAvailable && <span className="badge badge-orange">Stipend available</span>}
            {program.beginnerFriendly && <span className="badge badge-navy">Beginner friendly</span>}
            <ListingTypeBadge type={program.listingType} />
          </div>
        </div>
      </div>

      <div className="container">
        {/* Sample/Demo warning */}
        {program.listingType !== 'real' && (
          <div className="alert alert-warn" style={{ marginBottom: '1.25rem' }}>
            <AlertTriangle size={16} />
            <span>
              <strong>{program.listingType === 'sample' ? 'Sample listing' : 'Demo listing'}:</strong>{' '}
              This is a fictional program used for demonstration purposes. It is not a real opportunity.
            </span>
          </div>
        )}

        {/* Match reasons */}
        {match && (match.reasons.length > 0 || match.warnings.length > 0) && (
          <div className="card card-body" style={{ marginBottom: '1.25rem' }}>
            {match.reasons.length > 0 && (
              <div style={{ marginBottom: match.warnings.length > 0 ? '0.75rem' : 0 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--gray-500)', marginBottom: '0.4rem' }}>
                  WHY THIS MATCHES YOU
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                  {match.reasons.map((r, i) => (
                    <span key={i} className="badge badge-navy">✓ {r.label}</span>
                  ))}
                </div>
              </div>
            )}
            {match.warnings.length > 0 && (
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--yellow)', marginBottom: '0.4rem' }}>
                  NEEDS CONFIRMATION
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                  {match.warnings.map((w, i) => (
                    <span key={i} className="badge badge-yellow">⚠ {w.label}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quick actions */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <button
            className={clsx('btn btn-sm', isSaved ? 'btn-primary' : 'btn-outline')}
            onClick={handleSave}
            disabled={!activeProfileId}
          >
            {isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            {isSaved ? 'Saved' : 'Save'}
          </button>
          {program.officialApplicationUrl && program.officialApplicationUrl !== '#demo' && (
            <a href={program.officialApplicationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-navy btn-sm">
              <ExternalLink size={14} /> Official Application
            </a>
          )}
          {program.officialContactUrl && program.officialContactUrl !== '#demo' && (
            <a href={program.officialContactUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
              Contact Organization
            </a>
          )}
          {activeProfileId && (
            <Link to="/opportunities" className="btn btn-outline btn-sm">
              <ClipboardList size={14} /> Track
            </Link>
          )}
          {/* Share */}
          <button
            className="btn btn-outline btn-sm"
            onClick={async () => {
              const url = `${window.location.origin}/program/${program.id}`
              const title = `${program.name} — ${org?.name ?? ''}`
              if (navigator.share) {
                try { await navigator.share({ title, text: program.shortDescription, url }) } catch { /* cancelled */ }
              } else {
                await navigator.clipboard.writeText(url)
                setShareToast('Link copied!')
                setTimeout(() => setShareToast(''), 2000)
              }
            }}
          >
            <Share2 size={14} /> Share
          </button>
          {/* Print */}
          <button className="btn btn-outline btn-sm" onClick={() => window.print()}>
            <Printer size={14} /> Print
          </button>
          {(program.listingType === 'sample' || program.listingType === 'demo') && (
            <Link to="/connections" className="btn btn-navy btn-sm">
              Demo: Send Inquiry
            </Link>
          )}
        </div>
        {shareToast && (
          <div style={{ marginBottom: '0.75rem', padding: '0.4rem 0.75rem', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 'var(--radius)', fontSize: '0.82rem', color: '#16a34a' }}>
            ✓ {shareToast}
          </div>
        )}

        {/* Description */}
        <section className="card card-body" style={{ marginBottom: '1rem' }}>
          <h2 className="section-title">About this program</h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)', lineHeight: 1.65 }}>
            {program.fullDescription}
          </p>
          {program.whatParticipantsDo.length > 0 && (
            <div style={{ marginTop: '1rem' }}>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.4rem' }}>What you'll do:</div>
              <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {program.whatParticipantsDo.map((item, i) => (
                  <li key={i} style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Details */}
        <section className="card card-body" style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <h2 className="section-title">Program details</h2>

          {/* Eligibility */}
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '0.3rem' }}>ELIGIBILITY</div>
            {program.minAge || program.maxAge ? (
              <p style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>
                Ages {program.minAge ?? '?'}–{program.maxAge ?? '?'}
                {program.gradesEligible ? ` · Grades ${program.gradesEligible.join(', ')}` : ''}
              </p>
            ) : (
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Age eligibility not confirmed — check official site.</p>
            )}
            {program.residencyRequired && (
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginTop: '0.25rem' }}>{program.residencyRequired}</p>
            )}
            {program.experienceRequired && (
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginTop: '0.25rem' }}>Experience: {program.experienceRequired}</p>
            )}
          </div>

          {/* Schedule */}
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '0.3rem' }}>SCHEDULE</div>
            {program.schedule.days.length > 0 ? (
              <p style={{ fontSize: '0.9rem' }}>{program.schedule.days.join(', ')}{program.schedule.times.length > 0 ? ' · ' + program.schedule.times.join(', ') : ''}</p>
            ) : (
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Schedule not confirmed.</p>
            )}
            {program.schedule.sessionDates && <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>{program.schedule.sessionDates}</p>}
            {program.schedule.notes && <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)', marginTop: '0.25rem' }}>{program.schedule.notes}</p>}
          </div>

          {/* Location */}
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '0.3rem' }}>LOCATION</div>
            {program.locations.map((l, i) => (
              <div key={i} style={{ fontSize: '0.9rem', color: 'var(--gray-700)', marginBottom: '0.2rem' }}>
                {l.virtual ? '🌐 Virtual/online' : `📍 ${l.address ? `${l.address} · ` : ''}${l.neighborhood}, ${l.city}`}
                {l.notes && <span style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}> ({l.notes})</span>}
              </div>
            ))}
          </div>

          {/* Cost */}
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '0.3rem' }}>COST</div>
            <p style={{ fontSize: '0.9rem', color: 'var(--gray-700)', fontWeight: program.cost === 'free' ? 700 : 400 }}>{costLabel}</p>
            {program.costNotes && <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{program.costNotes}</p>}
            {program.stipendAvailable && program.stipendDetails && (
              <p style={{ fontSize: '0.875rem', color: 'var(--green)', marginTop: '0.3rem' }}>💰 {program.stipendDetails}</p>
            )}
          </div>

          {/* Application */}
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '0.3rem' }}>APPLICATION</div>
            {program.applicationDeadline ? (
              <p style={{ fontSize: '0.9rem' }}>Deadline: {program.applicationDeadline}</p>
            ) : (
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Deadline not confirmed.</p>
            )}
            {program.requiredDocuments && program.requiredDocuments.length > 0 && (
              <ul style={{ paddingLeft: '1.2rem', marginTop: '0.3rem', fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                {program.requiredDocuments.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            )}
          </div>

          {/* Accessibility */}
          {program.accessibilityInfo && (
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '0.3rem' }}>ACCESSIBILITY</div>
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-700)' }}>{program.accessibilityInfo}</p>
            </div>
          )}
        </section>

        {/* Organization */}
        <section className="card card-body" style={{ marginBottom: '1rem' }}>
          <h2 className="section-title">About the organization</h2>
          <p style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: '0.3rem' }}>{org.name}</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', marginBottom: '0.75rem' }}>{org.shortDescription}</p>
          <a href={org.website} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            <ExternalLink size={14} /> Visit {org.name}
          </a>
          {org.listingType !== 'real' && (
            <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)', marginTop: '0.5rem' }}>
              This is a demo organization and does not represent a real entity.
            </p>
          )}
        </section>

        {/* Getting started */}
        {program.listingType === 'real' && (
          <section className="card card-body" style={{ marginBottom: '1rem', background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
            <h2 className="section-title" style={{ color: '#166534', marginBottom: '0.75rem' }}>Getting started</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--gray-700)' }}>
              {program.officialApplicationUrl && program.officialApplicationUrl !== '#demo' ? (
                <div>
                  <strong>How to apply:</strong> Visit the official application page and follow the instructions there.
                  <div style={{ marginTop: '0.4rem' }}>
                    <a href={program.officialApplicationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary">
                      <ExternalLink size={13} /> Go to official application
                    </a>
                  </div>
                </div>
              ) : (
                <div>
                  <strong>How to apply:</strong> Visit the organization's official website to find current application instructions.
                  <div style={{ marginTop: '0.4rem' }}>
                    <a href={org.website} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline">
                      <ExternalLink size={13} /> Visit {org.name}
                    </a>
                  </div>
                </div>
              )}

              {/* Unknown questions to ask */}
              {(!program.schedule.days.length || !program.applicationDeadline || program.enrollmentStatus === 'unknown') && (
                <div style={{ marginTop: '0.25rem' }}>
                  <strong>Questions to ask the organization:</strong>
                  <ul style={{ marginTop: '0.4rem', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.2rem', fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                    {!program.schedule.days.length && <li>What are the meeting days and times?</li>}
                    {!program.applicationDeadline && <li>Is there an application deadline or rolling enrollment?</li>}
                    {program.enrollmentStatus === 'unknown' && <li>Is the program currently accepting new participants?</li>}
                    {!program.minAge && !program.maxAge && <li>What age group or grade level is this program for?</li>}
                  </ul>
                </div>
              )}

              {/* Prewritten inquiry */}
              <div style={{ marginTop: '0.25rem' }}>
                <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>Prewritten message you can send:</div>
                <pre style={{
                  background: 'rgba(0,0,0,0.04)', borderRadius: 'var(--radius)', padding: '0.75rem',
                  fontSize: '0.8rem', whiteSpace: 'pre-wrap', fontFamily: 'inherit', color: 'var(--gray-700)',
                  border: '1px solid #d1fae5', margin: 0,
                }}>
                  {buildInquiryTemplate(program.name, org.name)}
                </pre>
                <button
                  className="btn btn-sm btn-outline"
                  style={{ marginTop: '0.5rem' }}
                  onClick={async () => {
                    await navigator.clipboard.writeText(buildInquiryTemplate(program.name, org.name))
                    setInquiryCopied(true)
                    setTimeout(() => setInquiryCopied(false), 2500)
                  }}
                >
                  {inquiryCopied ? '✓ Copied' : 'Copy message'}
                </button>
                <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: '0.4rem' }}>
                  Review before sending. Add your name, your child's name, and any specific questions.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Source */}
        {program.listingType === 'real' && program.sourceUrl && (
          <div style={{ fontSize: '0.78rem', color: 'var(--gray-400)', marginBottom: '1.25rem' }}>
            Source: <a href={program.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>{program.sourceUrl}</a>
            {program.sourceLastChecked && ` · Last checked: ${program.sourceLastChecked}`}
          </div>
        )}

        {/* Feedback */}
        {activeProfileId && (
          <section className="card card-body" style={{ marginBottom: '1.25rem' }}>
            <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>How does this program look to you?</h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '0.75rem' }}>
              Your feedback is used only to improve your recommendations. You can reverse it any time.
            </p>
            <div className="chip-grid">
              {FEEDBACK_OPTIONS.map(({ signal, label }) => (
                <button
                  key={signal}
                  type="button"
                  className={clsx('chip', currentFeedback?.signal === signal && 'selected')}
                  onClick={() => handleFeedback(signal)}
                >
                  {label}
                </button>
              ))}
            </div>
            {currentFeedback && (
              <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)', marginTop: '0.5rem' }}>
                You said: <strong>{FEEDBACK_OPTIONS.find(f => f.signal === currentFeedback.signal)?.label}</strong>
                {' '}— <button style={{ color: 'var(--accent)', fontSize: '0.78rem', textDecoration: 'underline' }} onClick={() => setFeedback(activeProfileId, program.id, null)}>Undo</button>
              </p>
            )}
          </section>
        )}

        {/* Alternatives */}
        {alternatives.length > 0 && (
          <section style={{ marginBottom: '2rem' }}>
            <SectionHeader title="Similar programs" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {alternatives.map((m) => (
                <ProgramCard key={m.program.id} match={m} showReasons compact />
              ))}
            </div>
          </section>
        )}
      </div>
      <AskFAB label="Ask about this program" />
    </div>
  )
}
