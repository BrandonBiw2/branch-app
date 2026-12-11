import React from 'react'
import { Link } from 'react-router-dom'
import { Bookmark } from 'lucide-react'
import { useAppStore, useActiveProfile } from '../store/appStore'
import { buildMatch } from '../lib/matching'
import { getProgramById, getOrganizationById } from '../data/programs'
import { ProgramCard } from '../components/ProgramCard'
import { EmptyState } from '../components/ui'

export default function SavedPage() {
  const activeProfile = useActiveProfile()
  const { onboardingComplete } = useAppStore()

  if (!onboardingComplete || !activeProfile) {
    return (
      <div className="page container">
        <div className="page-header" style={{ marginBottom: '1.25rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Saved</h1>
        </div>
        <EmptyState
          icon={<Bookmark size={40} />}
          title="Create a profile first"
          body="Complete onboarding to save and track opportunities."
          action={<Link to="/onboarding" className="btn btn-primary btn-sm">Get started</Link>}
        />
      </div>
    )
  }

  const savedPrograms = activeProfile.savedProgramIds
    .map((id) => {
      const program = getProgramById(id)
      if (!program) return null
      const org = getOrganizationById(program.organizationId)
      if (!org) return null
      return buildMatch(program, activeProfile)
    })
    .filter(Boolean) as NonNullable<ReturnType<typeof buildMatch>>[]

  return (
    <div className="page">
      <div className="page-header" style={{ marginBottom: '1.25rem' }}>
        <div className="container">
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
            Saved Programs
          </h1>
          <p style={{ fontSize: '0.875rem', opacity: 0.75, marginTop: '0.25rem' }}>
            {activeProfile.preferredName}'s saved opportunities
          </p>
        </div>
      </div>

      <div className="container">
        {savedPrograms.length === 0 ? (
          <EmptyState
            icon={<Bookmark size={40} />}
            title="No saved programs yet"
            body="Browse programs and tap the bookmark icon to save ones you're interested in."
            action={<Link to="/explore" className="btn btn-primary btn-sm">Browse programs</Link>}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {savedPrograms.map((m) => (
              <ProgramCard key={m.program.id} match={m} showReasons />
            ))}
          </div>
        )}

        <div className="alert alert-info" style={{ marginTop: '1.5rem', fontSize: '0.825rem' }}>
          <strong>Storage note:</strong> Saved programs are stored locally on this device.
          Create an account (coming in Stage 2) to sync them across devices.
        </div>
      </div>
    </div>
  )
}
