import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Building2, MapPin } from 'lucide-react'
import { ORGANIZATIONS, getProgramsByOrg } from '../data/programs'
import { useAppStore } from '../store/appStore'
import type { Region } from '../types'
import { clsx } from 'clsx'

const REGION_LABELS: Record<Region, string> = {
  chicago: 'Chicago',
  'champaign-urbana': 'Champaign–Urbana',
  both: 'Both regions',
}

const REGION_COLORS: Record<string, string> = {
  chicago: 'var(--cobalt)',
  'champaign-urbana': 'var(--orange)',
  both: 'var(--gray-500)',
}

export default function OrganizationsPage() {
  const { region: globalRegion } = useAppStore()
  const [filterRegion, setFilterRegion] = useState<Region>(globalRegion)

  const allRealOrgs = ORGANIZATIONS.filter(o => o.listingType === 'real')
  const displayedOrgs = filterRegion === 'both'
    ? allRealOrgs
    : allRealOrgs.filter(o => o.region === filterRegion || o.region === 'both')

  const chicagoCount = allRealOrgs.filter(o => o.region === 'chicago').length
  const cuCount = allRealOrgs.filter(o => o.region === 'champaign-urbana').length

  return (
    <div className="page">
      <div className="page-header" style={{ marginBottom: '1.25rem', position: 'relative', overflow: 'hidden' }}>
        {/* Hero image strip */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: 'url(/images/base-baseball-coaching.webp)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.18,
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--white)' }}>Organizations</h1>
          <p style={{ fontSize: '0.875rem', opacity: 0.75, marginTop: '0.25rem', color: 'rgba(255,255,255,0.72)' }}>
            {chicagoCount} Chicago · {cuCount} Champaign–Urbana · {allRealOrgs.length} total organizations
          </p>
        </div>
      </div>

      {/* Photo strip */}
      <div style={{ display: 'flex', gap: 0, height: 100, overflow: 'hidden', marginBottom: '1.25rem' }}>
        {[
          { src: '/images/base-scholars-event.webp', alt: 'Scholars event' },
          { src: '/images/black-star-certificates.webp', alt: 'Black Star Project' },
          { src: '/images/base-campus-visit.webp', alt: 'Campus visit' },
          { src: '/images/base-baseball-coaching.webp', alt: 'Baseball coaching' },
          { src: '/images/black-star-reading.jpeg', alt: 'Reading program' },
        ].map((photo, i) => (
          <div key={i} style={{ flex: 1, overflow: 'hidden' }}>
            <img
              src={photo.src}
              alt={photo.alt}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        ))}
      </div>

      <div className="container">
        {/* Region filter */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          {(['chicago', 'champaign-urbana', 'both'] as Region[]).map(r => (
            <button
              key={r}
              onClick={() => setFilterRegion(r)}
              className={clsx('btn btn-sm', filterRegion === r ? 'btn-dark' : 'btn-outline')}
              style={{ gap: '0.35rem' }}
            >
              <MapPin size={12} />
              {REGION_LABELS[r]}
              {r !== 'both' && (
                <span style={{ opacity: 0.6, fontSize: '0.72rem' }}>
                  ({r === 'chicago' ? chicagoCount : cuCount})
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="alert alert-info" style={{ marginBottom: '1.25rem', fontSize: '0.85rem' }}>
          Listings are based on publicly available information from official websites. Branch has no formal relationship with these organizations. All program details should be confirmed directly with the organization.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          {displayedOrgs.map((org) => {
            const programs = getProgramsByOrg(org.id).filter(p => p.listingType === 'real')
            return (
              <div key={org.id} className="card card-body">
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  {/* Logo */}
                  <div style={{
                    width: 52, height: 52, borderRadius: 'var(--radius)',
                    background: REGION_COLORS[org.region] ?? 'var(--ink)',
                    color: 'var(--white)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, fontWeight: 800, fontSize: '1.2rem',
                    fontFamily: 'var(--font-display)',
                    overflow: 'hidden', border: '1px solid var(--gray-200)',
                  }}>
                    {org.logoUrl ? (
                      <img
                        src={org.logoUrl}
                        alt={`${org.name} logo`}
                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
                        style={{ width: 36, height: 36, objectFit: 'contain', display: 'block' }}
                      />
                    ) : (
                      org.name[0]
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.15rem' }}>
                      <h2 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--ink)' }}>
                        {org.name}
                      </h2>
                      <span style={{
                        fontSize: '0.7rem', fontWeight: 600, padding: '0.1rem 0.5rem',
                        borderRadius: 'var(--radius-full)',
                        background: org.region === 'chicago' ? 'var(--cobalt-pale)' : 'var(--orange-pale)',
                        color: org.region === 'chicago' ? 'var(--cobalt)' : 'var(--orange)',
                      }}>
                        {REGION_LABELS[org.region]}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                      {org.shortDescription}
                    </p>
                  </div>
                </div>

                {org.neighborhoods && org.neighborhoods.length > 0 && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <MapPin size={12} style={{ flexShrink: 0 }} />
                    {org.neighborhoods.join(', ')}
                  </div>
                )}

                {programs.length > 0 && (
                  <div style={{ marginBottom: '0.75rem' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--gray-400)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                      {programs.length} program{programs.length !== 1 ? 's' : ''} in directory
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {programs.map(p => (
                        <Link
                          key={p.id}
                          to={`/program/${p.id}`}
                          style={{
                            fontSize: '0.84rem', color: 'var(--cobalt)', fontWeight: 600,
                            padding: '0.25rem 0.65rem', borderRadius: 'var(--radius-full)',
                            border: '1.5px solid var(--cobalt-pale)', background: 'var(--cobalt-pale)',
                            textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
                          }}
                        >
                          {p.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {programs.length === 0 && (
                  <div style={{ fontSize: '0.84rem', color: 'var(--gray-400)', marginBottom: '0.6rem', fontStyle: 'italic' }}>
                    No individual programs confirmed in directory yet. Visit the official site for current offerings.
                  </div>
                )}

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <a
                    href={org.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                  >
                    <ExternalLink size={14} /> Official website
                  </a>
                  {org.sourceLastChecked && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                      Checked: {org.sourceLastChecked}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {displayedOrgs.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--gray-400)' }}>
            <Building2 size={36} style={{ marginBottom: '0.75rem', opacity: 0.3 }} />
            <p>No organizations found for this region.</p>
            <button className="btn btn-outline btn-sm" style={{ marginTop: '0.75rem' }} onClick={() => setFilterRegion('both')}>
              Show all regions
            </button>
          </div>
        )}

        <div className="card card-body" style={{ background: 'var(--gray-50)', fontSize: '0.85rem', color: 'var(--gray-600)' }}>
          <Building2 size={20} style={{ marginBottom: '0.5rem', color: 'var(--gray-400)' }} />
          <strong>Know of a youth organization we should add?</strong>
          <p style={{ marginTop: '0.3rem' }}>
            The directory is growing. With verified source information, additional organizations serving Chicago and Champaign–Urbana can be added.
          </p>
        </div>
      </div>
    </div>
  )
}
