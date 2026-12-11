// ─── Program geocoding ────────────────────────────────────────────────────────
// Resolves a program's neighborhood/city to lat/lng using the locations dataset.
// Falls back to city-center coordinates when a specific neighborhood is unknown.
// Straight-line distances are calculated using the Haversine formula.
// Source: community area centroids from City of Chicago GIS data (via locations.ts)

import { COMMUNITY_AREAS, NEIGHBORHOOD_ALIASES, type LocationEntry } from '../data/locations'
import type { Program, ProgramLocation } from '../types'

// ── Known city centers ─────────────────────────────────────────────────────────
const CITY_CENTERS: Record<string, { lat: number; lng: number; label: string }> = {
  chicago:          { lat: 41.8827, lng: -87.6278, label: 'Chicago' },
  champaign:        { lat: 40.1164, lng: -88.2434, label: 'Champaign' },
  urbana:           { lat: 40.1106, lng: -88.2073, label: 'Urbana' },
  'champaign-urbana': { lat: 40.1106, lng: -88.2073, label: 'Champaign–Urbana' },
}

// ── All searchable location entries ───────────────────────────────────────────
const ALL_ENTRIES: LocationEntry[] = [...COMMUNITY_AREAS, ...NEIGHBORHOOD_ALIASES]

// Normalize a string for fuzzy matching
function normalize(s: string): string {
  return s.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

// Find the best location entry for a given name
function findLocationEntry(name: string): LocationEntry | null {
  if (!name) return null
  const q = normalize(name)

  // Skip generic citywide phrases
  if (/citywide|multiple|all of chicago|select|various/i.test(q)) return null

  // Exact name match first
  for (const entry of ALL_ENTRIES) {
    if (normalize(entry.name) === q) return entry
    if (entry.aliases.some(a => normalize(a) === q)) return entry
  }

  // Partial name match
  for (const entry of ALL_ENTRIES) {
    if (normalize(entry.name).includes(q) || q.includes(normalize(entry.name))) return entry
    if (entry.aliases.some(a => normalize(a).includes(q) || q.includes(normalize(a)))) return entry
  }

  return null
}

// ── Public: resolve a program location to coordinates ─────────────────────────
export interface ResolvedLocation {
  lat: number
  lng: number
  label: string
  /** true = we found the specific neighborhood; false = fell back to city center */
  precise: boolean
}

export function resolveLocation(loc: ProgramLocation): ResolvedLocation | null {
  const city = loc.city?.toLowerCase() ?? ''

  // Try neighborhood first
  const entry = findLocationEntry(loc.neighborhood)
  if (entry?.lat && entry.lng) {
    return { lat: entry.lat, lng: entry.lng, label: entry.name, precise: true }
  }

  // Try city center
  const cityKey = Object.keys(CITY_CENTERS).find(k => city.includes(k))
  if (cityKey) {
    const center = CITY_CENTERS[cityKey]
    return { lat: center.lat, lng: center.lng, label: center.label, precise: false }
  }

  return null
}

// ── Resolve the best single coordinate for a program ─────────────────────────
export function resolveProgramCoord(program: Program): ResolvedLocation | null {
  // Try each location, prefer precise
  const realLocs = program.locations.filter(l => !l.virtual)
  for (const loc of realLocs) {
    const resolved = resolveLocation(loc)
    if (resolved?.precise) return resolved
  }
  // Fall back to imprecise
  for (const loc of realLocs) {
    const resolved = resolveLocation(loc)
    if (resolved) return resolved
  }
  return null
}

// ── Haversine straight-line distance ─────────────────────────────────────────
// Returns distance in miles between two lat/lng points.
export function haversineDistance(
  lat1: number, lng1: number,
  lat2: number, lng2: number
): number {
  const R = 3958.8 // Earth radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2
  return R * 2 * Math.asin(Math.sqrt(a))
}

// Format a distance for display
export function formatDistance(miles: number): string {
  if (miles < 0.1) return 'Less than 0.1 mi'
  if (miles < 10) return `${miles.toFixed(1)} mi`
  return `${Math.round(miles)} mi`
}

// Estimated walk/transit time labels (straight-line, not routing)
export function distanceToTimeLabel(miles: number): string {
  if (miles < 0.3) return '~5 min walk'
  if (miles < 0.6) return '~10–15 min walk'
  if (miles < 1.5) return '~15–25 min transit'
  if (miles < 5) return '~20–40 min transit'
  if (miles < 10) return '~30–60 min transit'
  return 'Over 1 hr'
}
