import type { StudentProfile } from '../types'

export function generateProfileSummary(profile: Partial<StudentProfile>): string {
  const name = profile.preferredName || 'You'
  const parts: string[] = []

  const interests = profile.interests ?? []
  const goals = profile.goals ?? []
  const experiences = profile.previousExperiences ?? []
  const explore = profile.newActivitiesToExplore ?? []

  if (interests.length > 0 && !interests.includes("I'm still figuring it out")) {
    const listed = interests.slice(0, 3).join(', ')
    parts.push(`${name} enjoy${name !== 'You' ? 's' : ''} ${listed}`)
  } else if (interests.includes("I'm still figuring it out")) {
    parts.push(`${name === 'You' ? 'You are' : `${name} is`} still exploring interests`)
  }

  if (experiences.length > 0 && !experiences.includes('No prior program experience')) {
    parts.push(`ha${name !== 'You' ? 's' : 've'} experience with ${experiences.slice(0, 2).join(' and ')}`)
  }

  if (explore.length > 0) {
    parts.push(`want${name !== 'You' ? 's' : ''} to explore ${explore.slice(0, 2).join(' and ')}`)
  }

  if (goals.length > 0 && !goals.includes("I'm not sure yet")) {
    parts.push(`and ${name === 'You' ? 'are' : 'is'} looking to ${goals[0].toLowerCase()}`)
  }

  const locationParts: string[] = []
  if (profile.budgetFreeOnly) locationParts.push('free')
  if (profile.availableDays && profile.availableDays.length > 0) {
    const days =
      profile.availableDays.length <= 3
        ? profile.availableDays.join(', ')
        : 'weekday'
    locationParts.push(`${days}`)
  }
  if (profile.availableTimes && profile.availableTimes.length > 0) {
    const times = profile.availableTimes[0].toLowerCase().replace(/\s*\(.*\)/, '')
    locationParts.push(times)
  }
  if (profile.neighborhood) locationParts.push(`opportunities near ${profile.neighborhood}`)

  if (locationParts.length > 0) {
    parts.push(`looking for ${locationParts.join(', ')} opportunities`)
  }

  if (parts.length === 0) return 'Complete your profile to get personalized recommendations.'
  return parts.join(', ') + '.'
}
