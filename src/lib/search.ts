import Fuse from 'fuse.js'
import type { Program, Organization, StudentProfile, ProgramMatch, SearchFilters } from '../types'
import { PROGRAMS, ORGANIZATIONS, getOrganizationById } from '../data/programs'
import { buildMatch, buildMatchFromFilters_public } from './matching'

// ─── Build a combined searchable record ──────────────────────────────────────
interface SearchRecord {
  program: Program
  organization: Organization
  // Flattened fields for Fuse indexing
  _name: string
  _orgName: string
  _desc: string
  _tags: string
  _interests: string
}

function buildSearchRecords(): SearchRecord[] {
  return PROGRAMS
    .filter(p => p.listingType === 'real')
    .map(p => {
      const org = getOrganizationById(p.organizationId)
      if (!org) return null
      return {
        program: p,
        organization: org,
        _name: p.name,
        _orgName: org.name,
        _desc: p.shortDescription,
        _tags: p.tags.join(' '),
        _interests: p.interestsSupported.join(' '),
      }
    })
    .filter(Boolean) as SearchRecord[]
}

const SEARCH_RECORDS = buildSearchRecords()

// ─── Fuse.js instance ─────────────────────────────────────────────────────────
export const SEARCH_INDEX = new Fuse(SEARCH_RECORDS, {
  keys: [
    { name: '_name',      weight: 0.35 },
    { name: '_orgName',   weight: 0.25 },
    { name: '_interests', weight: 0.20 },
    { name: '_tags',      weight: 0.15 },
    { name: '_desc',      weight: 0.05 },
  ],
  threshold: 0.4,
  includeScore: true,
  minMatchCharLength: 2,
})

// ─── Main search function ─────────────────────────────────────────────────────
export function searchPrograms(
  query: string,
  filters: SearchFilters,
  profile?: StudentProfile
): ProgramMatch[] {
  // Start with query results or all real programs
  let records: SearchRecord[]

  if (query.trim().length >= 2) {
    const fuseResults = SEARCH_INDEX.search(query.trim())
    records = fuseResults.map(r => r.item)
  } else {
    records = SEARCH_RECORDS
  }

  // Apply region filter
  if (filters.region && filters.region !== 'both') {
    records = records.filter(r =>
      r.program.region === filters.region || r.program.region === 'both'
    )
  }

  // Apply structured filters
  records = records.filter(r => {
    const p = r.program

    // Cost
    if (filters.freeOnly && p.cost !== 'free' && !(typeof p.cost === 'number' && p.cost === 0)) {
      return false
    }

    // Age
    if (filters.minAge !== undefined && p.maxAge !== undefined && p.maxAge < filters.minAge) return false
    if (filters.maxAge !== undefined && p.minAge !== undefined && p.minAge > filters.maxAge) return false

    // Enrollment
    if (filters.enrollmentStatuses.length > 0 && !filters.enrollmentStatuses.includes(p.enrollmentStatus)) {
      return false
    }

    // Modality
    if (filters.modality === 'virtual' && !p.locations.some(l => l.virtual)) return false
    if (filters.modality === 'in-person' && !p.locations.some(l => !l.virtual)) return false

    // Beginner
    if (filters.beginnerFriendly && !p.beginnerFriendly) return false

    // Interests
    if (filters.interests.length > 0) {
      if (!filters.interests.some(i => p.interestsSupported.includes(i))) return false
    }

    // Goals
    if (filters.goals.length > 0) {
      if (!filters.goals.some(g => p.goalsSupported.includes(g))) return false
    }

    // Days
    if (filters.days.length > 0 && p.schedule.days.length > 0) {
      if (!filters.days.some(d => p.schedule.days.includes(d))) return false
    }

    return true
  })

  // Build ProgramMatch objects
  return records
    .map(r => {
      if (profile) {
        return buildMatch(r.program, profile)
      }
      return buildMatchFromFilters_public(r.program, r.organization, filters)
    })
    .filter(Boolean) as ProgramMatch[]
}
