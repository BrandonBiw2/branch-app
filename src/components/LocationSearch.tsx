import React, { useState, useRef, useEffect, useCallback } from 'react'
import { MapPin, Navigation, Search, X, AlertTriangle, Loader } from 'lucide-react'
import { searchLocations, nearestCommunityArea, type LocationEntry } from '../data/locations'
import { clsx } from 'clsx'

// ─── Geolocation hook ─────────────────────────────────────────────────────────
export type GeoState =
  | { status: 'idle' }
  | { status: 'requesting' }
  | { status: 'success'; lat: number; lng: number; accuracy: number; label?: string }
  | { status: 'denied' }
  | { status: 'unavailable' }
  | { status: 'timeout' }
  | { status: 'error'; message: string }

export function useGeolocation() {
  const [state, setState] = useState<GeoState>({ status: 'idle' })
  const hasRequestedRef = useRef(false)

  const request = useCallback(() => {
    if (!navigator.geolocation) {
      setState({ status: 'unavailable' })
      return
    }
    // Do not re-request after a denial
    if (state.status === 'denied') return

    setState({ status: 'requesting' })
    hasRequestedRef.current = true

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords
        const nearest = nearestCommunityArea(latitude, longitude)
        const label = nearest
          ? accuracy > 5000
            ? `Near ${nearest.name} area (approximate)`
            : nearest.name
          : undefined
        setState({ status: 'success', lat: latitude, lng: longitude, accuracy, label })
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) setState({ status: 'denied' })
        else if (err.code === err.TIMEOUT) setState({ status: 'timeout' })
        else setState({ status: 'unavailable' })
      },
      { timeout: 10000, maximumAge: 300000, enableHighAccuracy: false }
    )
  }, [state.status])

  const reset = useCallback(() => {
    setState({ status: 'idle' })
    hasRequestedRef.current = false
  }, [])

  return { geoState: state, requestLocation: request, resetLocation: reset, hasRequested: hasRequestedRef.current }
}

// ─── Location search component ────────────────────────────────────────────────
interface LocationSearchProps {
  value: string
  onChange: (value: string, entry?: LocationEntry) => void
  placeholder?: string
  className?: string
  darkBg?: boolean
  showGeo?: boolean
  onGeoSelect?: (entry: LocationEntry, lat: number, lng: number) => void
}

export function LocationSearch({
  value,
  onChange,
  placeholder = 'Search neighborhoods, ZIP codes, areas…',
  className,
  darkBg = false,
  showGeo = true,
  onGeoSelect,
}: LocationSearchProps) {
  const [query, setQuery] = useState(value)
  const [results, setResults] = useState<LocationEntry[]>([])
  const [open, setOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { geoState, requestLocation } = useGeolocation()

  useEffect(() => {
    setQuery(value)
  }, [value])

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value
    setQuery(q)
    if (q.length >= 2) {
      const r = searchLocations(q, 8)
      setResults(r)
      setOpen(r.length > 0)
    } else {
      setResults([])
      setOpen(false)
    }
    setActiveIdx(-1)
  }

  const selectEntry = (entry: LocationEntry) => {
    setQuery(entry.name)
    setOpen(false)
    setActiveIdx(-1)
    onChange(entry.name, entry)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, 0)) }
    if (e.key === 'Enter' && activeIdx >= 0) { e.preventDefault(); selectEntry(results[activeIdx]) }
    if (e.key === 'Escape') { setOpen(false) }
  }

  const handleGeo = () => {
    requestLocation()
  }

  useEffect(() => {
    if (geoState.status === 'success' && onGeoSelect) {
      const nearest = nearestCommunityArea(geoState.lat, geoState.lng)
      if (nearest) {
        const label = geoState.accuracy > 5000 ? `Near ${nearest.name} (approximate)` : nearest.name
        setQuery(label)
        onChange(label, nearest)
        onGeoSelect(nearest, geoState.lat, geoState.lng)
      }
    }
  }, [geoState.status])

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!inputRef.current?.closest('.location-search-wrap')?.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const typeLabel = (type: LocationEntry['type']) => {
    if (type === 'community-area') return 'Community area'
    if (type === 'neighborhood') return 'Neighborhood'
    if (type === 'zip') return 'ZIP code'
    if (type === 'citywide') return 'Chicago'
    return type
  }

  return (
    <div className="location-search-wrap" style={{ position: 'relative', flex: 1 }}>
      <div className={clsx(
        'search-field',
        darkBg && 'dark',
        className
      )} style={darkBg ? { background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.2)' } : {}}>
        <MapPin size={16} style={{ color: darkBg ? 'rgba(255,255,255,0.5)' : 'var(--gray-400)', flexShrink: 0 }} />
        <input
          ref={inputRef}
          value={query}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= 2 && results.length > 0 && setOpen(true)}
          placeholder={placeholder}
          style={darkBg ? { color: 'var(--white)' } : {}}
          aria-label="Location search"
          aria-autocomplete="list"
          aria-expanded={open}
          role="combobox"
        />
        {query && (
          <button
            onClick={() => { setQuery(''); setResults([]); setOpen(false); onChange('', undefined) }}
            style={{ color: darkBg ? 'rgba(255,255,255,0.5)' : 'var(--gray-400)', padding: '0.2rem', flexShrink: 0 }}
            aria-label="Clear location"
          >
            <X size={14} />
          </button>
        )}
        {showGeo && (
          <button
            onClick={handleGeo}
            disabled={geoState.status === 'requesting'}
            style={{
              color: geoState.status === 'success' ? 'var(--accent)' : darkBg ? 'rgba(255,255,255,0.6)' : 'var(--gray-500)',
              padding: '0.3rem',
              flexShrink: 0,
              borderRadius: 'var(--radius-sm)',
            }}
            aria-label="Use my location"
            title="Use my current location"
          >
            {geoState.status === 'requesting' ? <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> : <Navigation size={16} />}
          </button>
        )}
      </div>

      {/* Geo status messages */}
      {geoState.status === 'denied' && (
        <p style={{ fontSize: '0.78rem', color: 'var(--red)', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <AlertTriangle size={12} /> Location access was denied. Enter your area manually.
        </p>
      )}
      {geoState.status === 'unavailable' && (
        <p style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginTop: '0.3rem' }}>
          Location is unavailable. Enter your area manually.
        </p>
      )}
      {geoState.status === 'timeout' && (
        <p style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginTop: '0.3rem' }}>
          Location timed out. Enter your area manually.
        </p>
      )}
      {geoState.status === 'success' && geoState.accuracy > 5000 && (
        <p style={{ fontSize: '0.78rem', color: 'var(--yellow)', marginTop: '0.3rem', display: 'flex', gap: '0.3rem' }}>
          <AlertTriangle size={12} style={{ marginTop: 1 }} />
          Approximate location (±{Math.round(geoState.accuracy / 1000)}km). Confirm your neighborhood below.
        </p>
      )}

      {/* Dropdown */}
      {open && results.length > 0 && (
        <div className="location-dropdown" ref={dropdownRef} role="listbox">
          {results.map((entry, i) => (
            <button
              key={entry.id}
              className="location-option"
              role="option"
              aria-selected={i === activeIdx}
              style={i === activeIdx ? { background: 'var(--gray-50)' } : {}}
              onMouseDown={(e) => { e.preventDefault(); selectEntry(entry) }}
            >
              <MapPin size={14} style={{ color: 'var(--gray-400)', flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{entry.name}</span>
              <span className="location-option-type">{typeLabel(entry.type)}</span>
            </button>
          ))}
          <div style={{ padding: '0.5rem 1rem', fontSize: '0.72rem', color: 'var(--gray-400)', borderTop: '1px solid var(--gray-100)' }}>
            Can't find your neighborhood? Enter it and we'll do our best to match.
          </div>
        </div>
      )}
    </div>
  )
}
