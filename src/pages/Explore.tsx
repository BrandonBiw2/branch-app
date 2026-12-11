import React, { useState, useMemo, useEffect, useCallback, lazy, Suspense } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, MapPin, List, Map as MapIcon } from 'lucide-react'
import { matchPrograms } from '../lib/matching'
import { searchPrograms } from '../lib/search'
import { resolveProgramCoord, haversineDistance } from '../lib/geocode'
import { useActiveProfile, useAppStore } from '../store/appStore'
import { useGeolocation } from '../components/LocationSearch'
import { ProgramCard } from '../components/ProgramCard'
import { AskFAB } from '../components/AskFAB'
import { EmptyState } from '../components/ui'
import type { SearchFilters, EnrollmentStatus, Region } from '../types'
import { INTEREST_OPTIONS, DAY_OPTIONS } from '../types'
import { clsx } from 'clsx'

// Lazy-load the map component so it only imports Leaflet when needed
const ProgramMap = lazy(() =>
  import('../components/ProgramMap').then(m => ({ default: m.ProgramMap }))
)

const DEFAULT_FILTERS: SearchFilters = {
  interests: [],
  goals: [],
  neighborhoods: [],
  days: [],
  times: [],
  freeOnly: false,
  enrollmentStatuses: [],
  modality: '',
  listingTypes: ['real'],
}

const REGION_LABELS: Record<Region, string> = {
  chicago: 'Chicago',
  'champaign-urbana': 'Champaign–Urbana',
  both: 'Both regions',
}

// ─── Synonym resolution ───────────────────────────────────────────────────────
const SYNONYMS: Record<string, string> = {
  hoops: 'basketball', 'b-ball': 'basketball', bball: 'basketball',
  futbol: 'soccer', 'soccer ball': 'soccer',
  coding: 'coding', programming: 'coding', code: 'coding', 'comp sci': 'coding',
  'film making': 'filmmaking', filmmaking: 'filmmaking', video: 'video editing',
  'college prep': 'college', scholarship: 'college', 'college access': 'college',
  mentor: 'mentoring', mentorship: 'mentoring',
  art: 'arts', painting: 'arts', drawing: 'arts',
  music: 'music', singing: 'music', 'song writing': 'songwriting',
  stem: 'stem', science: 'science', math: 'math',
  dance: 'dance', theater: 'theater', acting: 'theater',
}

function normalizeQuery(q: string): string {
  const lower = q.toLowerCase().trim()
  return SYNONYMS[lower] ?? lower
}

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeProfile = useActiveProfile()
  const { region: globalRegion } = useAppStore()
  const { geoState, requestLocation } = useGeolocation()

  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [mapRevealKey, setMapRevealKey] = useState(0)
  const [filters, setFilters] = useState<SearchFilters>(() => {
    const interestsParam = searchParams.get('interests') ?? searchParams.get('interest') ?? ''
    const freeParam = searchParams.get('freeOnly') === 'true' || searchParams.get('free') === 'true'
    const regionParam = searchParams.get('region') as Region | null
    return {
      ...DEFAULT_FILTERS,
      interests: interestsParam ? interestsParam.split(',').filter(Boolean) : [],
      freeOnly: freeParam,
      region: regionParam ?? globalRegion,
    }
  })

  useEffect(() => {
    const q = searchParams.get('q')
    if (q !== null && q !== query) setQuery(q)
    const interestsParam = searchParams.get('interests') ?? searchParams.get('interest')
    if (interestsParam) setFilters(f => ({ ...f, interests: interestsParam.split(',').filter(Boolean) }))
    const freeParam = searchParams.get('freeOnly') === 'true' || searchParams.get('free') === 'true'
    if (freeParam) setFilters(f => ({ ...f, freeOnly: true }))
    const regionParam = searchParams.get('region') as Region | null
    if (regionParam) setFilters(f => ({ ...f, region: regionParam }))
  }, [searchParams.toString()])

  const updateUrl = useCallback((newQuery: string, newFilters: SearchFilters) => {
    const params = new URLSearchParams()
    if (newQuery.trim()) params.set('q', newQuery.trim())
    if (newFilters.interests.length > 0) params.set('interests', newFilters.interests.join(','))
    if (newFilters.freeOnly) params.set('freeOnly', 'true')
    if (newFilters.region && newFilters.region !== globalRegion) params.set('region', newFilters.region)
    setSearchParams(params, { replace: true })
  }, [globalRegion, setSearchParams])

  const updateFilter = <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => {
    setFilters(f => { const next = { ...f, [key]: value }; updateUrl(query, next); return next })
  }

  const toggleArrayFilter = (key: 'interests' | 'goals' | 'days' | 'enrollmentStatuses', value: string) => {
    setFilters(f => {
      const arr = f[key] as string[]
      const next = { ...f, [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value] }
      updateUrl(query, next)
      return next
    })
  }

  const handleQueryChange = (q: string) => { setQuery(q); updateUrl(q, filters) }

  const hasActiveFilters =
    filters.interests.length > 0 || filters.goals.length > 0 || filters.days.length > 0 ||
    filters.freeOnly || filters.enrollmentStatuses.length > 0 || filters.modality !== '' ||
    (filters.region && filters.region !== globalRegion)

  // User location from geolocation hook
  const userLat = geoState.status === 'success' ? geoState.lat : undefined
  const userLng = geoState.status === 'success' ? geoState.lng : undefined

  const results = useMemo(() => {
    const normalizedQuery = normalizeQuery(query)
    const filtersWithRegion: SearchFilters = { ...filters, region: filters.region ?? globalRegion, listingTypes: ['real'] }

    const hasStructuredFilters =
      filters.interests.length > 0 || filters.goals.length > 0 || filters.days.length > 0 ||
      filters.freeOnly || filters.enrollmentStatuses.length > 0 || filters.modality !== ''

    let matches = (normalizedQuery.trim().length >= 1 || hasStructuredFilters)
      ? searchPrograms(normalizedQuery, filtersWithRegion, activeProfile ?? undefined)
      : activeProfile
      ? (() => {
          let m = matchPrograms(activeProfile, { includeSample: false, includeDemo: false })
          const r = filters.region ?? globalRegion
          if (r !== 'both') m = m.filter(p => p.program.region === r || p.program.region === 'both')
          return m
        })()
      : searchPrograms('', filtersWithRegion)

    // Sort by distance if user location available
    if (userLat && userLng) {
      matches = [...matches].sort((a, b) => {
        const ca = resolveProgramCoord(a.program)
        const cb = resolveProgramCoord(b.program)
        if (!ca && !cb) return 0
        if (!ca) return 1
        if (!cb) return -1
        const da = haversineDistance(userLat, userLng, ca.lat, ca.lng)
        const db = haversineDistance(userLat, userLng, cb.lat, cb.lng)
        return da - db
      })
    }

    return matches
  }, [filters, query, activeProfile, globalRegion, userLat, userLng])

  const clearFilters = () => {
    setFilters({ ...DEFAULT_FILTERS, region: globalRegion })
    setSearchParams({}, { replace: true })
    setQuery('')
  }

  const activeRegion = filters.region ?? globalRegion

  // When a card in the list is clicked, highlight it on map
  const handleCardSelect = (id: string) => {
    setSelectedId(prev => prev === id ? null : id)
    if (viewMode === 'list') {
      // On mobile, switch to map to show selection
    }
  }

  return (
    <div className="page" style={{ paddingBottom: 0 }}>
      {/* ── Page header ─────────────────────────────────────────────────────── */}
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--white)' }}>Discover Programs</h1>

            {/* List / Map toggle */}
            <div style={{ display: 'flex', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1.5px solid rgba(255,255,255,0.25)', flexShrink: 0 }}>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '0.4rem 0.9rem', fontSize: '0.84rem', fontWeight: 600,
                  background: viewMode === 'list' ? 'rgba(255,255,255,0.18)' : 'transparent',
                  color: viewMode === 'list' ? 'var(--white)' : 'rgba(255,255,255,0.6)',
                  border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem',
                  transition: 'background 150ms',
                }}
                aria-pressed={viewMode === 'list'}
              >
                <List size={15} /> List
              </button>
              <button
                onClick={() => { setViewMode('map'); setMapRevealKey(k => k + 1) }}
                style={{
                  padding: '0.4rem 0.9rem', fontSize: '0.84rem', fontWeight: 600,
                  background: viewMode === 'map' ? 'rgba(255,255,255,0.18)' : 'transparent',
                  color: viewMode === 'map' ? 'var(--white)' : 'rgba(255,255,255,0.6)',
                  border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem',
                  transition: 'background 150ms',
                }}
                aria-pressed={viewMode === 'map'}
              >
                <MapIcon size={15} /> Map
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div style={{ position: 'relative', marginBottom: '0.75rem' }}>
            <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.6)', pointerEvents: 'none' }} />
            <input
              className="form-input"
              style={{ paddingLeft: '2.5rem', paddingRight: query ? '2.5rem' : '1rem', background: 'rgba(255,255,255,0.12)', border: '1.5px solid rgba(255,255,255,0.3)', color: 'var(--white)' }}
              placeholder="Try 'basketball', 'hoops', 'coding', 'free film program'…"
              value={query}
              onChange={e => handleQueryChange(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && updateUrl(query, filters)}
              aria-label="Search programs"
            />
            {query && (
              <button onClick={() => handleQueryChange('')} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.6)', background: 'none', border: 'none', cursor: 'pointer' }} aria-label="Clear search">
                <X size={15} />
              </button>
            )}
          </div>

          {/* Region chips + geolocation */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {(['chicago', 'champaign-urbana', 'both'] as Region[]).map(r => (
              <button
                key={r}
                onClick={() => updateFilter('region', r)}
                style={{
                  padding: '0.3rem 0.9rem', borderRadius: 'var(--radius-full)',
                  fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                  background: activeRegion === r ? 'var(--cobalt)' : 'rgba(255,255,255,0.12)',
                  color: activeRegion === r ? 'var(--white)' : 'rgba(255,255,255,0.75)',
                  border: activeRegion === r ? '1.5px solid var(--cobalt)' : '1.5px solid rgba(255,255,255,0.25)',
                  transition: 'all 150ms',
                }}
              >
                <MapPin size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.3rem' }} />
                {REGION_LABELS[r]}
              </button>
            ))}

            {/* Use my location — prominent button */}
            <button
              onClick={() => {
                requestLocation()
                setViewMode('map')
                setMapRevealKey(k => k + 1)
              }}
              disabled={geoState.status === 'requesting' || geoState.status === 'denied'}
              style={{
                padding: '0.35rem 1rem', borderRadius: 'var(--radius-full)',
                fontSize: '0.8rem', fontWeight: 700, cursor: geoState.status === 'denied' ? 'not-allowed' : 'pointer',
                background: geoState.status === 'success'
                  ? 'linear-gradient(135deg, #7c3aed 0%, #4f1d96 100%)'
                  : 'linear-gradient(135deg, rgba(232,74,12,0.7) 0%, rgba(232,74,12,0.4) 100%)',
                color: 'var(--white)',
                border: `1.5px solid ${geoState.status === 'success' ? 'rgba(196,181,253,0.5)' : 'rgba(232,74,12,0.6)'}`,
                transition: 'all 150ms',
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
              }}
              title={
                geoState.status === 'denied' ? 'Location access was denied' :
                geoState.status === 'success' ? `Sorted by distance from ${geoState.label ?? 'your location'} — click map to see` :
                'Sort programs by distance from you and show on map'
              }
            >
              {geoState.status === 'requesting' ? (
                <><span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span> Locating…</>
              ) : geoState.status === 'success' ? (
                <>📍 {geoState.label ?? 'Near you'} · See on map</>
              ) : geoState.status === 'denied' ? (
                <>🚫 Location denied</>
              ) : (
                <>📍 Show programs near me</>
              )}
            </button>
          </div>
          {/* Distance active banner */}
          {geoState.status === 'success' && (
            <div style={{
              marginTop: '0.5rem', padding: '0.4rem 0.75rem',
              background: 'rgba(124,92,216,0.2)', borderRadius: 'var(--radius-full)',
              fontSize: '0.78rem', color: '#c4b5fd', fontWeight: 600,
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            }}>
              ✓ Sorted by distance from {geoState.label ?? 'your location'} · Straight-line distance shown on each program
            </div>
          )}
        </div>
      </div>

      {/* ── Filter bar ───────────────────────────────────────────────────────── */}
      <div className="container" style={{ paddingTop: '1rem', paddingBottom: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            className={clsx('btn btn-sm', showFilters ? 'btn-primary' : 'btn-outline')}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={15} /> Filters
            {hasActiveFilters && (
              <span style={{ marginLeft: '0.3rem', padding: '0.1rem 0.4rem', fontSize: '0.68rem', background: 'var(--orange)', color: 'white', borderRadius: 'var(--radius-full)' }}>
                Active
              </span>
            )}
          </button>
          {hasActiveFilters && (
            <button className="btn btn-ghost btn-sm" onClick={clearFilters}>
              <X size={14} /> Clear all
            </button>
          )}
          {filters.freeOnly && (
            <span className="badge badge-green" style={{ cursor: 'pointer' }} onClick={() => updateFilter('freeOnly', false)}>
              Free only ×
            </span>
          )}
          {filters.interests.map(i => (
            <span key={i} className="badge badge-dark" style={{ cursor: 'pointer' }} onClick={() => toggleArrayFilter('interests', i)}>
              {i} ×
            </span>
          ))}
          <span style={{ fontSize: '0.84rem', color: 'var(--gray-500)', marginLeft: 'auto' }}>
            {results.length} {results.length === 1 ? 'program' : 'programs'}
            {userLat && <span style={{ color: 'var(--gray-400)', fontSize: '0.78rem', marginLeft: '0.4rem' }}>· sorted by distance</span>}
          </span>
        </div>

        {showFilters && (
          <FilterPanel filters={filters} updateFilter={updateFilter} toggleArrayFilter={toggleArrayFilter} />
        )}
      </div>

      {/* ── Main content: List or Map ─────────────────────────────────────────── */}
      {results.length === 0 ? (
        <div className="container">
          <EmptyState
            title={query ? `No programs found for "${query}"` : 'No programs match these filters'}
            body={
              query
                ? 'Try a different search term. Examples: "basketball", "coding", "mentorship", "free programs".'
                : 'Try broadening your filters or switch to "Both regions".'
            }
            action={
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                {hasActiveFilters && <button className="btn btn-primary btn-sm" onClick={clearFilters}>Clear all filters</button>}
                {activeRegion !== 'both' && <button className="btn btn-outline btn-sm" onClick={() => updateFilter('region', 'both')}>Search both regions</button>}
              </div>
            }
          />
        </div>
      ) : viewMode === 'list' ? (
        /* ── List view ─────────────────────────────────────────────────────── */
        <div className="container" style={{ paddingBottom: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {results.map(m => {
              const coord = resolveProgramCoord(m.program)
              const dist = coord && userLat && userLng
                ? haversineDistance(userLat, userLng, coord.lat, coord.lng)
                : undefined
              return (
                <div
                  key={m.program.id}
                  onClick={() => handleCardSelect(m.program.id)}
                  style={{
                    cursor: 'pointer',
                    outline: selectedId === m.program.id ? '2px solid var(--cobalt)' : 'none',
                    borderRadius: 'var(--radius-lg)',
                    transition: 'outline 150ms',
                  }}
                >
                  <ProgramCard
                    match={m}
                    showReasons={!!activeProfile}
                    distanceMiles={dist}
                    distancePrecise={coord?.precise}
                  />
                </div>
              )
            })}
          </div>
          <div className="alert alert-info" style={{ marginTop: '1.5rem', fontSize: '0.8rem' }}>
            All listings show official website information only. Confirm enrollment status and schedules directly at the official site.
            {userLat && <span> Distances are straight-line from your detected location — not travel routes.</span>}
          </div>
        </div>
      ) : (
        /* ── Map + List split view ──────────────────────────────────────────── */
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 360px',
          gridTemplateRows: 'calc(100dvh - var(--nav-height) - 200px)',
          gap: 0,
          overflow: 'hidden',
          flex: 1,
        }}
          className="map-split-layout"
        >
          {/* Map panel */}
          <div style={{ position: 'relative', height: '100%', background: 'var(--gray-100)' }}>
            <Suspense fallback={
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', flexDirection: 'column', gap: '0.75rem', color: 'var(--gray-400)' }}>
                <div style={{ width: 32, height: 32, border: '3px solid var(--gray-200)', borderTopColor: 'var(--cobalt)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                Loading map…
                <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
              </div>
            }>
              <ProgramMap
                matches={results}
                selectedId={selectedId}
                onSelect={setSelectedId}
                userLat={userLat}
                userLng={userLng}
                region={activeRegion as 'chicago' | 'champaign-urbana' | 'both'}
                revealKey={mapRevealKey}
              />
            </Suspense>
          </div>

          {/* Sidebar list */}
          <div style={{ overflowY: 'auto', borderLeft: '1px solid var(--gray-200)', background: 'var(--surface)' }}>
            <div style={{ padding: '0.75rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginBottom: '0.6rem', padding: '0 0.25rem' }}>
                {results.length} program{results.length !== 1 ? 's' : ''}
                {userLat && <span> · sorted by distance</span>}
                {' '}· Click a card or pin to highlight
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {results.map(m => {
                  const coord = resolveProgramCoord(m.program)
                  const dist = coord && userLat && userLng
                    ? haversineDistance(userLat, userLng, coord.lat, coord.lng)
                    : undefined
                  const isSelected = selectedId === m.program.id
                  return (
                    <div
                      key={m.program.id}
                      onClick={() => setSelectedId(prev => prev === m.program.id ? null : m.program.id)}
                      style={{
                        cursor: 'pointer',
                        outline: isSelected ? '2.5px solid var(--cobalt)' : '1px solid transparent',
                        borderRadius: 'var(--radius-lg)',
                        transition: 'outline 150ms, box-shadow 150ms',
                        boxShadow: isSelected ? '0 0 0 3px rgba(26,86,219,0.15)' : 'none',
                      }}
                    >
                      <ProgramCard
                        match={m}
                        showReasons={!!activeProfile}
                        compact
                        distanceMiles={dist}
                        distancePrecise={coord?.precise}
                      />
                    </div>
                  )
                })}
              </div>
              <p style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginTop: '0.75rem', lineHeight: 1.5 }}>
                Distances are straight-line, not travel routes. Confirm program locations at official sites.
              </p>
            </div>
          </div>
        </div>
      )}
      <AskFAB />
    </div>
  )
}

// ─── Filter panel ─────────────────────────────────────────────────────────────
function FilterPanel({ filters, updateFilter, toggleArrayFilter }: {
  filters: SearchFilters
  updateFilter: <K extends keyof SearchFilters>(k: K, v: SearchFilters[K]) => void
  toggleArrayFilter: (key: 'interests' | 'goals' | 'days' | 'enrollmentStatuses', value: string) => void
}) {
  return (
    <div className="card card-body" style={{ marginTop: '0.75rem', marginBottom: '0.5rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div>
        <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Cost</label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.95rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={filters.freeOnly} onChange={e => updateFilter('freeOnly', e.target.checked)} style={{ width: 16, height: 16, accentColor: 'var(--cobalt)' }} />
          Free programs only
        </label>
      </div>
      <div>
        <label className="form-label" style={{ marginBottom: '0.4rem', display: 'block' }}>Interests</label>
        <div className="chip-grid">
          {INTEREST_OPTIONS.filter(i => i !== "I'm still figuring it out").slice(0, 20).map(i => (
            <button key={i} type="button" className={clsx('chip', filters.interests.includes(i) && 'selected')} onClick={() => toggleArrayFilter('interests', i)}>{i}</button>
          ))}
        </div>
      </div>
      <div>
        <label className="form-label" style={{ marginBottom: '0.4rem', display: 'block' }}>Days available</label>
        <div className="chip-grid">
          {DAY_OPTIONS.map(d => (
            <button key={d} type="button" className={clsx('chip', filters.days.includes(d) && 'selected')} onClick={() => toggleArrayFilter('days', d)}>{d}</button>
          ))}
        </div>
      </div>
      <div>
        <label className="form-label" style={{ marginBottom: '0.4rem', display: 'block' }}>Enrollment status</label>
        <div className="chip-grid">
          {(['accepting', 'waitlist', 'closed', 'unknown'] as EnrollmentStatus[]).map(s => (
            <button key={s} type="button" className={clsx('chip', filters.enrollmentStatuses.includes(s) && 'selected')} onClick={() => toggleArrayFilter('enrollmentStatuses', s)}>
              {s === 'accepting' ? 'Accepting' : s === 'waitlist' ? 'Waitlist' : s === 'closed' ? 'Closed' : 'Status unknown'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
