import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Play, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react'
import { useAppStore } from '../store/appStore'
import { DEMO_STUDENT } from '../lib/matching'
import { matchPrograms, buildMatch } from '../lib/matching'
import { getProgramById, getOrganizationById } from '../data/programs'
import { ProgramCard } from '../components/ProgramCard'

const DEMO_STEPS = [
  {
    id: 'intro',
    title: 'Demo: Branch Walkthrough',
    desc: 'This demonstration uses a fictional student profile. No real personal information is used.',
  },
  {
    id: 'profile',
    title: 'Step 1: Meet Alex',
    desc: "Alex is a fictional 16-year-old from North Lawndale. Alex enjoys basketball and video editing, has participated in school activities, and wants mentorship and career exposure. Alex needs a free program on weekday afternoons.",
  },
  {
    id: 'recommendations',
    title: 'Step 2: Personalized Recommendations',
    desc: "Based on Alex's profile, Branch finds programs that match interests, availability, and cost preference.",
  },
  {
    id: 'alternative',
    title: 'Step 3: Finding an Alternative',
    desc: "The basketball & mentorship sample program shows as a waitlist. Branch shows alternatives.",
  },
  {
    id: 'inquiry',
    title: 'Step 4: Preparing an Inquiry',
    desc: "Alex decides to send an inquiry to the film workshop. The platform shows a preview of exactly what will be shared and asks for consent.",
  },
  {
    id: 'org-view',
    title: 'Step 5: Organization View (Demo)',
    desc: "Here's what the organization side would look like. Inquiry management, status updates, and responses. (Stage 2 feature — shown here as a UI preview.)",
  },
  {
    id: 'done',
    title: 'Demo complete',
    desc: "You've seen the core Branch workflow. Ready to find real opportunities?",
  },
]

export default function DemoPage() {
  const { activateDemoMode, demoModeActive } = useAppStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)

  const currentStep = DEMO_STEPS[step]
  const isLast = step === DEMO_STEPS.length - 1

  const demoMatches = matchPrograms(DEMO_STUDENT, { includeSample: true, includeDemo: true })
  const filmProgram = demoMatches.find((m) => m.program.id === 'sample-film-workshop')
  const basketballProgram = demoMatches.find((m) => m.program.id === 'sample-basketball-mentorship')
  const alternatives = demoMatches.filter((m) => m.program.id !== 'sample-basketball-mentorship').slice(0, 2)

  const start = () => {
    activateDemoMode()
    setStep(1)
  }

  return (
    <div className="page">
      <div className="page-header" style={{ marginBottom: '1.25rem' }}>
        <div className="container">
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Play size={22} style={{ color: 'var(--orange)' }} /> Demo Mode
          </h1>
          <p style={{ fontSize: '0.875rem', opacity: 0.75, marginTop: '0.25rem' }}>
            All profiles and programs in this walkthrough are fictional
          </p>
        </div>
      </div>

      <div className="container">
        {/* Progress */}
        {step > 0 && (
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--gray-500)', marginBottom: '0.4rem' }}>
              <span>Step {step} of {DEMO_STEPS.length - 1}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(step / (DEMO_STEPS.length - 1)) * 100}%` }} />
            </div>
          </div>
        )}

        <div className="card card-body" style={{ marginBottom: '1.25rem' }}>
          <h2 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>{currentStep.title}</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', lineHeight: 1.65 }}>{currentStep.desc}</p>
        </div>

        {/* Step-specific content */}
        {step === 0 && (
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--gray-500)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
              This walkthrough demonstrates onboarding, recommendations, program details, inquiries, and the organization view — all using sample data.
            </p>
            <button className="btn btn-primary btn-lg" onClick={start}>
              Start demo <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="card card-body" style={{ background: 'var(--navy)', color: 'var(--white)' }}>
            <h3 style={{ fontSize: '0.8rem', fontWeight: 600, opacity: 0.75, marginBottom: '0.5rem' }}>FICTIONAL PROFILE</h3>
            <p style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.4rem' }}>Alex · 16 · 10th grade · North Lawndale</p>
            <p style={{ fontSize: '0.9rem', opacity: 0.9, lineHeight: 1.6 }}>
              {DEMO_STUDENT.preferredName} enjoys basketball, video editing, and filmmaking. Has participated in sports teams and school clubs. Wants mentorship and career exposure. Looking for free programs, available Monday, Wednesday, Thursday, and Friday afternoons. Max travel: 45 minutes.
            </p>
          </div>
        )}

        {step === 2 && demoMatches.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>
              Each recommendation shows why it matches Alex's profile:
            </p>
            {demoMatches.slice(0, 3).map((m) => (
              <ProgramCard key={m.program.id} match={m} showReasons />
            ))}
          </div>
        )}

        {step === 3 && (
          <div>
            {basketballProgram && (
              <div style={{ marginBottom: '1rem' }}>
                <div className="alert alert-warn" style={{ marginBottom: '0.75rem', fontSize: '0.875rem' }}>
                  The basketball program is currently on the <strong>waitlist</strong>.
                </div>
                <ProgramCard match={basketballProgram} showReasons compact />
              </div>
            )}
            <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.75rem' }}>
              Alternatives based on Alex's profile:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {alternatives.map((m) => (
                <ProgramCard key={m.program.id} match={m} showReasons compact />
              ))}
            </div>
          </div>
        )}

        {step === 4 && filmProgram && (
          <div>
            <ProgramCard match={filmProgram} showReasons compact />
            <div className="card card-body" style={{ marginTop: '1rem', background: 'var(--gray-50)' }}>
              <h3 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.95rem' }}>Inquiry preview (what would be shared)</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.875rem' }}>
                {[
                  ['Name', 'Alex (first name only)'],
                  ['Age', '16'],
                  ['Interests', 'Basketball, Video Editing, Filmmaking'],
                  ['Available days', 'Monday, Wednesday, Thursday, Friday'],
                  ['Question', "Is this program still accepting applications? I'm interested in filmmaking and want to learn more."],
                  ['Contact method', 'Email'],
                ].map(([label, value]) => (
                  <div key={label} style={{ display: 'flex', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 600, color: 'var(--gray-500)', minWidth: 110 }}>{label}:</span>
                    <span style={{ color: 'var(--gray-800)' }}>{value}</span>
                  </div>
                ))}
              </div>
              <div className="alert alert-info" style={{ marginTop: '1rem', fontSize: '0.82rem' }}>
                In Stage 1, this is saved as a draft. Stage 2 will enable actual delivery after the organization backend is configured.
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="card card-body" style={{ background: 'var(--gray-50)' }}>
            <div className="badge badge-demo" style={{ marginBottom: '0.75rem' }}>Organization Demo View — Stage 2 Preview</div>
            <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}>Inquiry from Alex</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', marginBottom: '1rem' }}>
              {[
                ['Program', 'West Side Film & Video Workshop (sample)'],
                ['Student', 'Alex, 16'],
                ['Status', 'Acknowledged'],
                ['Message', "Is this program still accepting applications? I'm interested in filmmaking."],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--gray-500)', minWidth: 80 }}>{label}:</span>
                  <span style={{ color: 'var(--gray-800)' }}>{value}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge badge-green">Acknowledged</span>
              <button className="btn btn-outline btn-sm">Reply</button>
              <button className="btn btn-ghost btn-sm">Refer to another program</button>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)', marginTop: '0.75rem' }}>
              This is a UI preview. The organization workspace (Stage 2) requires authenticated organization accounts and an email/messaging backend.
            </p>
          </div>
        )}

        {step === DEMO_STEPS.length - 1 && (
          <div style={{ textAlign: 'center' }}>
            <CheckCircle size={40} style={{ color: 'var(--green)', margin: '0 auto 0.75rem' }} />
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1rem' }}>
              <Link to="/" className="btn btn-primary">Go to For You →</Link>
              <Link to="/explore" className="btn btn-outline">Browse programs</Link>
            </div>
          </div>
        )}

        {/* Navigation */}
        {step > 0 && (
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
            <button className="btn btn-outline" onClick={() => setStep(step - 1)}>
              <ArrowLeft size={15} /> Back
            </button>
            {!isLast && (
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(step + 1)}>
                Next <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
