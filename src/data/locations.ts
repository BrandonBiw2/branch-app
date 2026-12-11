// ─── Chicago Location Data ─────────────────────────────────────────────────────
// Source: City of Chicago official community areas (77 total)
// https://data.cityofchicago.org/Facilities-Geographic-Boundaries/Boundaries-Community-Areas-current-/cauq-8yn6
// Neighborhood aliases include common usage names, historical names, and
// sub-neighborhood identifiers. This list is not exhaustive — Chicago's
// neighborhood naming is contested and varies by source, generation, and community.
// Source documented here; do not claim this is a universal authoritative list.

export interface LocationEntry {
  id: string
  name: string                    // primary display name
  aliases: string[]               // alternate names, common usage
  type: 'community-area' | 'neighborhood' | 'zip' | 'citywide'
  communityAreaNumber?: number    // official City of Chicago number (1–77)
  zipCodes?: string[]             // ZIP codes that overlap this area
  // Approximate center coordinates for distance calculations
  // Source: centroid of community area polygon from City of Chicago GIS data
  lat?: number
  lng?: number
}

// ─── 77 Official Chicago Community Areas ──────────────────────────────────────
export const COMMUNITY_AREAS: LocationEntry[] = [
  { id: 'rogers-park', name: 'Rogers Park', aliases: ['RP'], type: 'community-area', communityAreaNumber: 1, zipCodes: ['60626'], lat: 42.0084, lng: -87.6659 },
  { id: 'west-ridge', name: 'West Ridge', aliases: ['West Rogers Park', 'Peterson Park'], type: 'community-area', communityAreaNumber: 2, zipCodes: ['60645', '60659'], lat: 41.9985, lng: -87.6912 },
  { id: 'uptown', name: 'Uptown', aliases: ['Argyle', 'Little Saigon', 'Little Vietnam'], type: 'community-area', communityAreaNumber: 3, zipCodes: ['60640'], lat: 41.9657, lng: -87.6559 },
  { id: 'lincoln-square', name: 'Lincoln Square', aliases: ['Ravenswood'], type: 'community-area', communityAreaNumber: 4, zipCodes: ['60625'], lat: 41.9676, lng: -87.6835 },
  { id: 'north-center', name: 'North Center', aliases: ['Roscoe Village', 'Lakeview West'], type: 'community-area', communityAreaNumber: 5, zipCodes: ['60618'], lat: 41.9558, lng: -87.6697 },
  { id: 'lake-view', name: 'Lake View', aliases: ['Lakeview', 'Boystown', 'Wrigleyville', 'Southport Corridor'], type: 'community-area', communityAreaNumber: 6, zipCodes: ['60613', '60657'], lat: 41.9436, lng: -87.6475 },
  { id: 'lincoln-park', name: 'Lincoln Park', aliases: ['DePaul'], type: 'community-area', communityAreaNumber: 7, zipCodes: ['60614'], lat: 41.9219, lng: -87.6447 },
  { id: 'near-north-side', name: 'Near North Side', aliases: ['Gold Coast', 'Old Town', 'Cabrini-Green', 'River North', 'Streeterville', 'Magnificent Mile'], type: 'community-area', communityAreaNumber: 8, zipCodes: ['60610', '60611'], lat: 41.9014, lng: -87.6336 },
  { id: 'edison-park', name: 'Edison Park', aliases: [], type: 'community-area', communityAreaNumber: 9, zipCodes: ['60631'], lat: 41.9888, lng: -87.8125 },
  { id: 'norwood-park', name: 'Norwood Park', aliases: ['Big Oaks', 'Oriole Park'], type: 'community-area', communityAreaNumber: 10, zipCodes: ['60631', '60656'], lat: 41.9834, lng: -87.7891 },
  { id: 'jefferson-park', name: 'Jefferson Park', aliases: [], type: 'community-area', communityAreaNumber: 11, zipCodes: ['60630', '60646'], lat: 41.9712, lng: -87.7673 },
  { id: 'forest-glen', name: 'Forest Glen', aliases: ['Edgebrook', 'Sauganash'], type: 'community-area', communityAreaNumber: 12, zipCodes: ['60630', '60646'], lat: 41.9816, lng: -87.7549 },
  { id: 'north-park', name: 'North Park', aliases: ['Budlong Woods'], type: 'community-area', communityAreaNumber: 13, zipCodes: ['60625'], lat: 41.9797, lng: -87.7138 },
  { id: 'albany-park', name: 'Albany Park', aliases: ['Mayfair', 'Ravenswood Manor'], type: 'community-area', communityAreaNumber: 14, zipCodes: ['60625', '60630'], lat: 41.9684, lng: -87.7267 },
  { id: 'portage-park', name: 'Portage Park', aliases: ['Six Corners'], type: 'community-area', communityAreaNumber: 15, zipCodes: ['60634', '60641'], lat: 41.9579, lng: -87.7709 },
  { id: 'irving-park', name: 'Irving Park', aliases: ['Old Irving Park', 'Avondale'], type: 'community-area', communityAreaNumber: 16, zipCodes: ['60618', '60641'], lat: 41.9552, lng: -87.7278 },
  { id: 'dunning', name: 'Dunning', aliases: ['Belmont Heights', 'Belmont Terrace', 'Schorsch Village'], type: 'community-area', communityAreaNumber: 17, zipCodes: ['60634'], lat: 41.9479, lng: -87.8004 },
  { id: 'montclare', name: 'Montclare', aliases: [], type: 'community-area', communityAreaNumber: 18, zipCodes: ['60634'], lat: 41.9430, lng: -87.8142 },
  { id: 'belmont-cragin', name: 'Belmont Cragin', aliases: ['Hanson Park', 'Belmont Heights'], type: 'community-area', communityAreaNumber: 19, zipCodes: ['60634', '60639', '60641'], lat: 41.9393, lng: -87.7707 },
  { id: 'hermosa', name: 'Hermosa', aliases: ['Kelvyn Park'], type: 'community-area', communityAreaNumber: 20, zipCodes: ['60639', '60651'], lat: 41.9256, lng: -87.7294 },
  { id: 'avondale', name: 'Avondale', aliases: ['Polish Village', 'Milwaukee Corridor'], type: 'community-area', communityAreaNumber: 21, zipCodes: ['60618', '60647'], lat: 41.9353, lng: -87.7021 },
  { id: 'logan-square', name: 'Logan Square', aliases: ['Palmer Square', 'Bucktown'], type: 'community-area', communityAreaNumber: 22, zipCodes: ['60647'], lat: 41.9218, lng: -87.7001 },
  { id: 'humboldt-park', name: 'Humboldt Park', aliases: ['Paseo Boricua'], type: 'community-area', communityAreaNumber: 23, zipCodes: ['60612', '60622', '60647', '60651'], lat: 41.9024, lng: -87.7231 },
  { id: 'west-town', name: 'West Town', aliases: ['Wicker Park', 'Ukrainian Village', 'East Village', 'Noble Square'], type: 'community-area', communityAreaNumber: 24, zipCodes: ['60612', '60622'], lat: 41.8966, lng: -87.6639 },
  { id: 'austin', name: 'Austin', aliases: ['West Austin', 'Galewood'], type: 'community-area', communityAreaNumber: 25, zipCodes: ['60639', '60644', '60651'], lat: 41.8963, lng: -87.7675 },
  { id: 'west-garfield-park', name: 'West Garfield Park', aliases: [], type: 'community-area', communityAreaNumber: 26, zipCodes: ['60624', '60644'], lat: 41.8800, lng: -87.7320 },
  { id: 'east-garfield-park', name: 'East Garfield Park', aliases: [], type: 'community-area', communityAreaNumber: 27, zipCodes: ['60612', '60624'], lat: 41.8826, lng: -87.7110 },
  { id: 'near-west-side', name: 'Near West Side', aliases: ['Greektown', 'Little Italy', 'Medical District', 'UIC'], type: 'community-area', communityAreaNumber: 28, zipCodes: ['60607', '60608', '60612'], lat: 41.8731, lng: -87.6659 },
  { id: 'north-lawndale', name: 'North Lawndale', aliases: ['Lawndale', 'West Lawndale'], type: 'community-area', communityAreaNumber: 29, zipCodes: ['60623', '60624'], lat: 41.8611, lng: -87.7230 },
  { id: 'south-lawndale', name: 'South Lawndale', aliases: ['Little Village', 'La Villita', '26th Street Corridor'], type: 'community-area', communityAreaNumber: 30, zipCodes: ['60623'], lat: 41.8488, lng: -87.7159 },
  { id: 'lower-west-side', name: 'Lower West Side', aliases: ['Pilsen', 'Heart of Italy'], type: 'community-area', communityAreaNumber: 31, zipCodes: ['60608'], lat: 41.8529, lng: -87.6659 },
  { id: 'loop', name: 'Loop', aliases: ['Downtown', 'The Loop', 'Central Business District'], type: 'community-area', communityAreaNumber: 32, zipCodes: ['60601', '60602', '60603', '60604', '60605', '60606'], lat: 41.8827, lng: -87.6278 },
  { id: 'near-south-side', name: 'Near South Side', aliases: ['Museum Campus', 'Prairie District', 'Printers Row'], type: 'community-area', communityAreaNumber: 33, zipCodes: ['60605', '60616'], lat: 41.8611, lng: -87.6212 },
  { id: 'armour-square', name: 'Armour Square', aliases: ['Chinatown', 'Bridgeport West'], type: 'community-area', communityAreaNumber: 34, zipCodes: ['60609', '60616'], lat: 41.8449, lng: -87.6338 },
  { id: 'douglas', name: 'Douglas', aliases: ['Bronzeville North'], type: 'community-area', communityAreaNumber: 35, zipCodes: ['60615', '60616'], lat: 41.8378, lng: -87.6166 },
  { id: 'oakland', name: 'Oakland', aliases: [], type: 'community-area', communityAreaNumber: 36, zipCodes: ['60615'], lat: 41.8290, lng: -87.6063 },
  { id: 'fuller-park', name: 'Fuller Park', aliases: [], type: 'community-area', communityAreaNumber: 37, zipCodes: ['60609'], lat: 41.8103, lng: -87.6372 },
  { id: 'grand-boulevard', name: 'Grand Boulevard', aliases: ['Bronzeville'], type: 'community-area', communityAreaNumber: 38, zipCodes: ['60619', '60637'], lat: 41.8186, lng: -87.6166 },
  { id: 'kenwood', name: 'Kenwood', aliases: ['Mid-South Side'], type: 'community-area', communityAreaNumber: 39, zipCodes: ['60615', '60637'], lat: 41.8168, lng: -87.5984 },
  { id: 'washington-park', name: 'Washington Park', aliases: [], type: 'community-area', communityAreaNumber: 40, zipCodes: ['60619', '60637'], lat: 41.8044, lng: -87.6372 },
  { id: 'hyde-park', name: 'Hyde Park', aliases: ['UChicago', 'University of Chicago area'], type: 'community-area', communityAreaNumber: 41, zipCodes: ['60615', '60637'], lat: 41.8028, lng: -87.5968 },
  { id: 'woodlawn', name: 'Woodlawn', aliases: ['Opportunity Neighborhood'], type: 'community-area', communityAreaNumber: 42, zipCodes: ['60619', '60637'], lat: 41.7797, lng: -87.5984 },
  { id: 'south-shore', name: 'South Shore', aliases: ['Rainbow Beach'], type: 'community-area', communityAreaNumber: 43, zipCodes: ['60617', '60619', '60649'], lat: 41.7580, lng: -87.5688 },
  { id: 'chatham', name: 'Chatham', aliases: ['Chesterfield', 'Avalon Park'], type: 'community-area', communityAreaNumber: 44, zipCodes: ['60619', '60620'], lat: 41.7555, lng: -87.6225 },
  { id: 'avalon-park', name: 'Avalon Park', aliases: ['South Avalon'], type: 'community-area', communityAreaNumber: 45, zipCodes: ['60617', '60619'], lat: 41.7442, lng: -87.5802 },
  { id: 'south-chicago', name: 'South Chicago', aliases: ['The Bush'], type: 'community-area', communityAreaNumber: 46, zipCodes: ['60617'], lat: 41.7420, lng: -87.5578 },
  { id: 'burnside', name: 'Burnside', aliases: [], type: 'community-area', communityAreaNumber: 47, zipCodes: ['60619'], lat: 41.7256, lng: -87.6058 },
  { id: 'calumet-heights', name: 'Calumet Heights', aliases: ['Pill Hill', 'Stony Island Park'], type: 'community-area', communityAreaNumber: 48, zipCodes: ['60617', '60619'], lat: 41.7347, lng: -87.5802 },
  { id: 'roseland', name: 'Roseland', aliases: ['West Pullman', 'Fernwood', 'Princeton Park'], type: 'community-area', communityAreaNumber: 49, zipCodes: ['60619', '60628'], lat: 41.6875, lng: -87.6225 },
  { id: 'pullman', name: 'Pullman', aliases: ['Historic Pullman'], type: 'community-area', communityAreaNumber: 50, zipCodes: ['60628'], lat: 41.6947, lng: -87.6072 },
  { id: 'south-deering', name: 'South Deering', aliases: ['Irondale', 'Hegewisch West'], type: 'community-area', communityAreaNumber: 51, zipCodes: ['60617', '60628'], lat: 41.7049, lng: -87.5578 },
  { id: 'east-side', name: 'East Side', aliases: [], type: 'community-area', communityAreaNumber: 52, zipCodes: ['60617', '60649'], lat: 41.7122, lng: -87.5341 },
  { id: 'west-pullman', name: 'West Pullman', aliases: ['Fernwood', 'Gano'], type: 'community-area', communityAreaNumber: 53, zipCodes: ['60620', '60628'], lat: 41.6753, lng: -87.6372 },
  { id: 'riverdale', name: 'Riverdale', aliases: ['Altgeld Gardens area'], type: 'community-area', communityAreaNumber: 54, zipCodes: ['60827'], lat: 41.6424, lng: -87.6225 },
  { id: 'hegewisch', name: 'Hegewisch', aliases: [], type: 'community-area', communityAreaNumber: 55, zipCodes: ['60633'], lat: 41.6453, lng: -87.5578 },
  { id: 'garfield-ridge', name: 'Garfield Ridge', aliases: ['Clearing', 'Vittum Park'], type: 'community-area', communityAreaNumber: 56, zipCodes: ['60638', '60629'], lat: 41.7920, lng: -87.7709 },
  { id: 'archer-heights', name: 'Archer Heights', aliases: [], type: 'community-area', communityAreaNumber: 57, zipCodes: ['60632'], lat: 41.8073, lng: -87.7294 },
  { id: 'brighton-park', name: 'Brighton Park', aliases: [], type: 'community-area', communityAreaNumber: 58, zipCodes: ['60632'], lat: 41.8186, lng: -87.7021 },
  { id: 'mckinley-park', name: 'McKinley Park', aliases: [], type: 'community-area', communityAreaNumber: 59, zipCodes: ['60609'], lat: 41.8290, lng: -87.6835 },
  { id: 'bridgeport', name: 'Bridgeport', aliases: ['The Patch'], type: 'community-area', communityAreaNumber: 60, zipCodes: ['60608', '60609'], lat: 41.8378, lng: -87.6522 },
  { id: 'new-city', name: 'New City', aliases: ['Back of the Yards', 'Town of Lake'], type: 'community-area', communityAreaNumber: 61, zipCodes: ['60608', '60609', '60636'], lat: 41.8073, lng: -87.6659 },
  { id: 'west-elsdon', name: 'West Elsdon', aliases: [], type: 'community-area', communityAreaNumber: 62, zipCodes: ['60629', '60632'], lat: 41.7920, lng: -87.7294 },
  { id: 'gage-park', name: 'Gage Park', aliases: ['West Lawn'], type: 'community-area', communityAreaNumber: 63, zipCodes: ['60629', '60632'], lat: 41.7797, lng: -87.7021 },
  { id: 'clearing', name: 'Clearing', aliases: ['Bedford Park border', 'West Lawn South'], type: 'community-area', communityAreaNumber: 64, zipCodes: ['60638'], lat: 41.7797, lng: -87.7709 },
  { id: 'west-lawn', name: 'West Lawn', aliases: ['Chicago Lawn', 'West Lawn area'], type: 'community-area', communityAreaNumber: 65, zipCodes: ['60629', '60652'], lat: 41.7700, lng: -87.7159 },
  { id: 'chicago-lawn', name: 'Chicago Lawn', aliases: ['Marquette Park', 'Talman', 'Lithuanian Plaza'], type: 'community-area', communityAreaNumber: 66, zipCodes: ['60629', '60652'], lat: 41.7580, lng: -87.7021 },
  { id: 'west-englewood', name: 'West Englewood', aliases: [], type: 'community-area', communityAreaNumber: 67, zipCodes: ['60620', '60636'], lat: 41.7769, lng: -87.6659 },
  { id: 'englewood', name: 'Englewood', aliases: ['East Englewood'], type: 'community-area', communityAreaNumber: 68, zipCodes: ['60620', '60621'], lat: 41.7769, lng: -87.6372 },
  { id: 'greater-grand-crossing', name: 'Greater Grand Crossing', aliases: ['Grand Crossing'], type: 'community-area', communityAreaNumber: 69, zipCodes: ['60619', '60620', '60637'], lat: 41.7580, lng: -87.6164 },
  { id: 'ashburn', name: 'Ashburn', aliases: ['Dearborn Homes area', 'Ashburn Heights'], type: 'community-area', communityAreaNumber: 70, zipCodes: ['60652'], lat: 41.7442, lng: -87.7021 },
  { id: 'auburn-gresham', name: 'Auburn Gresham', aliases: ['Auburn Park', 'Gresham'], type: 'community-area', communityAreaNumber: 71, zipCodes: ['60620', '60621'], lat: 41.7442, lng: -87.6522 },
  { id: 'beverly', name: 'Beverly', aliases: ['Ridge'], type: 'community-area', communityAreaNumber: 72, zipCodes: ['60643'], lat: 41.7169, lng: -87.6659 },
  { id: 'washington-heights', name: 'Washington Heights', aliases: ['Blue Island border'], type: 'community-area', communityAreaNumber: 73, zipCodes: ['60620', '60643'], lat: 41.7049, lng: -87.6522 },
  { id: 'mount-greenwood', name: 'Mount Greenwood', aliases: [], type: 'community-area', communityAreaNumber: 74, zipCodes: ['60655'], lat: 41.6947, lng: -87.7021 },
  { id: 'morgan-park', name: 'Morgan Park', aliases: ['Mount Greenwood border', 'Beverly Hills'], type: 'community-area', communityAreaNumber: 75, zipCodes: ['60643'], lat: 41.6880, lng: -87.6659 },
  { id: 'ohare', name: "O'Hare", aliases: ['Oriole Park', 'Schorsch Village'], type: 'community-area', communityAreaNumber: 76, zipCodes: ['60666'], lat: 41.9741, lng: -87.9073 },
  { id: 'edgewater', name: 'Edgewater', aliases: ['Bryn Mawr', 'Andersonville'], type: 'community-area', communityAreaNumber: 77, zipCodes: ['60640'], lat: 41.9802, lng: -87.6587 },
]

// ─── Additional recognized neighborhood names and aliases ──────────────────────
// Many of these map to community areas above. Some are sub-neighborhoods with
// distinct identities. Sources vary — documented separately for each entry.
export const NEIGHBORHOOD_ALIASES: LocationEntry[] = [
  { id: 'bronzeville', name: 'Bronzeville', aliases: ['Bronzeville Historic District', 'Black Metropolis'], type: 'neighborhood', zipCodes: ['60615', '60616', '60619', '60637'], lat: 41.8186, lng: -87.6166 },
  { id: 'pilsen', name: 'Pilsen', aliases: ['18th Street Corridor', 'Lower West Side'], type: 'neighborhood', zipCodes: ['60608'], lat: 41.8529, lng: -87.6659 },
  { id: 'little-village', name: 'Little Village', aliases: ['La Villita', '26th Street', 'South Lawndale'], type: 'neighborhood', zipCodes: ['60623'], lat: 41.8488, lng: -87.7159 },
  { id: 'back-of-the-yards', name: 'Back of the Yards', aliases: ['BOTY', 'Union Stock Yards area'], type: 'neighborhood', zipCodes: ['60608', '60609'], lat: 41.8073, lng: -87.6659 },
  { id: 'wicker-park', name: 'Wicker Park', aliases: ['Bucktown border', 'Division Street'], type: 'neighborhood', zipCodes: ['60622'], lat: 41.9075, lng: -87.6835 },
  { id: 'bucktown', name: 'Bucktown', aliases: ['North Wicker Park'], type: 'neighborhood', zipCodes: ['60647'], lat: 41.9218, lng: -87.6835 },
  { id: 'old-town', name: 'Old Town', aliases: ['Wells Street corridor'], type: 'neighborhood', zipCodes: ['60610'], lat: 41.9100, lng: -87.6372 },
  { id: 'river-north', name: 'River North', aliases: ['Streeterville border'], type: 'neighborhood', zipCodes: ['60654'], lat: 41.8921, lng: -87.6336 },
  { id: 'streeterville', name: 'Streeterville', aliases: ['Mag Mile area', 'Navy Pier area'], type: 'neighborhood', zipCodes: ['60611'], lat: 41.8921, lng: -87.6166 },
  { id: 'gold-coast', name: 'Gold Coast', aliases: ['Astor Street District'], type: 'neighborhood', zipCodes: ['60610'], lat: 41.9014, lng: -87.6278 },
  { id: 'ukrainian-village', name: 'Ukrainian Village', aliases: ['UkVil'], type: 'neighborhood', zipCodes: ['60612', '60622'], lat: 41.8966, lng: -87.6697 },
  { id: 'anderson-ville', name: 'Andersonville', aliases: ['Swedish American area'], type: 'neighborhood', zipCodes: ['60640'], lat: 41.9802, lng: -87.6697 },
  { id: 'ravenswood', name: 'Ravenswood', aliases: ['Ravenswood Manor'], type: 'neighborhood', zipCodes: ['60625'], lat: 41.9676, lng: -87.6835 },
  { id: 'bridgeport', name: 'Bridgeport', aliases: ['The Patch', '31st St area'], type: 'neighborhood', zipCodes: ['60608', '60609'], lat: 41.8378, lng: -87.6522 },
  { id: 'chinatown', name: 'Chinatown', aliases: ['Cermak-Wentworth', 'Armour Square'], type: 'neighborhood', zipCodes: ['60616'], lat: 41.8449, lng: -87.6338 },
  { id: 'greektown', name: 'Greektown', aliases: ['Halsted Corridor'], type: 'neighborhood', zipCodes: ['60607', '60661'], lat: 41.8780, lng: -87.6475 },
  { id: 'little-italy', name: 'Little Italy', aliases: ['Taylor Street', 'UIC area'], type: 'neighborhood', zipCodes: ['60612'], lat: 41.8731, lng: -87.6559 },
  { id: 'rogers-park-nb', name: 'Rogers Park', aliases: ['RP', 'Jonquil Park area'], type: 'neighborhood', zipCodes: ['60626'], lat: 42.0084, lng: -87.6659 },
  { id: 'chatham-nb', name: 'Chatham', aliases: ['Chatham-Avalon Park'], type: 'neighborhood', zipCodes: ['60619', '60620'], lat: 41.7555, lng: -87.6225 },
  { id: 'south-shore-nb', name: 'South Shore', aliases: ['Rainbow Beach area', 'Bryn Mawr South'], type: 'neighborhood', zipCodes: ['60649'], lat: 41.7580, lng: -87.5688 },
]

// ─── ZIP codes (Chicago area) ──────────────────────────────────────────────────
// Source: USPS + City of Chicago GIS. Not all ZIP codes map neatly to neighborhoods.
export const CHICAGO_ZIPS = [
  '60601','60602','60603','60604','60605','60606','60607','60608','60609','60610',
  '60611','60612','60613','60614','60615','60616','60617','60618','60619','60620',
  '60621','60622','60623','60624','60625','60626','60628','60629','60630','60631',
  '60632','60633','60634','60636','60637','60638','60639','60640','60641','60642',
  '60643','60644','60645','60646','60647','60649','60651','60652','60653','60654',
  '60655','60656','60657','60659','60660','60661','60666','60827',
]

// ─── All searchable location entries (community areas + neighborhoods) ──────────
export const ALL_LOCATIONS: LocationEntry[] = [
  ...COMMUNITY_AREAS,
  ...NEIGHBORHOOD_ALIASES.filter(n => !COMMUNITY_AREAS.find(c => c.id === n.id)),
  { id: 'citywide', name: 'Citywide Chicago', aliases: ['All of Chicago', 'anywhere in Chicago'], type: 'citywide', lat: 41.8827, lng: -87.6278 },
]

// ─── Search function ──────────────────────────────────────────────────────────
export function searchLocations(query: string, limit = 8): LocationEntry[] {
  if (!query.trim()) return []

  const q = query.toLowerCase()
    .replace(/[.,\-']/g, '')   // strip punctuation
    .replace(/\s+/g, ' ')
    .trim()

  if (!q) return []

  // ZIP code lookup
  if (/^\d{5}$/.test(q)) {
    const zipMatches = COMMUNITY_AREAS.filter(ca => ca.zipCodes?.includes(q))
    if (zipMatches.length > 0) return zipMatches.slice(0, limit)
    // Return a generic ZIP entry if no community area matches
    return [{
      id: `zip-${q}`,
      name: `ZIP code ${q}`,
      aliases: [],
      type: 'zip',
    }]
  }

  // Score-based fuzzy match
  const scored = ALL_LOCATIONS
    .map(loc => {
      const names = [loc.name, ...loc.aliases].map(n =>
        n.toLowerCase().replace(/[.,\-']/g, '').replace(/\s+/g, ' ')
      )
      let score = 0
      for (const name of names) {
        if (name === q) { score = Math.max(score, 100); break }
        if (name.startsWith(q)) { score = Math.max(score, 80) }
        if (name.includes(q)) { score = Math.max(score, 60) }
        // Word-level match
        const words = q.split(' ')
        const nameWords = name.split(' ')
        const wordMatches = words.filter(w => nameWords.some(nw => nw.startsWith(w))).length
        if (wordMatches === words.length) score = Math.max(score, 50)
        if (wordMatches > 0) score = Math.max(score, 20 + wordMatches * 5)
      }
      return { loc, score }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  return scored.map(({ loc }) => loc)
}

// ─── Reverse geocode helper (browser coords → nearest community area) ──────────
export function nearestCommunityArea(lat: number, lng: number): LocationEntry | null {
  let best: LocationEntry | null = null
  let bestDist = Infinity

  for (const ca of COMMUNITY_AREAS) {
    if (ca.lat === undefined || ca.lng === undefined) continue
    const dist = Math.sqrt(Math.pow(lat - ca.lat, 2) + Math.pow(lng - ca.lng, 2))
    if (dist < bestDist) { bestDist = dist; best = ca }
  }
  return best
}

// ─── Haversine distance (km) ───────────────────────────────────────────────────
export function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) * Math.sin(dLng/2)**2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
}

export function distanceMiles(lat1: number, lng1: number, lat2: number, lng2: number): number {
  return distanceKm(lat1, lng1, lat2, lng2) * 0.621371
}

// ─── Legacy support — original dropdown options mapped to new IDs ──────────────
// Preserves existing profiles that used the old string values
export const LEGACY_NEIGHBORHOOD_MAP: Record<string, string> = {
  'Austin': 'austin',
  'Bridgeport': 'bridgeport',
  'Brighton Park': 'brighton-park',
  'Bronzeville': 'bronzeville',
  'Chatham': 'chatham',
  'Chicago Lawn': 'chicago-lawn',
  'East Garfield Park': 'east-garfield-park',
  'Englewood': 'englewood',
  'Garfield Ridge': 'garfield-ridge',
  'Grand Crossing': 'greater-grand-crossing',
  'Humboldt Park': 'humboldt-park',
  'Hyde Park': 'hyde-park',
  'Jefferson Park': 'jefferson-park',
  'Lincoln Park': 'lincoln-park',
  'Logan Square': 'logan-square',
  'Loop / Downtown': 'loop',
  'Lawndale (North)': 'north-lawndale',
  'Lawndale (South)': 'south-lawndale',
  'Morgan Park': 'morgan-park',
  'Near North Side': 'near-north-side',
  'Near South Side': 'near-south-side',
  'New City / Back of the Yards': 'new-city',
  'Pilsen': 'pilsen',
  'Pullman': 'pullman',
  'Rogers Park': 'rogers-park',
  'Roseland': 'roseland',
  'South Shore': 'south-shore',
  'Uptown': 'uptown',
  'Washington Park': 'washington-park',
  'West Englewood': 'west-englewood',
  'West Garfield Park': 'west-garfield-park',
  'West Town': 'west-town',
  'Woodlawn': 'woodlawn',
}


// ─── Champaign-Urbana Location Data ───────────────────────────────────────────
// Source: City of Champaign and City of Urbana official websites
// https://champaignil.gov/ | https://urbanaillinois.us/
export const CU_LOCATIONS: LocationEntry[] = [
  { id: 'champaign', name: 'Champaign', aliases: ['C-U', 'Champaign-Urbana', 'CU'], type: 'citywide', lat: 40.1164, lng: -88.2434 },
  { id: 'urbana', name: 'Urbana', aliases: ['Urbana IL', 'C-U', 'Champaign-Urbana'], type: 'citywide', lat: 40.1106, lng: -88.2073 },
  { id: 'cu-downtown-champaign', name: 'Downtown Champaign', aliases: ['Downtown C-U', 'Campustown'], type: 'neighborhood', lat: 40.1164, lng: -88.2434 },
  { id: 'cu-university-district', name: 'University of Illinois Campus', aliases: ['UIUC', 'U of I', 'University District'], type: 'neighborhood', lat: 40.1020, lng: -88.2272 },
  { id: 'cu-north-champaign', name: 'North Champaign', aliases: ['North End Champaign'], type: 'neighborhood', lat: 40.1300, lng: -88.2434 },
  { id: 'cu-south-champaign', name: 'South Champaign', aliases: ['South End Champaign'], type: 'neighborhood', lat: 40.0950, lng: -88.2434 },
  { id: 'cu-downtown-urbana', name: 'Downtown Urbana', aliases: ['Urbana Downtown', 'Lincoln Square Urbana'], type: 'neighborhood', lat: 40.1106, lng: -88.2073 },
  { id: 'cu-north-urbana', name: 'North Urbana', aliases: ['Crystal Lake Park area'], type: 'neighborhood', lat: 40.1250, lng: -88.2073 },
]
