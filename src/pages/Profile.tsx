import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  INTEREST_OPTIONS, GOAL_OPTIONS, EXPERIENCE_OPTIONS,
  DAY_OPTIONS, TIME_OPTIONS,
} from '../types'
import type { StudentProfile } from '../types'
import { LocationSearch } from '../components/LocationSearch'
import { useAppStore, useActiveProfile } from '../store/appStore'
import { generateProfileSummary } from '../lib/profileSummary'
import { ChipSelector, ConfirmDialog } from '../components/ui'
import { Plus, Trash2, Edit3, Check, X, ChevronDown, ChevronUp, LogIn } from 'lucide-react'
import { clsx } from 'clsx'

export default function ProfilePage() {
  const { profiles, activeProfileId, setActiveProfile, addProfile, deleteProfile, onboardingComplete, demoModeActive, deactivateDemoMode } = useAppStore()
  const [showAdd, setShowAdd] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  if (!onboardingComplete) {
    return (
      <div className="page container" style={{ paddingTop: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Profile</h1>
        <p style={{ color: 'var(--gray-500)', marginBottom: '1rem' }}>Complete onboarding to create a profile.</p>
        <Link to="/onboarding" className="btn btn-primary">Get started</Link>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="page-header" style={{ marginBottom: '1.25rem' }}>
        <div className="container">
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Profiles</h1>
          <p style={{ fontSize: '0.875rem', opacity: 0.75, marginTop: '0.25rem' }}>
            Manage student profiles and preferences
          </p>
        </div>
      </div>

      <div className="container">
        {/* Account notice */}
        <div className="alert alert-info" style={{ marginBottom: '1.25rem', fontSize: '0.85rem' }}>
          <LogIn size={16} style={{ flexShrink: 0 }} />
          <span>
            <strong>Profiles are saved locally on this device.</strong> Account creation and cross-device sync are coming in Stage 2.
          </span>
        </div>

        {/* Profile list */}
        <div style={{ marginBottom: '1.25rem' }}>
          {profiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              isActive={profile.id === activeProfileId}
              onSelect={() => setActiveProfile(profile.id)}
              onDelete={() => setDeleteConfirm(profile.id)}
            />
          ))}
        </div>

        {/* Add profile */}
        {showAdd ? (
          <AddProfileForm onCancel={() => setShowAdd(false)} onAdd={() => setShowAdd(false)} />
        ) : (
          <button className="btn btn-outline btn-full" onClick={() => setShowAdd(true)}>
            <Plus size={16} /> Add another profile
          </button>
        )}

        {/* Demo controls */}
        {demoModeActive && (
          <div className="alert alert-warn" style={{ marginTop: '1.25rem', fontSize: '0.85rem' }}>
            <span style={{ flex: 1 }}>Demo mode is active (Alex, 16).</span>
            <button className="btn btn-sm" style={{ background: 'var(--yellow)', color: 'var(--white)' }} onClick={deactivateDemoMode}>
              Exit demo
            </button>
          </div>
        )}

        {/* Delete confirm */}
        <ConfirmDialog
          open={!!deleteConfirm}
          title="Delete profile?"
          body="This will permanently remove this profile and all saved programs associated with it. This cannot be undone."
          confirmLabel="Delete profile"
          dangerous
          onConfirm={() => {
            if (deleteConfirm) deleteProfile(deleteConfirm)
            setDeleteConfirm(null)
          }}
          onCancel={() => setDeleteConfirm(null)}
        />
      </div>
    </div>
  )
}

// ─── Profile card ──────────────────────────────────────────────────────────────
function ProfileCard({
  profile, isActive, onSelect, onDelete
}: {
  profile: StudentProfile
  isActive: boolean
  onSelect: () => void
  onDelete: () => void
}) {
  const { updateProfile } = useAppStore()
  const [editing, setEditing] = useState(false)
  const [expanded, setExpanded] = useState(isActive)

  const save = (updates: Partial<StudentProfile>) => {
    const newProfile = { ...profile, ...updates }
    newProfile.generatedSummary = generateProfileSummary(newProfile)
    newProfile.summaryLastUpdated = new Date().toISOString()
    updateProfile(profile.id, newProfile)
    setEditing(false)
  }

  return (
    <div className="card" style={{ marginBottom: '0.75rem', border: isActive ? '2px solid var(--accent)' : '1px solid var(--gray-200)' }}>
      <div style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div
          style={{
            width: 42, height: 42, borderRadius: '50%',
            background: isActive ? 'var(--ink)' : 'var(--gray-200)',
            color: isActive ? 'var(--white)' : 'var(--gray-500)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: '1.1rem', flexShrink: 0,
          }}
        >
          {(profile.preferredName || '?')[0].toUpperCase()}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, color: 'var(--gray-900)' }}>
            {profile.preferredName || 'Unnamed'}
            {profile.age ? ` · ${profile.age}` : ''}
            {profile.grade ? ` · ${profile.grade}` : ''}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
            {profile.neighborhood || 'No location set'}
            {profile.interests.length > 0 ? ` · ${profile.interests.slice(0, 2).join(', ')}` : ''}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.3rem' }}>
          {!isActive && (
            <button className="btn btn-sm btn-dark" onClick={onSelect}>
              Switch
            </button>
          )}
          {isActive && <span className="badge badge-dark">Active</span>}
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setExpanded(!expanded)}
            aria-label={expanded ? 'Collapse' : 'Expand'}
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {expanded && (
        <div style={{ borderTop: '1px solid var(--gray-100)', padding: '1rem' }}>
          {!editing ? (
            <ProfileSummaryView profile={profile} onEdit={() => setEditing(true)} onDelete={onDelete} />
          ) : (
            <ProfileEditForm profile={profile} onSave={save} onCancel={() => setEditing(false)} />
          )}
        </div>
      )}
    </div>
  )
}

// ─── Summary view ─────────────────────────────────────────────────────────────
function ProfileSummaryView({ profile, onEdit, onDelete }: {
  profile: StudentProfile; onEdit: () => void; onDelete: () => void
}) {
  return (
    <div>
      {profile.generatedSummary && (
        <div className="summary-card" style={{ marginBottom: '1rem' }}>
          <h3>Generated summary</h3>
          <p className="summary-text">{profile.generatedSummary}</p>
          <p style={{ fontSize: '0.72rem', opacity: 0.6, marginTop: '0.4rem' }}>
            This summary was generated from your profile answers. Edit your profile to update it.
          </p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', marginBottom: '1rem' }}>
        {profile.interests.length > 0 && <Row label="Interests" value={profile.interests.join(', ')} />}
        {profile.goals.length > 0 && <Row label="Goals" value={profile.goals.join(', ')} />}
        {profile.previousExperiences.length > 0 && <Row label="Experience" value={profile.previousExperiences.join(', ')} />}
        {profile.availableDays.length > 0 && <Row label="Available days" value={profile.availableDays.join(', ')} />}
        {profile.availableTimes.length > 0 && <Row label="Times" value={profile.availableTimes.join(', ')} />}
        <Row label="Cost" value={profile.budgetFreeOnly ? 'Free only' : 'Open to all'} />
        <Row label="Format" value={profile.modalityPreference} />
        {profile.maxTravelMinutes && <Row label="Max travel" value={`${profile.maxTravelMinutes} minutes`} />}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="btn btn-outline btn-sm" onClick={onEdit}>
          <Edit3 size={14} /> Edit profile
        </button>
        <button
          className="btn btn-ghost btn-sm"
          style={{ color: 'var(--red)' }}
          onClick={onDelete}
        >
          <Trash2 size={14} /> Delete
        </button>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <span style={{ fontWeight: 600, color: 'var(--gray-500)', minWidth: 110 }}>{label}:</span>
      <span style={{ color: 'var(--gray-800)' }}>{value}</span>
    </div>
  )
}

// ─── Edit form ────────────────────────────────────────────────────────────────
function ProfileEditForm({ profile, onSave, onCancel }: {
  profile: StudentProfile
  onSave: (updates: Partial<StudentProfile>) => void
  onCancel: () => void
}) {
  const [form, setForm] = useState({ ...profile })
  const update = (k: keyof StudentProfile, v: unknown) => setForm((f) => ({ ...f, [k]: v }))
  const GRADES = ['6th', '7th', '8th', '9th', '10th', '11th', '12th', 'College', 'Other']

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div className="form-group">
        <label className="form-label">Preferred name</label>
        <input className="form-input" value={form.preferredName} onChange={(e) => update('preferredName', e.target.value)} />
      </div>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <div className="form-group" style={{ flex: 1 }}>
          <label className="form-label">Age</label>
          <input className="form-input" type="number" value={form.age ?? ''} onChange={(e) => update('age', e.target.value ? parseInt(e.target.value) : undefined)} />
        </div>
        <div className="form-group" style={{ flex: 1 }}>
          <label className="form-label">Grade</label>
          <select className="form-select" value={form.grade ?? ''} onChange={(e) => update('grade', e.target.value || undefined)}>
            <option value="">—</option>
            {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Neighborhood or ZIP code</label>
        <LocationSearch
          value={form.neighborhood ?? ''}
          onChange={(val) => update('neighborhood', val || undefined)}
          placeholder="e.g. North Lawndale, 60623"
          showGeo={false}
        />
      </div>
      <div>
        <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Interests</label>
        <ChipSelector options={INTEREST_OPTIONS} selected={form.interests} onChange={(v) => update('interests', v)} />
      </div>
      <div>
        <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Goals</label>
        <ChipSelector options={GOAL_OPTIONS} selected={form.goals} onChange={(v) => update('goals', v)} />
      </div>
      <div>
        <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Previous experiences</label>
        <ChipSelector options={EXPERIENCE_OPTIONS} selected={form.previousExperiences} onChange={(v) => update('previousExperiences', v)} />
      </div>
      <div>
        <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Available days</label>
        <ChipSelector options={DAY_OPTIONS} selected={form.availableDays} onChange={(v) => update('availableDays', v)} />
      </div>
      <div>
        <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Available times</label>
        <ChipSelector options={TIME_OPTIONS} selected={form.availableTimes} onChange={(v) => update('availableTimes', v)} />
      </div>
      <div className="form-group">
        <label className="form-label">Cost preference</label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.95rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={form.budgetFreeOnly} onChange={(e) => update('budgetFreeOnly', e.target.checked)} style={{ width: 16, height: 16 }} />
          Free programs only
        </label>
      </div>
      <div>
        <label className="form-label" style={{ marginBottom: '0.4rem', display: 'block' }}>Format preference</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {(['in-person', 'virtual', 'either'] as const).map((m) => (
            <button key={m} type="button" className={clsx('chip', form.modalityPreference === m && 'selected')} onClick={() => update('modalityPreference', m)}>
              {m === 'in-person' ? 'In person' : m === 'virtual' ? 'Virtual' : 'Either'}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label className="form-label">Own description (optional)</label>
        <textarea className="form-textarea" value={form.ownDescription ?? ''} onChange={(e) => update('ownDescription', e.target.value || undefined)} placeholder="Describe yourself in your own words..." rows={3} />
      </div>
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button className="btn btn-ghost btn-sm" onClick={onCancel}><X size={14} /> Cancel</button>
        <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => onSave(form)}>
          <Check size={15} /> Save changes
        </button>
      </div>
    </div>
  )
}

// ─── Add profile form ─────────────────────────────────────────────────────────
function AddProfileForm({ onCancel, onAdd }: { onCancel: () => void; onAdd: () => void }) {
  const { addProfile } = useAppStore()
  const [name, setName] = useState('')
  const [age, setAge] = useState('')

  const submit = () => {
    const profile = addProfile({ preferredName: name, age: age ? parseInt(age) : undefined })
    onAdd()
  }

  return (
    <div className="card card-body" style={{ marginBottom: '0.75rem' }}>
      <h3 style={{ fontWeight: 700, marginBottom: '0.75rem' }}>Add a new profile</h3>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <div className="form-group" style={{ flex: 2 }}>
          <label className="form-label">Name / nickname</label>
          <input className="form-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Jordan" />
        </div>
        <div className="form-group" style={{ flex: 1 }}>
          <label className="form-label">Age</label>
          <input className="form-input" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="16" />
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button className="btn btn-ghost btn-sm" onClick={onCancel}>Cancel</button>
        <button className="btn btn-primary btn-sm" onClick={submit} disabled={!name.trim()}>Create profile</button>
      </div>
    </div>
  )
}
