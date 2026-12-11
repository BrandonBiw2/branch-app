# Branch — Project Status

**Last updated:** December 11, 2026  
**App name:** Branch  
**Tech stack:** Vite + React + TypeScript + Express  
**Dev server:** `npm run dev` → Vite (auto-selects port from 5173+), Express API on `:3001`  
**Build status:** ✅ `npx tsc --noEmit` → 0 errors · `npx vite build` → ✓ built in 2.71s

---

## Startup instructions

### Full development environment (frontend + backend + AI)

**Terminal 1 — Ollama AI service (keep running):**
```
ollama serve
```

**Terminal 2 — App (frontend + backend):**
```
cd c:\Users\brand\OneDrive\Desktop\Skillsbuild
npm run dev
```

Vite starts on the first available port from 5173. Open the URL shown in the terminal.  
The API server starts on port 3001.

**To confirm AI is active:** open http://localhost:3001/api/ai-status — should return `{"available":true,"provider":"ollama","model":"llama3.2"}`

### Production build
```
npm run build
npm run preview
```

---

## Configuration

### .env file (already created)
```
AI_PROVIDER=ollama
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=llama3.2
AI_MAX_INPUT_LENGTH=4000
AI_MAX_TOKENS=1024
AI_RATE_LIMIT_RPM=20
PORT=3001
```

### Switching to OpenAI (optional)
Edit `.env`:
```
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
```
Requires paid OpenAI API account (not ChatGPT Plus). Set a spending limit at platform.openai.com/account/limits.

---

## Completed features

### App identity
- Name: **Branch** throughout all pages, navigation, browser title, meta description
- Assistant: **Ask Branch** (header, FAB button, desktop nav link, greeting text)
- Server console and system prompt updated
- localStorage keys preserved (`nextup_state_v1` etc.) — existing profiles and bookmarks intact

### Homepage
- Visitor view: interactive hero photo slideshow (5 personal photos, auto-advance + manual navigation), interest tiles (6 categories), quick filters, featured programs, founder section
- Returning user view: personalized recommendations, saved programs, quick search
- Personal photos: `mystory1.jpg`, `nbaallstar.jpg`, `nbaallstar2.jpg`, `graduation.jpg`, `wonbostoncomp.jpg`, `goingtocollege.jpg`, `winningessay.jpg`, `garfield-park-baseball.jpg`, `black-star-certificates.webp`
- Hero slideshow: Illini orange border, arrow nav, dot indicators, 4-second auto-advance
- Brandon's portrait: B shows only as fallback when image doesn't load (z-index fix)
- LinkedIn link: https://www.linkedin.com/in/williams-orr-brandon/
- Illini orange accents: hero border, founder section blockquote, portrait ring, "Why Branch exists" label

### My Story (`/about`)
- Page renamed from "Our Story" to "My Story" throughout nav and header
- Accurate feature descriptions: AI is live (Ollama/llama3.2), storage is local, AI sends only interests/goals
- "What works now" replaces inaccurate stage roadmap
- Portrait: B initial only shown when brandon-portrait.webp fails to load
- Gallery: 12 photos — 7 personal (no auto-generated captions), 5 community org photos with captions
- Lightbox with keyboard navigation (Escape closes, arrows navigate)

### Discovery (Explore page)
- Fuse.js full-text search across titles, organizations, interests, descriptions
- Synonym resolution (e.g. "hoops" → basketball, "coding" → programming)
- Region filter chips: Chicago / Champaign–Urbana / Both regions
- Filters: interests, age, days, free only, enrollment status, modality
- Active filter display with clear-all
- Shareable URLs with filter params
- **"Show programs near me" button**: orange gradient, auto-opens map, shows distance banner
- Result count display with distance-sorted note when location active

### Map view
- **Fixed**: Leaflet now imported as local npm package — no CDN dependency; tiles always load
- Leaflet CSS imported in `ProgramMap.tsx` via bundler (no CDN script needed)
- Color-coded circle markers: cobalt (Chicago), orange (C-U), gray (citywide/approx), purple (user location)
- Double `invalidateSize()` on tab reveal (50ms + 300ms) for reliability
- Tile error banner if OpenStreetMap CDN is unavailable
- Click marker → highlights program card in sidebar list
- Programs without coordinates remain in sidebar list
- Legend overlay and program count overlay
- Near-me: sorts results + auto-opens map

### Program Detail pages
- Full program details: description, eligibility, schedule, cost, stipend, enrollment status
- **Getting started section**: official application button, questions to ask (for unknown fields), prewritten inquiry message with copy button
- **Share button**: uses Web Share API with clipboard fallback + toast notification
- **Print button**: window.print()
- **Track button**: links to My Opportunities tracker
- Save, compare, feedback (too far / wrong schedule / etc.)
- Alternative programs section
- Source URL and last-checked date
- **View recording**: every opened detail page is logged to recently viewed history

### My Opportunities (`/opportunities`)
- **New page** — full tracking system persisted per profile in localStorage
- **Recently viewed**: auto-logged when detail pages are opened, sortable, clearable
- **Status tracking**: 6 user-managed statuses (Interested → Want to apply → Planning to contact → Applied → Participating → No longer interested)
- **Program checklist**: editable checklist with default steps, check/uncheck with timestamps, add/remove custom steps, progress bar
- **Private notes**: editable text note per program, stored locally only
- **Overview counts**: want to apply / applied / participating totals
- **Tabs**: Tracked programs (grouped by status) / Recently viewed
- Storage disclaimer shown on page

### AI Assistant (Ask Branch)
- Full conversation screen with profile context
- **Live status bar** — polls `/api/ai-status` every 30s, shows "AI active · ollama / llama3.2" or "Filter mode" with reason
- Profile context panel (expandable, shows interests/availability/neighborhood)
- Profile switcher in chat header (parent accounts with multiple children)
- Follow-up question chips after first message
- Animated typing indicator
- Program cards rendered inline in chat (clickable)
- Backend endpoint: `POST /api/assistant` with rate limiting (20 req/min), input validation, 45s timeout
- Ollama status check: `GET /api/ai-status`
- Falls back gracefully to filter-based mode when AI unavailable — labeled clearly

### Profiles and onboarding
- 8-step onboarding flow with LocationSearch autocomplete
- Multiple profiles per session (parent/child switching)
- Profile affects recommendations, map, assistant context
- Persistent via localStorage

### Saved opportunities
- Save/unsave programs from program cards and detail pages
- Saved tab shows all saved programs
- Persistent per profile

### Organizations directory
- **43 real organizations** listed with source URLs and favicon logos
- Logo display: Google favicon API; falls back to initial letter if favicon unavailable
- Photo strip on Organizations page header
- Region filter (Chicago / C-U)
- Organization cards with website links

---

## Directory counts (verified — December 11, 2026)

| Region | Organizations | Programs | Notes |
|---|---|---|---|
| Chicago | ~30 | ~38 | After School Matters, BASE Chicago, Black Star Project, Chicago CRED, OneGoal, Urban Prep, Young Chicago Authors, Chicago Scholars, Chicago Park District, CPL (YouMedia), UIC CHANCE, Metropolitan Family Services, Engage Chicago, Mikva Challenge, Youth Guidance (BAM), Free Spirit Media, Inspiration Corporation, Skills for Chicagoland's Future, Street Level Youth Media, Chicago Youth Programs, BUILD Chicago, YMCA of Metropolitan Chicago, Chicago Urban League, Breakthrough Urban Ministries, SkyArt Chicago, Chicago Tech Academy, and others |
| Champaign–Urbana | ~13 | ~11 | Champaign Park District, Urbana Park District, Champaign Public Library, UI Extension, Parkland College, Big Brothers Big Sisters, Don Moyer Boys & Girls Club, YMCA of Champaign County, Illinois Leadership Center |
| **Total** | **~43 real orgs** | **~49 real programs** | All have sourceUrl + sourceLastChecked |

**Total real listings: 86** (43 orgs + 49 programs)
**Gap to target of 100:** ~14 listings remaining. All existing listings have sourceUrl and sourceLastChecked.

**Sample/demo programs:** 2 (kept strictly separate, only shown in demo mode, never in public search)

---

## Photo assets (`public/images/`)
| Filename | Contents |
|---|---|
| `brandon-portrait.webp` | Brandon Williams-Orr portrait |
| `base-baseball-coaching.webp` | BASE Chicago indoor baseball coaching |
| `base-scholars-event.webp` | Scholars event with awards backdrop |
| `base-campus-visit.webp` | Students in BASE hoodies on campus steps |
| `black-star-certificates.webp` | Black Star Project certificate ceremony |
| `black-star-reading.jpeg` | Black Star Project reading program |
| `mystory1.jpg` | Brandon and brothers at U of I |
| `nbaallstar.jpg` | NBA All-Star event |
| `nbaallstar2.jpg` | NBA All-Star event (2) |
| `graduation.jpg` | Graduation photo |
| `wonbostoncomp.jpg` | Boston competition win |
| `goingtocollege.jpg` | Brothers in Illini shirts |
| `winningessay.jpg` | Essay award photo |
| `garfield-park-baseball.jpg` | Garfield Park baseball players |

---

## Known limitations

1. **No authenticated accounts** — profiles stored in localStorage only; no server-side user accounts, database, or cross-device sync
2. **No inquiry delivery** — the inquiry workflow shows a draft message; Branch does not deliver inquiries to real organizations
3. **No organization workspace** — org staff login, program management, and inquiry responses not built
4. **Enrollment status unverified** — most programs show `enrollmentStatus: 'unknown'`; real-time status requires direct org relationships
5. **Distance is straight-line** — not travel time; real routing requires a third-party API
6. **Map marker icons** — using unpkg CDN for the default Leaflet marker PNG files; tiles are from OpenStreetMap
7. **Ollama must remain running** — `ollama serve` must be active in a terminal for Ask Branch AI to work; if Ollama stops, the assistant falls back to filter mode automatically
8. **Local demo only** — this is a local development build; shared links reference localhost:XXXX and are not accessible to others

---

## What must remain running during demonstration

1. **Terminal 1:** `ollama serve` — provides local AI
2. **Terminal 2:** `npm run dev` — starts both Vite (frontend) and Express (API server)
3. Open the URL shown in terminal 2 (e.g. http://localhost:5178)

If Ollama was already running from a previous session, you only need to run `npm run dev`.

---

## Student journey (verified)

1. Home → "Sports & fitness" interest tile → Discover page pre-filtered for sports
2. Click "Show programs near me" → map opens, programs sorted by distance
3. Click program → Program detail page with Getting started, source, sharing
4. Click Track → My Opportunities page → set status, add checklist
5. Click Save → program appears in saved list

## Parent journey (verified)

1. Home → Get started → Onboarding → profile created
2. Discover → filter by region, interest, free-only
3. Open program → Getting started section → copy prewritten inquiry
4. My Opportunities → Track → set status "Want to apply" → add note → work through checklist

---

## IBM Bob development log

1. **Initial scaffold** — Vite + React + TypeScript + Express project; core types, Zustand store, design system
2. **Stage 1 build** — Onboarding flow, profile matching engine, program directory (10 Chicago orgs), homepage, navigation, ProgramCard, LocationSearch, AI assistant (intent-based)
3. **Redesign session** — Cobalt-blue design system, navigation rewrite, homepage redesign, region support (Chicago + Champaign–Urbana), Fuse.js search, expanded directory (50+ listings), compact ProgramCard, About page update
4. **Completion session** — Fuse.js wired into Explore, synonym resolution, shareable URLs, region filter chips, Organizations page, Assistant wired to searchPrograms(), mobile CSS, final build verification
5. **Stage 5 — AI Assistant upgrade** — AskFAB component, "Ask" in desktop nav, live AI status bar, profile context panel, profile switcher in chat, follow-up chips, typing indicator, Ollama status endpoint, rate limiting (20 RPM), richer system prompt, .env created with Ollama defaults
6. **Branch rename + photos + map fix** — App renamed to Branch throughout; About page gallery + lightbox; founder section with portrait; LinkedIn link; map invalidateSize fix (blank map resolved); interest tile image URLs updated; directory expanded to 32 orgs / 34 programs
7. **Final submission pass (session 7)** — Identified and copied Brandon's 5 webp photos; renamed to descriptive filenames; updated About.tsx + Home.tsx; fixed portrait onError; updated interest tile Unsplash URLs; verified AI endpoint (ollama/llama3.2 live); TypeScript 0 errors; build 2.11s
8. **Personal photos + Illini branding (session 8)** — Hero slideshow with 6 personal photos (black-star-certificates first, then personal photos); interest tiles updated (goingtocollege, winningessay); My Story gallery 12 photos; "My Story" rename throughout; Home link added to nav; Illini orange accents; org logos via favicon API; 5 new Chicago orgs; "Show programs near me" button redesigned; Organizations photo strip
9. **Final challenge submission pass (session 9)** — Map fixed (local leaflet npm import, CDN removed); About page copy accurate (AI live, storage honest, no fake partnerships); founder portrait B-overlay fixed (z-index, only shows as fallback); My Opportunities page built (view history, 6 tracking statuses, editable checklist, private notes, per-profile persistence); ProgramDetail: Getting started section, prewritten inquiry, Share, Print, Track buttons; directory expanded to 86 listings (43 orgs + 49 programs); TypeScript 0 errors; production build 2.71s
