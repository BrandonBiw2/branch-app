import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Eye, AlertTriangle, CheckCircle } from 'lucide-react'
import { useAppStore, useActiveProfile } from '../store/appStore'
import { PROGRAMS, getOrganizationById, getProgramById } from '../data/programs'
import type { Inquiry, InquiryStatus } from '../types'

// Local inquiry storage (Stage 1 — no backend yet)
const INQUIRY_KEY = 'nextup_inquiries_v1'

function loadInquiries(): Inquiry[] {
  try { return JSON.parse(localStorage.getItem(INQUIRY_KEY) ?? '[]') } catch { return [] }
}
function saveInquiries(list: Inquiry[]) {
  try { localStorage.setItem(INQUIRY_KEY, JSON.stringify(list)) } catch {}
}

function makeId() { return Math.random().toString(36).slice(2, 10) }

const STATUS_LABELS: Record<InquiryStatus, string> = {
  draft: 'Draft',
  submitted: 'Submitted',
  acknowledged: 'Acknowledged',
  'needs-information': 'Needs information',
  'referred-elsewhere': 'Referred elsewhere',
  closed: 'Closed',
}

export default function ConnectionsPage() {
  const { onboardingComplete } = useAppStore()
  const activeProfile = useActiveProfile()
  const [inquiries, setInquiries] = useState<Inquiry[]>(loadInquiries)
  const [composing, setComposing] = useState(false)

  const updateInquiry = (updated: Inquiry) => {
    const list = inquiries.map((i) => i.id === updated.id ? updated : i)
    setInquiries(list)
    saveInquiries(list)
  }

  const addInquiry = (inq: Inquiry) => {
    const list = [inq, ...inquiries]
    setInquiries(list)
    saveInquiries(list)
  }

  if (!onboardingComplete || !activeProfile) {
    return (
      <div className="page container" style={{ paddingTop: '2rem', textAlign: 'center' }}>
        <MessageCircle size={40} style={{ color: 'var(--gray-300)', margin: '0 auto 1rem' }} />
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Connections</h1>
        <p style={{ color: 'var(--gray-500)', marginBottom: '1rem' }}>Create a profile first to send inquiries.</p>
        <Link to="/onboarding" className="btn btn-primary">Get started</Link>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="page-header" style={{ marginBottom: '1.25rem' }}>
        <div className="container">
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Connections</h1>
          <p style={{ fontSize: '0.875rem', opacity: 0.75, marginTop: '0.25rem' }}>
            Inquiries and next steps
          </p>
        </div>
      </div>

      <div className="container">
        <div className="alert alert-info" style={{ marginBottom: '1.25rem', fontSize: '0.85rem' }}>
          <AlertTriangle size={16} style={{ flexShrink: 0 }} />
          <span>
            <strong>Stage 1 prototype.</strong> Inquiries are saved locally and not actually sent to organizations. Real sending (via email or platform API) requires Stage 2 backend setup.
          </span>
        </div>

        <button
          className="btn btn-primary btn-full"
          style={{ marginBottom: '1.25rem' }}
          onClick={() => setComposing(true)}
        >
          <MessageCircle size={16} /> Compose a new inquiry
        </button>

        {composing && (
          <InquiryComposer
            profile={activeProfile}
            onAdd={(inq) => { addInquiry(inq); setComposing(false) }}
            onCancel={() => setComposing(false)}
          />
        )}

        {inquiries.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--gray-400)' }}>
            <MessageCircle size={36} style={{ margin: '0 auto 0.75rem' }} />
            <p>No inquiries yet. Use the button above to reach out to an organization.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {inquiries.map((inq) => (
              <InquiryCard key={inq.id} inquiry={inq} onUpdate={updateInquiry} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Inquiry composer ──────────────────────────────────────────────────────────
function InquiryComposer({ profile, onAdd, onCancel }: {
  profile: NonNullable<ReturnType<typeof useActiveProfile>>
  onAdd: (inq: Inquiry) => void
  onCancel: () => void
}) {
  const samplePrograms = PROGRAMS.filter((p) => p.listingType === 'sample' || p.listingType === 'demo')
  const [programId, setProgramId] = useState(samplePrograms[0]?.id ?? '')
  const [question, setQuestion] = useState('')
  const [contactMethod, setContactMethod] = useState('email')
  const [preview, setPreview] = useState(false)
  const [consentGiven, setConsentGiven] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const selectedProgram = PROGRAMS.find((p) => p.id === programId)
  const selectedOrg = selectedProgram ? getOrganizationById(selectedProgram.organizationId) : undefined

  const sharedFields = ['preferredName', 'age', 'interests', 'goals', 'availableDays']

  if (submitted) {
    return (
      <div className="card card-body" style={{ marginBottom: '1.25rem', textAlign: 'center' }}>
        <CheckCircle size={32} style={{ color: 'var(--green)', margin: '0 auto 0.75rem' }} />
        <h3 style={{ fontWeight: 700, marginBottom: '0.4rem' }}>Inquiry saved as draft</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginBottom: '0.75rem' }}>
          In this Stage 1 prototype, the inquiry is saved locally. It is marked <strong>Draft</strong> — not sent — because the organization messaging backend has not been configured yet.
        </p>
        <button className="btn btn-outline btn-sm" onClick={onCancel}>Close</button>
      </div>
    )
  }

  if (preview) {
    return (
      <div className="card card-body" style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '0.75rem' }}>Review before submitting</h3>
        <div className="alert alert-warn" style={{ marginBottom: '1rem', fontSize: '0.85rem' }}>
          This inquiry will be saved locally as a draft. It will NOT be sent until Stage 2 is configured.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', marginBottom: '1rem' }}>
          <PreviewRow label="Program" value={selectedProgram?.name ?? '—'} />
          <PreviewRow label="Organization" value={selectedOrg?.name ?? '—'} />
          <PreviewRow label="Name" value={profile.preferredName} />
          {profile.age && <PreviewRow label="Age" value={String(profile.age)} />}
          <PreviewRow label="Interests" value={profile.interests.slice(0, 3).join(', ') || '—'} />
          <PreviewRow label="Available days" value={profile.availableDays.join(', ') || '—'} />
          <PreviewRow label="Question" value={question} />
          <PreviewRow label="Contact method" value={contactMethod} />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={consentGiven} onChange={(e) => setConsentGiven(e.target.checked)} style={{ width: 18, height: 18, flexShrink: 0, marginTop: 2 }} />
            <span>I agree to share the fields listed above with <strong>{selectedOrg?.name || 'the organization'}</strong> for the purpose of this inquiry.</span>
          </label>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-ghost btn-sm" onClick={() => setPreview(false)}>← Edit</button>
          <button
            className="btn btn-primary"
            style={{ flex: 1, justifyContent: 'center' }}
            disabled={!consentGiven}
            onClick={() => {
              const inq: Inquiry = {
                id: makeId(),
                programId,
                organizationId: selectedProgram?.organizationId ?? '',
                studentFirstName: profile.preferredName,
                studentAge: profile.age,
                interests: profile.interests.slice(0, 3),
                preferredSchedule: profile.availableDays.join(', '),
                question,
                contactMethod,
                status: 'draft',
                consentGiven: true,
                sharedFields,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              }
              onAdd(inq)
              setSubmitted(true)
            }}
          >
            Save draft
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="card card-body" style={{ marginBottom: '1.25rem' }}>
      <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>New Inquiry</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label">Program</label>
          <select className="form-select" value={programId} onChange={(e) => setProgramId(e.target.value)}>
            {PROGRAMS.filter((p) => p.listingType !== 'real').map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          {selectedProgram?.listingType === 'real' && (
            <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)' }}>Real organizations haven't joined the platform yet. Use their official contact link.</p>
          )}
        </div>
        <div className="form-group">
          <label className="form-label">Your question or request</label>
          <textarea className="form-textarea" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="e.g. Is this program still accepting applications? What should I bring to my first session?" rows={3} />
        </div>
        <div className="form-group">
          <label className="form-label">How would you like to be contacted?</label>
          <select className="form-select" value={contactMethod} onChange={(e) => setContactMethod(e.target.value)}>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="either">Either is fine</option>
          </select>
        </div>
        <div className="alert alert-info" style={{ fontSize: '0.82rem' }}>
          Only the fields you approve will be shared. You'll review exactly what will be sent before anything is submitted.
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-ghost btn-sm" onClick={onCancel}>Cancel</button>
          <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setPreview(true)} disabled={!question.trim() || !programId}>
            <Eye size={15} /> Preview inquiry →
          </button>
        </div>
      </div>
    </div>
  )
}

function PreviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <span style={{ fontWeight: 600, color: 'var(--gray-500)', minWidth: 110 }}>{label}:</span>
      <span style={{ color: 'var(--gray-800)' }}>{value}</span>
    </div>
  )
}

// ─── Inquiry card ──────────────────────────────────────────────────────────────
function InquiryCard({ inquiry, onUpdate }: { inquiry: Inquiry; onUpdate: (i: Inquiry) => void }) {
  const program = getProgramById(inquiry.programId)
  const org = getOrganizationById(inquiry.organizationId)
  const [expanded, setExpanded] = useState(false)

  const statusColors: Record<InquiryStatus, string> = {
    draft: 'var(--gray-400)',
    submitted: 'var(--accent)',
    acknowledged: 'var(--green)',
    'needs-information': 'var(--yellow)',
    'referred-elsewhere': '#7c5cd8',
    closed: 'var(--gray-400)',
  }

  return (
    <div className="card">
      <div style={{ padding: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.2rem' }}>
            {program?.name ?? 'Unknown program'}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>
            {org?.name ?? '—'} · {new Date(inquiry.createdAt).toLocaleDateString()}
          </div>
        </div>
        <span className="badge" style={{ background: statusColors[inquiry.status] + '20', color: statusColors[inquiry.status], flexShrink: 0 }}>
          {STATUS_LABELS[inquiry.status]}
        </span>
      </div>
      {inquiry.status === 'draft' && (
        <div style={{ padding: '0 1rem 0.75rem', fontSize: '0.825rem', color: 'var(--gray-500)' }}>
          Saved as draft — not yet sent. Stage 2 will enable actual delivery.
        </div>
      )}
    </div>
  )
}
