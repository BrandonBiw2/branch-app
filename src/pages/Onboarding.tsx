import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  INTEREST_OPTIONS,
  GOAL_OPTIONS,
  EXPERIENCE_OPTIONS,
  DAY_OPTIONS,
  TIME_OPTIONS,
} from '../types'
import { LocationSearch } from '../components/LocationSearch'
import type { LocationEntry } from '../data/locations'
import type { StudentProfile } from '../types'
import { ChipSelector } from '../components/ui'
import { useAppStore } from '../store/appStore'
import { generateProfileSummary } from '../lib/profileSummary'

// ─── Onboarding steps ─────────────────────────────────────────────────────────
const STEPS = [
  'role',
  'name-age',
  'location',
  'interests',
  'goals',
  'experiences',
  'explore',
  'availability',
  'preferences',
  'review',
] as const

type Step = typeof STEPS[number]

interface OnboardingData {
  role: 'myself' | 'my-child' | 'someone-i-support' | null
  preferredName: string
  age: string
  grade: string
  neighborhood: string
  zipCode: string
  interests: string[]
  goals: string[]
  previousExperiences: string[]
  newActivitiesToExplore: string[]
  availableDays: string[]
  availableTimes: string[]
  preferredStartPeriod: string
  budgetFreeOnly: boolean
  interestedInPaid: boolean
  modalityPreference: 'in-person' | 'virtual' | 'either'
  maxTravelMinutes: string
  ownDescription: string
}

const INITIAL: OnboardingData = {
  role: null,
  preferredName: '',
  age: '',
  grade: '',
  neighborhood: '',
  zipCode: '',
  interests: [],
  goals: [],
  previousExperiences: [],
  newActivitiesToExplore: [],
  availableDays: [],
  availableTimes: [],
  preferredStartPeriod: '',
  budgetFreeOnly: false,
  interestedInPaid: false,
  modalityPreference: 'either',
  maxTravelMinutes: '',
  ownDescription: '',
}

const GRADES = ['6th', '7th', '8th', '9th', '10th', '11th', '12th', 'College', 'Other']
const START_PERIODS = ['As soon as possible', 'Next month', 'This summer', 'This fall', "I'm not sure yet"]

export default function OnboardingPage() {
  const [step, setStep] = useState<Step>('role')
  const [data, setData] = useState<OnboardingData>(INITIAL)
  const { addProfile, setOnboardingRole, completeOnboarding } = useAppStore()
  const navigate = useNavigate()

  const stepIndex = STEPS.indexOf(step)
  const progress = (stepIndex / (STEPS.length - 1)) * 100

  const update = (key: keyof OnboardingData, value: unknown) =>
    setData((d) => ({ ...d, [key]: value }))

  const next = () => {
    const nextIdx = stepIndex + 1
    if (nextIdx < STEPS.length) setStep(STEPS[nextIdx])
  }

  const back = () => {
    const prevIdx = stepIndex - 1
    if (prevIdx >= 0) setStep(STEPS[prevIdx])
  }

  const finish = () => {
    const profile: Partial<StudentProfile> = {
      preferredName: data.preferredName || (data.role === 'my-child' ? 'My Child' : 'You'),
      age: data.age ? parseInt(data.age) : undefined,
      grade: data.grade || undefined,
      neighborhood: data.neighborhood || undefined,
      zipCode: data.zipCode || undefined,
      interests: data.interests,
      goals: data.goals,
      previousExperiences: data.previousExperiences,
      newActivitiesToExplore: data.newActivitiesToExplore,
      availableDays: data.availableDays,
      availableTimes: data.availableTimes,
      preferredStartPeriod: data.preferredStartPeriod || undefined,
      budgetFreeOnly: data.budgetFreeOnly,
      interestedInPaid: data.interestedInPaid,
      modalityPreference: data.modalityPreference,
      maxTravelMinutes: data.maxTravelMinutes ? parseInt(data.maxTravelMinutes) : undefined,
      ownDescription: data.ownDescription || undefined,
    }
    profile.generatedSummary = generateProfileSummary(profile as StudentProfile)
    profile.summaryLastUpdated = new Date().toISOString()
    const created = addProfile(profile)
    if (data.role) setOnboardingRole(data.role)
    completeOnboarding()
    navigate('/')
  }

  const isChild = data.role === 'my-child'
  const subjectPronoun = isChild ? 'your child' : 'you'

  return (
    <div className="onboarding-wrap">
      <div className="onboarding-hero">
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
          Next<span style={{ color: 'var(--accent)' }}>Up</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}>
          Chicago youth opportunities, personalized for {subjectPronoun}.
        </p>
      </div>

      <div className="onboarding-card">
        {/* Progress bar */}
        {step !== 'role' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--gray-500)', marginBottom: '0.4rem' }}>
              <span>Step {stepIndex} of {STEPS.length - 1}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        {/* Step content */}
        {step === 'role' && (
          <RoleStep
            value={data.role}
            onChange={(r) => { update('role', r); next() }}
          />
        )}

        {step === 'name-age' && (
          <NameAgeStep data={data} update={update} isChild={isChild} onNext={next} onBack={back} />
        )}

        {step === 'location' && (
          <LocationStep data={data} update={update} onNext={next} onBack={back} />
        )}

        {step === 'interests' && (
          <InterestsStep data={data} update={update} onNext={next} onBack={back} isChild={isChild} />
        )}

        {step === 'goals' && (
          <GoalsStep data={data} update={update} onNext={next} onBack={back} isChild={isChild} />
        )}

        {step === 'experiences' && (
          <ExperiencesStep data={data} update={update} onNext={next} onBack={back} isChild={isChild} />
        )}

        {step === 'explore' && (
          <ExploreStep data={data} update={update} onNext={next} onBack={back} isChild={isChild} />
        )}

        {step === 'availability' && (
          <AvailabilityStep data={data} update={update} onNext={next} onBack={back} />
        )}

        {step === 'preferences' && (
          <PreferencesStep data={data} update={update} onNext={next} onBack={back} />
        )}

        {step === 'review' && (
          <ReviewStep data={data} onFinish={finish} onBack={back} isChild={isChild} />
        )}
      </div>
    </div>
  )
}

// ─── Role step ────────────────────────────────────────────────────────────────
function RoleStep({ value, onChange }: { value: OnboardingData['role']; onChange: (r: OnboardingData['role']) => void }) {
  const roles: { key: OnboardingData['role']; label: string; desc: string }[] = [
    { key: 'myself', label: 'Myself', desc: "I'm a young person looking for opportunities." },
    { key: 'my-child', label: 'My child', desc: "I'm a parent or guardian finding opportunities for my child." },
    { key: 'someone-i-support', label: 'Someone I support', desc: "I'm a mentor, counselor, or advocate helping someone else." },
  ]

  return (
    <div>
      <p className="onboarding-step-label">Welcome</p>
      <h2 className="onboarding-question">Who are you finding opportunities for?</h2>
      <p className="onboarding-hint">Your answer helps us personalize the experience.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {roles.map((r) => (
          <button
            key={r.key}
            type="button"
            onClick={() => onChange(r.key)}
            style={{
              textAlign: 'left',
              padding: '1rem 1.1rem',
              borderRadius: 'var(--radius)',
              border: `2px solid ${value === r.key ? 'var(--ink)' : 'var(--gray-200)'}`,
              background: value === r.key ? 'var(--gray-50)' : 'var(--white)',
              cursor: 'pointer',
            }}
          >
            <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: '0.2rem' }}>{r.label}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>{r.desc}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Name / Age step ──────────────────────────────────────────────────────────
function NameAgeStep({ data, update, isChild, onNext, onBack }: {
  data: OnboardingData
  update: (k: keyof OnboardingData, v: unknown) => void
  isChild: boolean
  onNext: () => void
  onBack: () => void
}) {
  return (
    <div>
      <p className="onboarding-step-label">Basic info</p>
      <h2 className="onboarding-question">
        {isChild ? "What's your child's name and age?" : "What's your preferred name and age?"}
      </h2>
      <p className="onboarding-hint">A first name or nickname is enough. We won't share it without your permission.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="form-group">
          <label className="form-label">{isChild ? "Child's preferred name or nickname" : 'Preferred name or nickname'}</label>
          <input
            className="form-input"
            value={data.preferredName}
            onChange={(e) => update('preferredName', e.target.value)}
            placeholder={isChild ? 'e.g. Alex, Jordan, D' : 'e.g. your first name or nickname'}
          />
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Age</label>
            <input
              className="form-input"
              type="number"
              min={5} max={25}
              value={data.age}
              onChange={(e) => update('age', e.target.value)}
              placeholder="e.g. 16"
            />
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Grade (optional)</label>
            <select
              className="form-select"
              value={data.grade}
              onChange={(e) => update('grade', e.target.value)}
            >
              <option value="">Not sure / skip</option>
              {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>
      </div>
      <StepNav onNext={onNext} onBack={onBack} canNext={true} />
    </div>
  )
}

// ─── Location step ────────────────────────────────────────────────────────────
function LocationStep({ data, update, onNext, onBack }: {
  data: OnboardingData
  update: (k: keyof OnboardingData, v: unknown) => void
  onNext: () => void
  onBack: () => void
}) {
  return (
    <div>
      <p className="onboarding-step-label">Location</p>
      <h2 className="onboarding-question">Where in Chicago are you located?</h2>
      <p className="onboarding-hint">Search by neighborhood, community area, or ZIP code. Use the location button to detect your area automatically. We'll never share your exact address.</p>
      <div style={{ marginBottom: '1.5rem' }}>
        <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Neighborhood or area</label>
        <LocationSearch
          value={data.neighborhood}
          onChange={(val, entry) => {
            update('neighborhood', val)
            if (entry?.zipCodes?.[0]) update('zipCode', entry.zipCodes[0])
          }}
          placeholder="e.g. North Lawndale, Bronzeville, 60623…"
          showGeo
          onGeoSelect={(entry) => update('neighborhood', entry.name)}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
          <div className="form-group">
            <label className="form-label">ZIP code (optional)</label>
            <input
              className="form-input"
              value={data.zipCode}
              onChange={(e) => update('zipCode', e.target.value)}
              placeholder="e.g. 60623"
              maxLength={5}
            />
          </div>
        </div>
      </div>
      <div className="alert alert-info" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}>
        Branch currently serves Chicago and Champaign–Urbana. Other cities coming later.
      </div>
      <StepNav onNext={onNext} onBack={onBack} canNext={true} />
    </div>
  )
}

// ─── Interests step ───────────────────────────────────────────────────────────
function InterestsStep({ data, update, onNext, onBack, isChild }: {
  data: OnboardingData
  update: (k: keyof OnboardingData, v: unknown) => void
  onNext: () => void
  onBack: () => void
  isChild: boolean
}) {
  return (
    <div>
      <p className="onboarding-step-label">Interests</p>
      <h2 className="onboarding-question">
        {isChild ? "What does your child enjoy?" : "What do you enjoy?"}
      </h2>
      <p className="onboarding-hint">Select all that apply. "I'm still figuring it out" is a valid answer.</p>
      <div style={{ marginBottom: '1.5rem' }}>
        <ChipSelector
          options={INTEREST_OPTIONS}
          selected={data.interests}
          onChange={(v) => update('interests', v)}
        />
      </div>
      {isChild && (
        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label className="form-label">Anything else in their own words? (optional)</label>
          <textarea
            className="form-textarea"
            value={data.ownDescription}
            onChange={(e) => update('ownDescription', e.target.value)}
            placeholder="Let them describe what they're into in their own words..."
            rows={3}
          />
        </div>
      )}
      {!isChild && (
        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label className="form-label">Anything else? Describe yourself in your own words. (optional)</label>
          <textarea
            className="form-textarea"
            value={data.ownDescription}
            onChange={(e) => update('ownDescription', e.target.value)}
            placeholder="e.g. I love being creative and working with people..."
            rows={3}
          />
        </div>
      )}
      <StepNav onNext={onNext} onBack={onBack} canNext={true} />
    </div>
  )
}

// ─── Goals step ───────────────────────────────────────────────────────────────
function GoalsStep({ data, update, onNext, onBack, isChild }: {
  data: OnboardingData
  update: (k: keyof OnboardingData, v: unknown) => void
  onNext: () => void
  onBack: () => void
  isChild: boolean
}) {
  return (
    <div>
      <p className="onboarding-step-label">Goals</p>
      <h2 className="onboarding-question">
        {isChild
          ? "What do you hope a program will support for your child?"
          : "What are you hoping to get from a program?"}
      </h2>
      <p className="onboarding-hint">"I'm not sure yet" is a valid answer.</p>
      <div style={{ marginBottom: '1.5rem' }}>
        <ChipSelector
          options={GOAL_OPTIONS}
          selected={data.goals}
          onChange={(v) => update('goals', v)}
        />
      </div>
      <StepNav onNext={onNext} onBack={onBack} canNext={true} />
    </div>
  )
}

// ─── Experiences step ─────────────────────────────────────────────────────────
function ExperiencesStep({ data, update, onNext, onBack, isChild }: {
  data: OnboardingData
  update: (k: keyof OnboardingData, v: unknown) => void
  onNext: () => void
  onBack: () => void
  isChild: boolean
}) {
  return (
    <div>
      <p className="onboarding-step-label">Background</p>
      <h2 className="onboarding-question">
        {isChild ? "What has your child been involved in before?" : "What have you been involved in before?"}
      </h2>
      <p className="onboarding-hint">This helps match programs to your experience level. "No prior program experience" is a fine answer.</p>
      <div style={{ marginBottom: '1.5rem' }}>
        <ChipSelector
          options={EXPERIENCE_OPTIONS}
          selected={data.previousExperiences}
          onChange={(v) => update('previousExperiences', v)}
        />
      </div>
      <StepNav onNext={onNext} onBack={onBack} canNext={true} />
    </div>
  )
}

// ─── Explore step ─────────────────────────────────────────────────────────────
function ExploreStep({ data, update, onNext, onBack, isChild }: {
  data: OnboardingData
  update: (k: keyof OnboardingData, v: unknown) => void
  onNext: () => void
  onBack: () => void
  isChild: boolean
}) {
  return (
    <div>
      <p className="onboarding-step-label">Explore</p>
      <h2 className="onboarding-question">
        {isChild
          ? "What new activities would your child like to try?"
          : "What new activities do you want to explore?"}
      </h2>
      <p className="onboarding-hint">These don't need to be existing interests — just curiosities.</p>
      <div style={{ marginBottom: '1.5rem' }}>
        <ChipSelector
          options={INTEREST_OPTIONS.filter((i) => !data.interests.includes(i))}
          selected={data.newActivitiesToExplore}
          onChange={(v) => update('newActivitiesToExplore', v)}
        />
      </div>
      <StepNav onNext={onNext} onBack={onBack} canNext={true} />
    </div>
  )
}

// ─── Availability step ────────────────────────────────────────────────────────
function AvailabilityStep({ data, update, onNext, onBack }: {
  data: OnboardingData
  update: (k: keyof OnboardingData, v: unknown) => void
  onNext: () => void
  onBack: () => void
}) {
  return (
    <div>
      <p className="onboarding-step-label">Schedule</p>
      <h2 className="onboarding-question">When are you available?</h2>
      <p className="onboarding-hint">Pick the days and times that work. You can update this later.</p>
      <div style={{ marginBottom: '1.25rem' }}>
        <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Available days</label>
        <ChipSelector options={DAY_OPTIONS} selected={data.availableDays} onChange={(v) => update('availableDays', v)} />
      </div>
      <div style={{ marginBottom: '1.25rem' }}>
        <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Preferred times</label>
        <ChipSelector options={TIME_OPTIONS} selected={data.availableTimes} onChange={(v) => update('availableTimes', v)} />
      </div>
      <div className="form-group" style={{ marginBottom: '1.5rem' }}>
        <label className="form-label">When would you like to start?</label>
        <ChipSelector options={START_PERIODS as unknown as readonly string[]} selected={data.preferredStartPeriod ? [data.preferredStartPeriod] : []} onChange={(v) => update('preferredStartPeriod', v[v.length - 1] ?? '')} multi={false} />
      </div>
      <StepNav onNext={onNext} onBack={onBack} canNext={true} />
    </div>
  )
}

// ─── Preferences step ─────────────────────────────────────────────────────────
function PreferencesStep({ data, update, onNext, onBack }: {
  data: OnboardingData
  update: (k: keyof OnboardingData, v: unknown) => void
  onNext: () => void
  onBack: () => void
}) {
  return (
    <div>
      <p className="onboarding-step-label">Preferences</p>
      <h2 className="onboarding-question">A few more details</h2>
      <p className="onboarding-hint">These help us find the most practical options for you.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', marginBottom: '1.5rem' }}>
        {/* Cost */}
        <div>
          <label className="form-label" style={{ marginBottom: '0.4rem', display: 'block' }}>Cost preference</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.95rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={data.budgetFreeOnly} onChange={(e) => update('budgetFreeOnly', e.target.checked)} style={{ width: 18, height: 18 }} />
              Show only free programs
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.95rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={data.interestedInPaid} onChange={(e) => update('interestedInPaid', e.target.checked)} style={{ width: 18, height: 18 }} />
              I'm interested in paid opportunities (internships, stipends)
            </label>
          </div>
        </div>

        {/* Travel */}
        <div className="form-group">
          <label className="form-label">Maximum travel time (minutes, optional)</label>
          <input
            className="form-input"
            type="number"
            min={5} max={120} step={5}
            value={data.maxTravelMinutes}
            onChange={(e) => update('maxTravelMinutes', e.target.value)}
            placeholder="e.g. 30"
          />
        </div>

        {/* Modality */}
        <div>
          <label className="form-label" style={{ marginBottom: '0.4rem', display: 'block' }}>Program format</label>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {(['in-person', 'virtual', 'either'] as const).map((m) => (
              <button
                key={m}
                type="button"
                className={`chip ${data.modalityPreference === m ? 'selected' : ''}`}
                onClick={() => update('modalityPreference', m)}
              >
                {m === 'in-person' ? 'In person' : m === 'virtual' ? 'Virtual / online' : 'Either is fine'}
              </button>
            ))}
          </div>
        </div>
      </div>
      <StepNav onNext={onNext} onBack={onBack} canNext={true} />
    </div>
  )
}

// ─── Review step ──────────────────────────────────────────────────────────────
function ReviewStep({ data, onFinish, onBack, isChild }: {
  data: OnboardingData
  onFinish: () => void
  onBack: () => void
  isChild: boolean
}) {
  const name = data.preferredName || (isChild ? 'your child' : 'you')
  const summary = buildPreviewSummary(data, isChild)

  return (
    <div>
      <p className="onboarding-step-label">Review</p>
      <h2 className="onboarding-question">Here's what we know so far</h2>
      <p className="onboarding-hint">You can edit any of this after you finish.</p>

      <div className="summary-card" style={{ marginBottom: '1.5rem' }}>
        <h3>Your opportunity profile for {name}</h3>
        <p className="summary-text">{summary}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {data.interests.length > 0 && (
          <SummaryRow label="Interests" value={data.interests.join(', ')} />
        )}
        {data.goals.length > 0 && (
          <SummaryRow label="Goals" value={data.goals.join(', ')} />
        )}
        {data.availableDays.length > 0 && (
          <SummaryRow label="Available days" value={data.availableDays.join(', ')} />
        )}
        {data.neighborhood && (
          <SummaryRow label="Neighborhood" value={data.neighborhood} />
        )}
        <SummaryRow label="Cost preference" value={data.budgetFreeOnly ? 'Free only' : 'Open to all'} />
      </div>

      <div className="alert alert-info" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}>
        Your profile is saved locally on this device. Create an account later to sync it across devices and unlock more features.
      </div>

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button className="btn btn-outline" onClick={onBack}>← Back</button>
        <button className="btn btn-primary btn-lg" style={{ flex: 1, justifyContent: 'center' }} onClick={onFinish}>
          Find My Opportunities →
        </button>
      </div>
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.875rem' }}>
      <span style={{ fontWeight: 600, color: 'var(--gray-600)', minWidth: 110 }}>{label}:</span>
      <span style={{ color: 'var(--gray-800)' }}>{value}</span>
    </div>
  )
}

// ─── Step navigation ──────────────────────────────────────────────────────────
function StepNav({ onNext, onBack, canNext }: { onNext: () => void; onBack: () => void; canNext: boolean }) {
  return (
    <div style={{ display: 'flex', gap: '0.75rem' }}>
      <button className="btn btn-outline" onClick={onBack}>← Back</button>
      <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={onNext} disabled={!canNext}>
        Continue →
      </button>
    </div>
  )
}

// ─── Summary builder ──────────────────────────────────────────────────────────
function buildPreviewSummary(data: OnboardingData, isChild: boolean): string {
  const subject = isChild ? (data.preferredName || 'Your child') : (data.preferredName || 'You')
  const parts: string[] = []

  if (data.interests.length > 0 && !data.interests.includes("I'm still figuring it out")) {
    const listed = data.interests.slice(0, 3).join(', ')
    parts.push(`${subject} ${isChild ? 'enjoys' : 'enjoy'} ${listed}`)
  } else if (data.interests.includes("I'm still figuring it out")) {
    parts.push(`${subject} ${isChild ? 'is' : 'are'} still exploring interests`)
  }

  if (data.previousExperiences.length > 0 && !data.previousExperiences.includes('No prior program experience')) {
    const exp = data.previousExperiences.slice(0, 2).join(' and ')
    parts.push(`${isChild ? 'has' : 'have'} experience with ${exp}`)
  }

  if (data.goals.length > 0 && !data.goals.includes("I'm not sure yet")) {
    parts.push(`and ${isChild ? 'is' : 'are'} looking to ${data.goals[0].toLowerCase()}`)
  }

  if (data.neighborhood) {
    parts.push(`near ${data.neighborhood}`)
  }

  if (data.availableDays.length > 0) {
    const days = data.availableDays.length <= 3 ? data.availableDays.join(', ') : `${data.availableDays.length} days a week`
    parts.push(`available ${days}`)
  }

  if (data.budgetFreeOnly) {
    parts.push('looking for free programs')
  }

  return parts.length > 0 ? parts.join(', ') + '.' : 'Complete your profile to get personalized recommendations.'
}
