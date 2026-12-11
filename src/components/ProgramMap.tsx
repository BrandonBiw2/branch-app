import React, { useEffect, useRef, useMemo, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Map as LeafletMap, Marker as LeafletMarker, CircleMarker } from 'leaflet'
import type { ProgramMatch } from '../types'
import { resolveProgramCoord, haversineDistance, formatDistance, distanceToTimeLabel } from '../lib/geocode'

// Fix default marker icon path broken by Vite bundler
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

export interface MapPin {
  match: ProgramMatch
  lat: number
  lng: number
  label: string
  precise: boolean
  distanceMiles?: number
}

interface ProgramMapProps {
  matches: ProgramMatch[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  userLat?: number
  userLng?: number
  region: 'chicago' | 'champaign-urbana' | 'both'
  /** Incremented by parent whenever the map panel becomes visible — triggers invalidateSize */
  revealKey?: number
}

// Default map centers
const REGION_CENTERS: Record<string, [number, number]> = {
  chicago:            [41.8827, -87.6278],
  'champaign-urbana': [40.1106, -88.2253],
  both:               [41.2500, -87.9000],
}
const REGION_ZOOM: Record<string, number> = {
  chicago: 11,
  'champaign-urbana': 13,
  both: 9,
}

export function ProgramMap({ matches, selectedId, onSelect, userLat, userLng, region, revealKey }: ProgramMapProps) {
  const mapRef = useRef<LeafletMap | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const markersRef = useRef<Map<string, LeafletMarker | CircleMarker>>(new Map())
  const userMarkerRef = useRef<LeafletMarker | null>(null)
  const [tileError, setTileError] = useState(false)

  // Build geocoded pins
  const pins = useMemo((): MapPin[] => {
    return matches
      .map(match => {
        const coord = resolveProgramCoord(match.program)
        if (!coord) return null
        const dist = userLat && userLng
          ? haversineDistance(userLat, userLng, coord.lat, coord.lng)
          : undefined
        return { match, lat: coord.lat, lng: coord.lng, label: coord.label, precise: coord.precise, distanceMiles: dist }
      })
      .filter(Boolean) as MapPin[]
  }, [matches, userLat, userLng])

  // Initialize map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const center = REGION_CENTERS[region] ?? REGION_CENTERS.chicago
    const zoom = REGION_ZOOM[region] ?? 11

    const map = L.map(containerRef.current, {
      center,
      zoom,
      zoomControl: true,
      attributionControl: true,
    })

    const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    })

    tileLayer.on('tileerror', () => setTileError(true))
    tileLayer.addTo(map)

    mapRef.current = map

    // invalidateSize after mount so tiles load correctly even if the container
    // had zero dimensions when Leaflet first initialized (tab-switch reveal)
    const t = setTimeout(() => { map.invalidateSize() }, 150)

    return () => {
      clearTimeout(t)
      map.remove()
      mapRef.current = null
      markersRef.current.clear()
    }
  }, [region])

  // Re-invalidate size whenever the parent reveals the map (tab switch, etc.)
  useEffect(() => {
    if (revealKey === undefined) return
    const map = mapRef.current
    if (!map) return
    // Double-invalidate for reliability on slow renders
    const t1 = setTimeout(() => { map.invalidateSize() }, 50)
    const t2 = setTimeout(() => { map.invalidateSize() }, 300)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [revealKey])

  // Sync markers when pins change
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    // Remove old markers
    markersRef.current.forEach(m => map.removeLayer(m))
    markersRef.current.clear()

    // Add markers for each pin
    pins.forEach(pin => {
      const isSelected = pin.match.program.id === selectedId
      const isCitywide = !pin.precise
      const isCU = pin.match.program.region === 'champaign-urbana'

      // Color: cobalt for Chicago, orange for C-U, dimmed for citywide
      const color = isCitywide
        ? '#9ca3af'
        : isCU
        ? '#e8530a'
        : '#1a56db'

      const marker = L.circleMarker([pin.lat, pin.lng], {
        radius: isSelected ? 14 : 10,
        fillColor: color,
        color: isSelected ? '#111827' : '#ffffff',
        weight: isSelected ? 3 : 2,
        opacity: 1,
        fillOpacity: isCitywide ? 0.5 : 0.9,
      })

      const distLine = pin.distanceMiles !== undefined
        ? `<div style="color:#6b7280;font-size:0.78rem;margin-top:3px;">📍 ${formatDistance(pin.distanceMiles)} straight-line · ${distanceToTimeLabel(pin.distanceMiles)}</div>`
        : ''

      const precisionNote = isCitywide
        ? `<div style="color:#f59e0b;font-size:0.75rem;margin-top:2px;">⚠ Citywide program — exact location unconfirmed</div>`
        : ''

      const popupContent = `
        <div style="font-family:Inter,system-ui,sans-serif;min-width:200px;max-width:260px;">
          <div style="font-size:0.72rem;font-weight:700;color:${isCU ? '#e8530a' : '#1a56db'};text-transform:uppercase;letter-spacing:0.06em;margin-bottom:2px;">
            ${pin.match.organization.name}
          </div>
          <div style="font-weight:700;font-size:0.95rem;color:#111827;line-height:1.3;margin-bottom:4px;">
            ${pin.match.program.name}
          </div>
          <div style="font-size:0.82rem;color:#4b5563;margin-bottom:4px;">
            ${pin.match.program.shortDescription.slice(0, 100)}${pin.match.program.shortDescription.length > 100 ? '…' : ''}
          </div>
          ${pin.match.program.cost === 'free' ? '<span style="background:#f0fdf4;color:#16a34a;padding:1px 7px;border-radius:999px;font-size:0.74rem;font-weight:600;">Free</span>' : ''}
          ${distLine}
          ${precisionNote}
          <div style="margin-top:8px;">
            <a href="/program/${pin.match.program.id}" style="display:inline-block;padding:5px 12px;background:#111827;color:white;border-radius:999px;font-size:0.8rem;font-weight:600;text-decoration:none;">
              View details →
            </a>
          </div>
        </div>
      `

      marker.bindPopup(popupContent, { maxWidth: 280, offset: [0, -6] })

      marker.on('click', () => {
        onSelect(pin.match.program.id)
        marker.openPopup()
      })

      marker.addTo(map)
      markersRef.current.set(pin.match.program.id, marker)
    })

    // User location marker
    if (userMarkerRef.current) {
      map.removeLayer(userMarkerRef.current)
      userMarkerRef.current = null
    }
    if (userLat && userLng) {
      const userMarker = L.circleMarker([userLat, userLng], {
        radius: 8,
        fillColor: '#7c3aed',
        color: '#ffffff',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 1,
      })
      userMarker.bindPopup('<div style="font-family:Inter,system-ui,sans-serif;font-size:0.85rem;font-weight:600;">Your location</div>')
      userMarker.addTo(map)
      userMarkerRef.current = userMarker as unknown as LeafletMarker
    }

    // Auto-fit bounds if we have pins
    if (pins.length > 0) {
      const bounds = L.latLngBounds(pins.map(p => [p.lat, p.lng] as [number, number]))
      if (userLat && userLng) bounds.extend([userLat, userLng])
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 })
    }
  }, [pins, selectedId, userLat, userLng])

  // Pan to selected pin when it changes
  useEffect(() => {
    const map = mapRef.current
    if (!map || !selectedId) return
    const pin = pins.find(p => p.match.program.id === selectedId)
    if (!pin) return
    map.panTo([pin.lat, pin.lng], { animate: true, duration: 0.4 })
    const marker = markersRef.current.get(selectedId)
    if (marker && 'openPopup' in marker) (marker as CircleMarker).openPopup()
  }, [selectedId])

  const noPins = pins.length === 0

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 400 }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }} />

      {/* Tile error banner */}
      {tileError && (
        <div style={{
          position: 'absolute', top: 12, left: 12, right: 56, zIndex: 500,
          background: '#fef3c7', border: '1px solid #d97706', borderRadius: 'var(--radius)',
          padding: '0.4rem 0.75rem', fontSize: '0.78rem', color: '#92400e',
        }}>
          ⚠ Map tiles could not load — markers still shown. Check your internet connection.
        </div>
      )}

      {/* Map stats overlay */}
      {pins.length > 0 && (
        <div style={{
          position: 'absolute', bottom: 12, left: 12, zIndex: 400,
          background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)',
          borderRadius: 'var(--radius)', padding: '0.5rem 0.9rem',
          fontSize: '0.78rem', color: 'var(--gray-700)',
          boxShadow: 'var(--shadow)', border: '1px solid var(--gray-200)',
          pointerEvents: 'none',
        }}>
          <strong>{pins.length}</strong> of {matches.length} program{matches.length !== 1 ? 's' : ''} mapped
          {pins.length < matches.length && (
            <span style={{ color: 'var(--gray-400)', marginLeft: '0.4rem' }}>
              · {matches.length - pins.length} citywide / location unknown
            </span>
          )}
        </div>
      )}

      {/* Legend */}
      <div style={{
        position: 'absolute', top: tileError ? 50 : 12, right: 12, zIndex: 400,
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)',
        borderRadius: 'var(--radius)', padding: '0.5rem 0.75rem',
        fontSize: '0.73rem', color: 'var(--gray-700)',
        boxShadow: 'var(--shadow)', border: '1px solid var(--gray-200)',
        display: 'flex', flexDirection: 'column', gap: '0.3rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#1a56db', flexShrink: 0, display: 'inline-block' }} />
          Chicago program
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#e8530a', flexShrink: 0, display: 'inline-block' }} />
          Champaign–Urbana
        </div>
        {userLat && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#7c3aed', flexShrink: 0, display: 'inline-block' }} />
            Your location
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gray-400)' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#9ca3af', flexShrink: 0, display: 'inline-block' }} />
          Citywide / approx.
        </div>
      </div>

      {/* No pins state */}
      {noPins && (
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', zIndex: 500,
          background: 'rgba(249,250,251,0.9)', borderRadius: 'var(--radius-lg)',
          gap: '0.5rem', pointerEvents: 'none',
        }}>
          <div style={{ fontSize: '1.5rem' }}>📍</div>
          <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', textAlign: 'center', maxWidth: 200 }}>
            No mappable locations for current results
          </p>
        </div>
      )}

      {/* Straight-line distance disclaimer */}
      {userLat && pins.some(p => p.distanceMiles !== undefined) && (
        <div style={{
          position: 'absolute', bottom: pins.length > 0 ? 52 : 12, left: 12, zIndex: 400,
          background: 'rgba(255,255,255,0.9)',
          borderRadius: 'var(--radius-sm)', padding: '0.3rem 0.7rem',
          fontSize: '0.7rem', color: 'var(--gray-400)',
          pointerEvents: 'none', maxWidth: 240,
        }}>
          Distances are straight-line (not travel routes)
        </div>
      )}
    </div>
  )
}

// ── Distance badge for list cards ─────────────────────────────────────────────
export function DistanceBadge({ miles, precise }: { miles: number; precise: boolean }) {
  return (
    <span
      title={precise ? `${miles.toFixed(2)} miles straight-line from your location` : 'Approximate — citywide program'}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
        fontSize: '0.72rem', fontWeight: 600,
        color: precise ? 'var(--gray-600)' : 'var(--gray-400)',
        background: 'var(--gray-100)',
        padding: '0.15rem 0.55rem', borderRadius: 'var(--radius-full)',
      }}
    >
      {precise ? '📍' : '~'} {formatDistance(miles)}
      {!precise && <span style={{ fontSize: '0.65rem', opacity: 0.8 }}>approx</span>}
    </span>
  )
}
