import type {
  Program,
  Organization,
  StudentProfile,
  ProgramMatch,
  MatchReason,
  MatchWarning,
  SearchFilters,
} from '../types'
import { PROGRAMS, SAMPLE_PROGRAMS, getOrganizationById } from '../data/programs'

// ─── Core matching logic ──────────────────────────────────────────────────────
export function matchPrograms(
  profile: StudentProfile,
  options: { includeDemo?: boolean; includeSample?: boolean } = {}
): ProgramMatch[] {
  const { includeDemo = false, includeSample = false } = options

  const allPrograms = includeSample || includeDemo
    ? [...PROGRAMS, ...SAMPLE_PROGRAMS]
    : PROGRAMS

  const results = allPrograms
    .filter((p) => {
      if (p.listingType === 'demo' && !includeDemo) return false
      if (p.listingType === 'sample' && !includeSample) return false
      return true
    })
    .map((program) => buildMatch(program, profile))
    .filter((m) => m !== null) as ProgramMatch[]

  return results.sort((a, b) => b.reasons.length - a.reasons.length)
}

export function buildMatch(
  program: Program,
  profile: StudentProfile
): ProgramMatch | null {
  const org = getOrganizationById(program.organizationId)
  if (!org) return null

  const reasons: MatchReason[] = []
  const warnings: MatchWarning[] = []
  let eligibilityConfirmed = true

  // ── Age eligibility ─────────────────────────────────────────────────────
  if (profile.age !== undefined) {
    if (program.minAge !== undefined && profile.age < program.minAge) return null
    if (program.maxAge !== undefined && profile.age > program.maxAge) return null
  } else if (program.minAge !== undefined || program.maxAge !== undefined) {
    warnings.push({
      type: 'age-unconfirmed',
      label: 'Age eligibility has not been confirmed for your profile.',
    })
    eligibilityConfirmed = false
  }

  // ── Cost preference ─────────────────────────────────────────────────────
  if (profile.budgetFreeOnly && program.cost !== 'free') {
    // Only exclude if cost is a known non-zero number
    if (typeof program.cost === 'number' && program.cost > 0) return null
  }
  if (program.cost === 'free' || (typeof program.cost === 'number' && program.cost === 0)) {
    reasons.push({ type: 'cost', label: 'Free program' })
  }

  // ── Interest match ───────────────────────────────────────────────────────
  const interestMatches = profile.interests.filter((i) =>
    program.interestsSupported.includes(i)
  )
  for (const interest of interestMatches) {
    reasons.push({ type: 'interest', label: `Matches your interest in ${interest}` })
  }

  // ── Explore match ────────────────────────────────────────────────────────
  const exploreMatches = profile.newActivitiesToExplore.filter((i) =>
    program.interestsSupported.includes(i)
  )
  for (const activity of exploreMatches) {
    if (!interestMatches.includes(activity)) {
      reasons.push({ type: 'interest', label: `Aligns with your interest in exploring ${activity}` })
    }
  }

  // ── Goal match ───────────────────────────────────────────────────────────
  const goalMatches = profile.goals.filter((g) => program.goalsSupported.includes(g))
  for (const goal of goalMatches) {
    reasons.push({ type: 'goal', label: `Supports your goal: ${goal}` })
  }

  // ── Beginner friendly ───────────────────────────────────────────────────
  if (program.beginnerFriendly) {
    reasons.push({ type: 'beginner', label: 'Accepts beginners' })
  }

  // ── Schedule match ───────────────────────────────────────────────────────
  if (program.schedule.days.length > 0 && profile.availableDays.length > 0) {
    const dayMatch = profile.availableDays.some((d) =>
      program.schedule.days.includes(d)
    )
    if (dayMatch) {
      reasons.push({ type: 'schedule', label: 'Meets on your available days' })
    }
  } else if (program.schedule.days.length === 0) {
    warnings.push({
      type: 'schedule-unconfirmed',
      label: 'Schedule needs confirmation with the organization.',
    })
  }

  // ── Enrollment status ────────────────────────────────────────────────────
  if (program.enrollmentStatus === 'unknown') {
    warnings.push({
      type: 'enrollment-unknown',
      label: 'Enrollment status is unknown — check the official site.',
    })
    eligibilityConfirmed = false
  }

  // ── Deadline ────────────────────────────────────────────────────────────
  if (!program.applicationDeadline) {
    warnings.push({
      type: 'deadline-unknown',
      label: 'Application deadline is not confirmed.',
    })
  }

  // ── Neighborhood / location ──────────────────────────────────────────────
  if (profile.neighborhood) {
    const locMatch = program.locations.some(
      (l) =>
        l.neighborhood === profile.neighborhood ||
        l.neighborhood === 'Citywide Chicago' ||
        l.neighborhood.toLowerCase().includes('citywide')
    )
    if (locMatch) {
      reasons.push({ type: 'location', label: `Available in or near ${profile.neighborhood}` })
    } else {
      warnings.push({
        type: 'travel-unknown',
        label: 'Travel time to this program has not been calculated.',
      })
    }
  }

  return { program, organization: org, reasons, warnings, eligibilityConfirmed }
}

// ─── Filter-based search (non-AI) ────────────────────────────────────────────
export function filterPrograms(filters: SearchFilters): ProgramMatch[] {
  return PROGRAMS
    .filter((p) => {
      // Listing type
      if (!filters.listingTypes.includes(p.listingType)) return false

      // Cost
      if (filters.freeOnly && p.cost !== 'free' && !(typeof p.cost === 'number' && p.cost === 0)) {
        return false
      }
      if (filters.maxCost !== undefined && typeof p.cost === 'number' && p.cost > filters.maxCost) {
        return false
      }

      // Age
      if (filters.minAge !== undefined && p.maxAge !== undefined && p.maxAge < filters.minAge) {
        return false
      }
      if (filters.maxAge !== undefined && p.minAge !== undefined && p.minAge > filters.maxAge) {
        return false
      }

      // Enrollment
      if (
        filters.enrollmentStatuses.length > 0 &&
        !filters.enrollmentStatuses.includes(p.enrollmentStatus)
      ) {
        return false
      }

      // Modality
      if (filters.modality === 'virtual') {
        if (!p.locations.some((l) => l.virtual)) return false
      }
      if (filters.modality === 'in-person') {
        if (!p.locations.some((l) => !l.virtual)) return false
      }

      // Beginner
      if (filters.beginnerFriendly && !p.beginnerFriendly) return false

      // Interests
      if (filters.interests.length > 0) {
        const hasInterest = filters.interests.some((i) => p.interestsSupported.includes(i))
        if (!hasInterest) return false
      }

      // Goals
      if (filters.goals.length > 0) {
        const hasGoal = filters.goals.some((g) => p.goalsSupported.includes(g))
        if (!hasGoal) return false
      }

      // Days
      if (filters.days.length > 0 && p.schedule.days.length > 0) {
        const hasDay = filters.days.some((d) => p.schedule.days.includes(d))
        if (!hasDay) return false
      }

      return true
    })
    .map((program) => {
      const org = getOrganizationById(program.organizationId)
      if (!org) return null
      return buildMatchFromFilters(program, org, filters)
    })
    .filter(Boolean) as ProgramMatch[]
}

// Exported alias for search.ts
export function buildMatchFromFilters_public(
  program: Program,
  org: Organization,
  filters: SearchFilters
): ProgramMatch {
  return buildMatchFromFilters(program, org, filters)
}

function buildMatchFromFilters(
  program: Program,
  org: Organization,
  filters: SearchFilters
): ProgramMatch {
  const reasons: MatchReason[] = []
  const warnings: MatchWarning[] = []

  if (program.cost === 'free') reasons.push({ type: 'cost', label: 'Free program' })
  if (program.beginnerFriendly) reasons.push({ type: 'beginner', label: 'Accepts beginners' })

  for (const interest of filters.interests) {
    if (program.interestsSupported.includes(interest)) {
      reasons.push({ type: 'interest', label: `Matches interest in ${interest}` })
    }
  }
  for (const goal of filters.goals) {
    if (program.goalsSupported.includes(goal)) {
      reasons.push({ type: 'goal', label: `Supports goal: ${goal}` })
    }
  }

  if (program.enrollmentStatus === 'unknown') {
    warnings.push({ type: 'enrollment-unknown', label: 'Enrollment status unknown.' })
  }
  if (program.schedule.days.length === 0) {
    warnings.push({ type: 'schedule-unconfirmed', label: 'Schedule needs confirmation.' })
  }

  return {
    program,
    organization: org,
    reasons,
    warnings,
    eligibilityConfirmed: program.enrollmentStatus !== 'unknown',
  }
}

// ─── Alternatives (referral fallback) ────────────────────────────────────────
export function getAlternatives(
  excludeProgramId: string,
  profile: StudentProfile,
  limit = 3
): ProgramMatch[] {
  return matchPrograms(profile, { includeSample: false, includeDemo: false })
    .filter((m) => m.program.id !== excludeProgramId)
    .slice(0, limit)
}

// ─── Demo student profile ─────────────────────────────────────────────────────
export const DEMO_STUDENT: StudentProfile = {
  id: 'demo-student-alex',
  preferredName: 'Alex',
  age: 16,
  grade: '10th',
  neighborhood: 'Lawndale (North)',
  interests: ['Basketball', 'Video Editing', 'Filmmaking'],
  goals: ['Find mentorship', 'Build a career path', 'Explore new interests'],
  previousExperiences: ['Sports teams', 'School clubs'],
  newActivitiesToExplore: ['Coding / Programming', 'Photography'],
  availableDays: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
  availableTimes: ['Afternoon (12pm–5pm)'],
  preferredStartPeriod: 'As soon as possible',
  budgetFreeOnly: true,
  interestedInPaid: true,
  maxTravelMinutes: 45,
  modalityPreference: 'in-person',
  savedProgramIds: [],
  feedbackByProgramId: {},
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}
