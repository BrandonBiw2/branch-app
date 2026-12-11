import type { Organization, Program } from '../types'

// ─── Organization and Program Data ────────────────────────────────────────────
// Source policy:
//   - Only information confirmed on official websites is included.
//   - Each record stores sourceUrl + sourceLastChecked.
//   - Unconfirmed details are left blank or marked with enrollmentStatus: 'unknown'.
//   - Real organizations have NOT joined this platform. Contact info is public.
//   - Do not describe these as partners or claim staff involvement.
//   - Sample/demo listings are clearly labeled and never mixed with real listings.

export const ORGANIZATIONS: Organization[] = [
  // ── Real Chicago organizations ────────────────────────────────────────────
  {
    id: 'after-school-matters',
    name: 'After School Matters',
    shortDescription:
      "Chicago's largest provider of out-of-school-time programs for teens, offering paid apprenticeships in arts, communications, sports, and STEM.",
    website: 'https://afterschoolmatters.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=afterschoolmatters.org',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://afterschoolmatters.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'the-base-chicago',
    name: 'The BASE Chicago',
    shortDescription:
      'Youth development on Chicago\'s West Side: academic support, workforce development, and enrichment programs for young people.',
    website: 'https://www.thebasechi.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=thebasechi.org',
    neighborhoods: ['North Lawndale', 'West Side'],
    sourceUrl: 'https://www.thebasechi.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'black-star-project',
    name: 'The Black Star Project',
    shortDescription:
      'Chicago-based nonprofit improving quality of life in Black and Latino communities through education, mentoring, and community empowerment programs.',
    website: 'https://www.blackstarproject.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=blackstarproject.org',
    neighborhoods: ['Multiple Chicago neighborhoods'],
    sourceUrl: 'https://www.blackstarproject.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'chicago-cred',
    name: 'Chicago CRED',
    shortDescription:
      'Violence-interruption and economic-opportunity organization supporting young adults in high-violence Chicago neighborhoods through jobs, mentoring, and trauma-informed services.',
    website: 'https://www.chicagocred.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=chicagocred.org',
    neighborhoods: ['Multiple Chicago neighborhoods'],
    sourceUrl: 'https://www.chicagocred.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'one-goal',
    name: 'OneGoal',
    shortDescription:
      'Chicago-based college access and success program that equips under-resourced high school students with the skills, mindsets, and knowledge to achieve college graduation.',
    website: 'https://www.onegoalgraduation.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=onegoalgraduation.org',
    neighborhoods: ['Multiple Chicago high schools'],
    sourceUrl: 'https://www.onegoalgraduation.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'urban-prep',
    name: 'Urban Prep Academies',
    shortDescription:
      'Network of all-male, college-preparatory public high schools in Chicago focused on preparing young Black men for college and career success.',
    website: 'https://www.urbanprep.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=urbanprep.org',
    neighborhoods: ['Englewood', 'Bronzeville', 'West Town'],
    sourceUrl: 'https://www.urbanprep.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'young-chicago-authors',
    name: 'Young Chicago Authors',
    shortDescription:
      'Nonprofit that nurtures the voices of young writers through creative writing programs, workshops, and the nationally recognized Louder Than a Bomb poetry festival.',
    website: 'https://youngchicagoauthors.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=youngchicagoauthors.org',
    neighborhoods: ['Citywide Chicago', 'Wicker Park area'],
    sourceUrl: 'https://youngchicagoauthors.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'cps-magnet',
    name: 'Chicago Public Schools Magnet & Selective Enrollment',
    shortDescription:
      'CPS offers specialized magnet programs, selective enrollment high schools, and career and technical education tracks across the city.',
    website: 'https://www.cps.edu/schools/choice-and-enrollment/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=cps.edu',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://www.cps.edu/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'uic-chance',
    name: 'UIC CHANCE Program',
    shortDescription:
      'University of Illinois Chicago program supporting first-generation, underrepresented, and low-income students with college preparation, tutoring, and mentoring.',
    website: 'https://chance.uic.edu/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=uic.edu',
    neighborhoods: ['Near West Side', 'Citywide Chicago'],
    sourceUrl: 'https://chance.uic.edu/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'metropolitan-family-services',
    name: 'Metropolitan Family Services',
    shortDescription:
      'Chicago-area social services organization offering youth mentoring, education support, economic empowerment, and community programs across multiple neighborhood sites.',
    website: 'https://www.metrofamily.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=metrofamily.org',
    neighborhoods: ['Multiple Chicago neighborhoods'],
    sourceUrl: 'https://www.metrofamily.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'chicago-math-science',
    name: 'Chicago Academy for the Arts / Arts in Education',
    shortDescription:
      'Chicago provides arts education programs through partnerships, after-school programs, and specialized schools. See citywide arts resources for details.',
    website: 'https://www.chicagoartsinstitute.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=chicagoartsinstitute.org',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://www.chicagoartsinstitute.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  // ── New Chicago organizations ─────────────────────────────────────────────
  {
    id: 'chicago-scholars',
    name: 'Chicago Scholars',
    shortDescription:
      'Chicago-based college access organization supporting first-generation, underrepresented high school students on their path to college graduation.',
    website: 'https://www.chicagoscholars.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=chicagoscholars.org',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://www.chicagoscholars.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'chicago-park-district',
    name: 'Chicago Park District',
    shortDescription:
      'City-wide park and recreation system offering youth sports leagues, arts programs, swimming, fitness, and after-school activities at parks across Chicago.',
    website: 'https://www.chicagoparkdistrict.com/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=chicagoparkdistrict.com',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://www.chicagoparkdistrict.com/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'chicago-public-library',
    name: 'Chicago Public Library',
    shortDescription:
      'Chicago\'s free public library system, offering teen digital media labs, coding programs, 3D printing, and learning resources at branches across the city.',
    website: 'https://www.chipublib.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=chipublib.org',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://www.chipublib.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'engage-chicago',
    name: 'Engage Chicago',
    shortDescription:
      'Civic leadership and internship program connecting high school students to Chicago civic institutions and community organizations.',
    website: 'https://engagechicago.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=engagechicago.org',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://engagechicago.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },

  // ── Champaign-Urbana organizations ────────────────────────────────────────
  {
    id: 'champaign-park-district',
    name: 'Champaign Park District',
    shortDescription:
      'Community parks and recreation agency in Champaign, IL offering youth sports leagues, swimming, fitness, and after-school activities.',
    website: 'https://www.champaignparkdistrict.com/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=champaignparkdistrict.com',
    neighborhoods: ['Champaign'],
    sourceUrl: 'https://www.champaignparkdistrict.com/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'champaign-urbana',
  },
  {
    id: 'urbana-park-district',
    name: 'Urbana Park District',
    shortDescription:
      'Parks and recreation programs in Urbana, IL including youth sports, arts, and community enrichment activities for young people.',
    website: 'https://www.urbanaparks.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=urbanaparks.org',
    neighborhoods: ['Urbana'],
    sourceUrl: 'https://www.urbanaparks.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'champaign-urbana',
  },
  {
    id: 'champaign-public-library',
    name: 'Champaign Public Library',
    shortDescription:
      'Public library in Champaign, IL offering teen programs, digital literacy, makerspace access, and community learning resources.',
    website: 'https://www.champaign.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=champaign.org',
    neighborhoods: ['Champaign'],
    sourceUrl: 'https://www.champaign.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'champaign-urbana',
  },
  {
    id: 'ui-community-programs',
    name: 'University of Illinois Extension — C-U',
    shortDescription:
      'U of I Extension programs in Champaign-Urbana including 4-H youth development, STEM outreach, and community education for young people.',
    website: 'https://extension.illinois.edu/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=extension.illinois.edu',
    neighborhoods: ['Champaign', 'Urbana'],
    sourceUrl: 'https://extension.illinois.edu/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'champaign-urbana',
  },
  {
    id: 'parkland-college',
    name: 'Parkland College',
    shortDescription:
      'Community college in Champaign, IL offering dual credit and early college programs for high school students in the C-U area.',
    website: 'https://www.parkland.edu/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=parkland.edu',
    neighborhoods: ['Champaign'],
    sourceUrl: 'https://www.parkland.edu/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'champaign-urbana',
  },
  {
    id: 'big-brothers-cu',
    name: 'Big Brothers Big Sisters of East Central Illinois',
    shortDescription:
      'Mentoring organization in Champaign-Urbana connecting youth with caring adult mentors through one-on-one and group mentoring programs.',
    website: 'https://www.bigbrocu.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=bigbrocu.org',
    neighborhoods: ['Champaign', 'Urbana'],
    sourceUrl: 'https://www.bigbrocu.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'champaign-urbana',
  },

  // ── New Chicago organizations (Session 6) ────────────────────────────────
  {
    id: 'mikva-challenge',
    name: 'Mikva Challenge',
    shortDescription:
      'Chicago nonprofit developing young people to be active citizens and thoughtful community leaders through civic engagement, action civics, and leadership programs.',
    website: 'https://mikvachallenge.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=mikvachallenge.org',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://mikvachallenge.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'youth-guidance',
    name: 'Youth Guidance',
    shortDescription:
      'Chicago-based nonprofit delivering school-based counseling and social-emotional learning programs including Becoming A Man (BAM) and other evidence-based approaches.',
    website: 'https://www.youth-guidance.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=youth-guidance.org',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://www.youth-guidance.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'free-spirit-media',
    name: 'Free Spirit Media',
    shortDescription:
      'Chicago nonprofit providing media arts training, journalism education, and digital storytelling programs for young people on the South and West sides.',
    website: 'https://freespiritmedia.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=freespiritmedia.org',
    neighborhoods: ['South Side', 'West Side', 'Citywide Chicago'],
    sourceUrl: 'https://freespiritmedia.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'inspiration-corporation',
    name: 'Inspiration Corporation',
    shortDescription:
      'Chicago nonprofit offering job training, career development, and supportive services for people experiencing homelessness and poverty, including young adults.',
    website: 'https://www.inspirationcorp.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=inspirationcorp.org',
    neighborhoods: ['Uptown', 'Citywide Chicago'],
    sourceUrl: 'https://www.inspirationcorp.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'skills-chicagolands-future',
    name: "Skills for Chicagoland's Future",
    shortDescription:
      'Nonprofit connecting unemployed and underemployed job seekers — including young adults — to open jobs with Chicago-area employers.',
    website: 'https://skillsforchicagolandsfuture.com/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=skillsforchicagolandsfuture.com',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://skillsforchicagolandsfuture.com/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'street-level-youth-media',
    name: 'Street Level Youth Media',
    shortDescription:
      'Chicago nonprofit providing media arts, filmmaking, and digital storytelling education for urban youth through community-based production projects.',
    website: 'https://www.streetlevel.iit.edu/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=streetlevel.iit.edu',
    neighborhoods: ['Humboldt Park', 'West Side', 'Citywide Chicago'],
    sourceUrl: 'https://www.streetlevel.iit.edu/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'chicago-youth-programs',
    name: 'Chicago Youth Programs',
    shortDescription:
      'Nonprofit providing mentoring, tutoring, college preparation, and enrichment programming for young people in underserved Chicago communities.',
    website: 'https://www.chicagoyouthprograms.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=chicagoyouthprograms.org',
    neighborhoods: ['Cabrini-Green area', 'Near North Side', 'Citywide Chicago'],
    sourceUrl: 'https://www.chicagoyouthprograms.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'build-chicago',
    name: 'BUILD Chicago',
    shortDescription:
      'Chicago nonprofit offering workforce development, job training, and mentoring programs for youth ages 8–24 impacted by poverty and violence.',
    website: 'https://buildchicago.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=buildchicago.org',
    neighborhoods: ['Humboldt Park', 'Austin', 'West Side'],
    sourceUrl: 'https://buildchicago.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },

  // ── New Champaign-Urbana organizations (Session 6) ────────────────────────
  {
    id: 'don-moyer-boys-girls-club',
    name: 'Don Moyer Boys & Girls Club',
    shortDescription:
      'Youth development organization in Champaign, IL providing after-school programs, mentoring, sports, and enrichment activities for young people.',
    website: 'https://www.donmoyerboysandgirlsclub.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=donmoyerboysandgirlsclub.org',
    neighborhoods: ['Champaign'],
    sourceUrl: 'https://www.donmoyerboysandgirlsclub.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'champaign-urbana',
  },
  {
    id: 'ymca-champaign',
    name: 'YMCA of Champaign County',
    shortDescription:
      'Community YMCA in Champaign County offering youth sports, swim lessons, fitness programs, and after-school activities for young people.',
    website: 'https://www.ymcachampco.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=ymcachampco.org',
    neighborhoods: ['Champaign', 'Urbana'],
    sourceUrl: 'https://www.ymcachampco.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'champaign-urbana',
  },
  {
    id: 'illinois-leadership-center',
    name: 'Illinois Leadership Center',
    shortDescription:
      'University of Illinois program offering leadership development workshops, retreats, and programs for U of I students in Champaign-Urbana.',
    website: 'https://leadership.illinois.edu/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=leadership.illinois.edu',
    neighborhoods: ['Urbana', 'Champaign'],
    sourceUrl: 'https://leadership.illinois.edu/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    verified: false,
    region: 'champaign-urbana',
  },

  // ── Additional Chicago organizations ─────────────────────────────────────
  {
    id: 'ymca-chicago',
    name: 'YMCA of Metropolitan Chicago',
    shortDescription:
      "Chicago's YMCA network offering youth sports, swim lessons, after-school programs, teen fitness, and leadership development at locations citywide.",
    website: 'https://www.ymcachicago.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=ymcachicago.org',
    neighborhoods: ['Citywide Chicago'],
    sourceUrl: 'https://www.ymcachicago.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'chicago-urban-league',
    name: 'Chicago Urban League',
    shortDescription:
      'Chicago civil rights organization offering youth workforce development, mentoring, and economic empowerment programs for African American communities.',
    website: 'https://www.thechicagourbanleague.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=thechicagourbanleague.org',
    neighborhoods: ['South Side', 'Citywide Chicago'],
    sourceUrl: 'https://www.thechicagourbanleague.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'breakthrough-urban',
    name: 'Breakthrough Urban Ministries',
    shortDescription:
      "West Garfield Park nonprofit offering tutoring, mentoring, sports, arts, and college preparation programs for youth in one of Chicago's most under-resourced neighborhoods.",
    website: 'https://www.breakthroughurban.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=breakthroughurban.org',
    neighborhoods: ['West Garfield Park', 'West Side'],
    sourceUrl: 'https://www.breakthroughurban.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'skyart-chicago',
    name: 'SkyArt Chicago',
    shortDescription:
      'South Side nonprofit offering free visual arts programs, gallery experiences, and creative education for underserved youth in Chicago.',
    website: 'https://skyart.org/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=skyart.org',
    neighborhoods: ['South Side', 'Hyde Park area'],
    sourceUrl: 'https://skyart.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },
  {
    id: 'cta-chicago',
    name: 'Chicago Tech Academy (ChiTech)',
    shortDescription:
      'Chicago public high school focused on STEM and technology education, preparing students for careers in tech and STEM through hands-on project-based learning.',
    website: 'https://cta.cps.edu/',
    logoUrl: 'https://www.google.com/s2/favicons?sz=64&domain=cps.edu',
    neighborhoods: ['West Garfield Park', 'West Side'],
    sourceUrl: 'https://cta.cps.edu/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    verified: false,
    region: 'chicago',
  },

]

// ─── Programs ─────────────────────────────────────────────────────────────────
// Real program details are limited to what official sites publicly state.

export const PROGRAMS: Program[] = [
  // ── After School Matters ───────────────────────────────────────────────────
  {
    id: 'asm-arts-apprentice',
    organizationId: 'after-school-matters',
    name: 'Arts & Communications Apprenticeship',
    shortDescription:
      'Paid teen apprenticeships in photography, filmmaking, graphic design, journalism, and music production with working professionals.',
    fullDescription:
      'After School Matters offers paid apprenticeships across arts and communications disciplines. Teens work alongside professional instructors and receive a stipend. Programs run on a seasonal cycle; check the official site for current offerings and open sessions.',
    whatParticipantsDo: [
      'Create original work in their chosen discipline',
      'Work alongside professional instructors',
      'Build a portfolio',
      'Develop professional skills and industry knowledge',
    ],
    interestsSupported: [
      'Photography', 'Filmmaking', 'Video Editing', 'Music', 'Visual Art',
      'Graphic Design', 'Journalism', 'Animation', 'Songwriting',
    ],
    goalsSupported: ['Develop a skill', 'Build a career path', 'Earn money'],
    beginnerFriendly: true,
    minAge: 14,
    maxAge: 21,
    residencyRequired: 'Chicago resident',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Sites vary by program. See official site for current locations.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedule varies by program and site. See official site for current sessions.' },
    cost: 'free',
    costNotes: 'Free. Paid stipend provided to participants.',
    stipendAvailable: true,
    stipendDetails: 'Participants receive a stipend. Amount varies by program session.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://afterschoolmatters.org/teens/apply/',
    officialContactUrl: 'https://afterschoolmatters.org/contact/',
    sourceUrl: 'https://afterschoolmatters.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['arts', 'communications', 'paid', 'stipend', 'photography', 'film', 'music', 'teens', 'apprenticeship'],
    region: 'chicago',
  },
  {
    id: 'asm-stem-apprentice',
    organizationId: 'after-school-matters',
    name: 'STEM & Sports Apprenticeship',
    shortDescription:
      'Paid teen apprenticeships in coding, robotics, game design, and sports instruction with professional mentors.',
    fullDescription:
      'After School Matters STEM and sports apprenticeships give Chicago teens hands-on experience alongside real professionals. Programs cover coding, robotics, game design, sports instruction, and more. Paid stipends provided.',
    whatParticipantsDo: [
      'Complete hands-on STEM or sports projects',
      'Receive mentorship from professionals',
      'Earn a stipend',
      'Build technical skills and a resume',
    ],
    interestsSupported: [
      'Coding / Programming', 'Robotics', 'Game Design', 'Science', 'Math',
      'Basketball', 'Soccer', 'Track & Field', 'Web Design',
    ],
    goalsSupported: ['Develop a skill', 'Build a career path', 'Earn money', 'Get college-ready'],
    beginnerFriendly: true,
    minAge: 14,
    maxAge: 21,
    residencyRequired: 'Chicago resident',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Schedule varies by site. Check the official site for current sessions.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedule varies by site. Check the official site for current sessions.' },
    cost: 'free',
    costNotes: 'Free. Paid stipend provided.',
    stipendAvailable: true,
    stipendDetails: 'Participants receive a stipend. Amount varies by program.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://afterschoolmatters.org/teens/apply/',
    officialContactUrl: 'https://afterschoolmatters.org/contact/',
    sourceUrl: 'https://afterschoolmatters.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['stem', 'coding', 'sports', 'paid', 'stipend', 'teens', 'robotics', 'apprenticeship'],
    region: 'chicago',
  },
  {
    id: 'asm-leadership-entrepreneurship',
    organizationId: 'after-school-matters',
    name: 'Leadership & Entrepreneurship Apprenticeship',
    shortDescription:
      'Paid apprenticeship for Chicago teens ages 14–21 exploring leadership, civic engagement, and entrepreneurship alongside professional mentors.',
    fullDescription:
      'After School Matters offers leadership and entrepreneurship apprenticeships that connect teens with real-world professional mentors. Participants build skills in leadership, civic engagement, and business thinking. Paid stipend provided. Confirm current availability on the official site.',
    whatParticipantsDo: [
      'Engage in leadership and entrepreneurship projects',
      'Work with professional mentors',
      'Build professional and civic skills',
      'Earn a paid stipend',
    ],
    interestsSupported: ['Leadership', 'Entrepreneurship', 'Public Speaking', 'Community Service'],
    goalsSupported: ['Build a career path', 'Earn money', 'Find mentorship', 'Give back to my community'],
    beginnerFriendly: true,
    minAge: 14,
    maxAge: 21,
    residencyRequired: 'Chicago resident',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Sites vary by program. See official site for current locations.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedule varies by program and site. See official site for current sessions.' },
    cost: 'free',
    costNotes: 'Free. Paid stipend provided.',
    stipendAvailable: true,
    stipendDetails: 'Participants receive a stipend.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://afterschoolmatters.org/teens/apply/',
    officialContactUrl: 'https://afterschoolmatters.org/contact/',
    sourceUrl: 'https://afterschoolmatters.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['leadership', 'entrepreneurship', 'paid', 'stipend', 'teens', 'civic', 'apprenticeship'],
    region: 'chicago',
  },

  // ── The BASE Chicago ───────────────────────────────────────────────────────
  {
    id: 'base-youth-dev',
    organizationId: 'the-base-chicago',
    name: 'Youth Development Programs',
    shortDescription:
      'Academic support, workforce readiness, mentoring, and enrichment for West Side youth.',
    fullDescription:
      'The BASE Chicago provides youth development services including tutoring, mentoring, workforce development, and enrichment for young people on Chicago\'s West Side. Specific offerings, schedules, and eligibility details should be confirmed directly with the organization.',
    whatParticipantsDo: [
      'Receive academic support and tutoring',
      'Build workforce and career skills',
      'Engage in enrichment and community activities',
      'Connect with mentors and community leaders',
    ],
    interestsSupported: ['Leadership', 'Tutoring / Mentoring', 'Entrepreneurship', 'Community Service'],
    goalsSupported: ['Get college-ready', 'Build a career path', 'Find mentorship', 'Give back to my community', 'Earn money'],
    beginnerFriendly: true,
    residencyRequired: 'West Side Chicago focus',
    locations: [
      { neighborhood: 'North Lawndale', city: 'Chicago', virtual: false,
        notes: 'Confirm current locations with the organization.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by program. Contact the organization for current offerings.' },
    cost: 'free',
    costNotes: 'Programs are generally free. Confirm with organization.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.thebasechi.org/',
    officialContactUrl: 'https://www.thebasechi.org/',
    sourceUrl: 'https://www.thebasechi.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['west side', 'mentorship', 'academic support', 'workforce', 'free', 'lawndale'],
    region: 'chicago',
  },

  // ── The Black Star Project ──────────────────────────────────────────────────
  {
    id: 'bsp-community-programs',
    organizationId: 'black-star-project',
    name: 'Community Education & Empowerment Programs',
    shortDescription:
      'Education, mentoring, and community empowerment initiatives in Black and Latino neighborhoods across Chicago.',
    fullDescription:
      'The Black Star Project works to improve quality of life in Black and Latino communities through educational initiatives, mentoring, and community programs. Specific offerings, schedules, and eligibility should be confirmed with the organization.',
    whatParticipantsDo: [
      'Engage in community education programs',
      'Receive mentoring and leadership development support',
      'Participate in enrichment and empowerment activities',
    ],
    interestsSupported: ['Leadership', 'Community Service', 'Public Speaking', 'Tutoring / Mentoring'],
    goalsSupported: ['Find mentorship', 'Give back to my community', 'Build a career path', 'Get college-ready'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Multiple Chicago neighborhoods', city: 'Chicago', virtual: false,
        notes: 'Confirm current locations with the organization.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Contact the organization for current program schedules.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.blackstarproject.org/',
    officialContactUrl: 'https://www.blackstarproject.org/',
    sourceUrl: 'https://www.blackstarproject.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['community', 'education', 'mentorship', 'leadership', 'Black', 'Latino', 'free'],
    region: 'chicago',
  },

  // ── Chicago CRED ───────────────────────────────────────────────────────────
  {
    id: 'cred-workforce',
    organizationId: 'chicago-cred',
    name: 'Economic Opportunity & Mentoring Program',
    shortDescription:
      'Job training, workforce placement, mentoring, and trauma-informed support for young adults in high-violence Chicago neighborhoods.',
    fullDescription:
      'Chicago CRED (Create Real Economic Destiny) provides economic opportunity and mentoring to young adults ages 18–26 in Chicago\'s most challenged neighborhoods. Services include job training, employment placement, life skills, case management, and violence interruption. Specific eligibility and program details should be confirmed with the organization.',
    whatParticipantsDo: [
      'Participate in job training and workforce readiness programs',
      'Receive one-on-one mentoring and case management',
      'Connect with employment opportunities',
      'Access trauma-informed support and life skills programs',
    ],
    interestsSupported: ['Entrepreneurship', 'Leadership', 'Community Service'],
    goalsSupported: ['Build a career path', 'Earn money', 'Find mentorship', 'Give back to my community'],
    beginnerFriendly: true,
    minAge: 18,
    maxAge: 26,
    locations: [
      { neighborhood: 'Multiple Chicago neighborhoods', city: 'Chicago', virtual: false,
        notes: 'Confirm current sites with the organization.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Contact the organization for current program schedules.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.chicagocred.org/get-involved/',
    officialContactUrl: 'https://www.chicagocred.org/contact/',
    sourceUrl: 'https://www.chicagocred.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['workforce', 'mentorship', 'jobs', 'young adults', 'free', 'violence intervention'],
    region: 'chicago',
  },

  // ── OneGoal ────────────────────────────────────────────────────────────────
  {
    id: 'onegoal-college-access',
    organizationId: 'one-goal',
    name: 'OneGoal College Access Program',
    shortDescription:
      'In-school college preparation program for high school juniors and seniors, providing skills, support, and guidance toward college graduation.',
    fullDescription:
      'OneGoal partners with Chicago high schools to run a multi-year college access program. Fellows develop academic skills, college knowledge, and professional mindsets with trained teacher-mentors. The program focuses on under-resourced students who are academically possible college graduates.',
    whatParticipantsDo: [
      'Complete a year-round college preparation curriculum',
      'Build college applications and financial aid knowledge',
      'Receive ongoing mentorship from a trained teacher-fellow',
      'Connect with college success resources',
    ],
    interestsSupported: ['Leadership', 'Public Speaking', 'Tutoring / Mentoring'],
    goalsSupported: ['Get college-ready', 'Find mentorship', 'Build a career path', 'Earn a scholarship'],
    beginnerFriendly: true,
    gradesEligible: ['11th', '12th'],
    residencyRequired: 'Available in select Chicago high schools',
    locations: [
      { neighborhood: 'Multiple Chicago high schools', city: 'Chicago', virtual: false,
        notes: 'Available in select Chicago Public Schools. Check official site for participating schools.' }
    ],
    schedule: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], times: [],
      notes: 'Program runs through the school day at participating schools.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.onegoalgraduation.org/',
    officialContactUrl: 'https://www.onegoalgraduation.org/contact/',
    sourceUrl: 'https://www.onegoalgraduation.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['college prep', 'high school', 'mentorship', 'free', 'academics'],
    region: 'chicago',
  },

  // ── Young Chicago Authors ──────────────────────────────────────────────────
  {
    id: 'yca-writing',
    organizationId: 'young-chicago-authors',
    name: 'Creative Writing & Spoken Word Programs',
    shortDescription:
      'Free creative writing workshops, mentoring, and performance opportunities for Chicago youth ages 13–19.',
    fullDescription:
      'Young Chicago Authors provides free workshops, in-school programming, and community events that nurture young writers\' voices. YCA is home to Louder Than a Bomb, the world\'s largest youth poetry festival. Programs focus on creative writing, spoken word, and performance.',
    whatParticipantsDo: [
      'Participate in writing workshops and creative labs',
      'Develop original work in poetry, prose, and spoken word',
      'Perform and share work at community events',
      'Connect with professional writers and mentors',
    ],
    interestsSupported: ['Writing', 'Journalism', 'Public Speaking', 'Music', 'Theater / Acting'],
    goalsSupported: ['Develop a skill', 'Build a career path', 'Make friends / build community', 'Find mentorship'],
    beginnerFriendly: true,
    minAge: 13,
    maxAge: 19,
    locations: [
      { neighborhood: 'Wicker Park area', city: 'Chicago', virtual: false,
        notes: 'Community-based programs citywide. See official site for current workshop locations.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Workshops and programs vary by season and location. See official site.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://youngchicagoauthors.org/',
    officialContactUrl: 'https://youngchicagoauthors.org/',
    sourceUrl: 'https://youngchicagoauthors.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['writing', 'poetry', 'spoken word', 'arts', 'teens', 'free', 'louder than a bomb'],
    region: 'chicago',
  },

  // ── UIC CHANCE ────────────────────────────────────────────────────────────
  {
    id: 'uic-chance-program',
    organizationId: 'uic-chance',
    name: 'CHANCE College Preparation Program',
    shortDescription:
      'UIC program supporting first-generation and low-income Chicago students with college prep, tutoring, and mentoring for high school students.',
    fullDescription:
      'The CHANCE Program at the University of Illinois Chicago supports first-generation, underrepresented, and low-income high school students with college preparation, academic tutoring, campus visits, and mentoring by UIC students and staff.',
    whatParticipantsDo: [
      'Receive academic tutoring and college preparation support',
      'Visit the UIC campus and meet current college students',
      'Build college knowledge and application skills',
      'Participate in workshops and enrichment activities',
    ],
    interestsSupported: ['Coding / Programming', 'Science', 'Math', 'Leadership', 'Tutoring / Mentoring'],
    goalsSupported: ['Get college-ready', 'Find mentorship', 'Earn a scholarship', 'Build a career path'],
    beginnerFriendly: true,
    residencyRequired: 'Chicago focus',
    locations: [
      { neighborhood: 'Near West Side', city: 'Chicago', virtual: false,
        address: 'UIC Campus, Chicago',
        notes: 'Located at UIC. Confirm current program availability.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Contact the CHANCE Program for current enrollment and schedules.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://chance.uic.edu/',
    officialContactUrl: 'https://chance.uic.edu/',
    sourceUrl: 'https://chance.uic.edu/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['college prep', 'first generation', 'UIC', 'tutoring', 'free', 'mentorship'],
    region: 'chicago',
  },

  // ── Metropolitan Family Services ───────────────────────────────────────────
  {
    id: 'mfs-youth',
    organizationId: 'metropolitan-family-services',
    name: 'Youth Mentoring & Support Programs',
    shortDescription:
      'Mentoring, academic support, and community programs for Chicago youth across multiple neighborhood sites.',
    fullDescription:
      'Metropolitan Family Services provides youth mentoring, academic support, economic empowerment, and community programs across multiple Chicago neighborhood service sites. Program availability and eligibility vary by location.',
    whatParticipantsDo: [
      'Connect with trained mentors',
      'Receive academic and life skills support',
      'Participate in enrichment activities',
      'Access family and community resources',
    ],
    interestsSupported: ['Tutoring / Mentoring', 'Leadership', 'Community Service'],
    goalsSupported: ['Find mentorship', 'Get college-ready', 'Stay busy and productive', 'Make friends / build community'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Multiple Chicago neighborhoods', city: 'Chicago', virtual: false,
        notes: 'Multiple sites across Chicago. See official site for locations.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by site and program. Contact the organization.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.metrofamily.org/',
    officialContactUrl: 'https://www.metrofamily.org/',
    sourceUrl: 'https://www.metrofamily.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['mentorship', 'family services', 'community', 'free', 'citywide'],
    region: 'chicago',
  },

  // ── Chicago Scholars ──────────────────────────────────────────────────────
  {
    id: 'chicago-scholars-college-access',
    organizationId: 'chicago-scholars',
    name: 'Chicago Scholars College Access Program',
    shortDescription:
      'Multi-year college access and success program for first-generation Chicago high school juniors and seniors, providing mentoring, college preparation, and financial aid guidance.',
    fullDescription:
      'Chicago Scholars works with first-generation, underrepresented high school students to prepare them for college admission and success. The program provides structured mentoring, college visits, application support, and financial aid guidance. Participants must be Chicago residents. Confirm current eligibility and application cycle at the official site.',
    whatParticipantsDo: [
      'Work with a trained college access mentor',
      'Build college applications and financial aid knowledge',
      'Participate in workshops and campus visits',
      'Connect with a network of Chicago Scholars alumni and peers',
    ],
    interestsSupported: ['Leadership', 'Tutoring / Mentoring', 'Public Speaking'],
    goalsSupported: ['Get college-ready', 'Find mentorship', 'Earn a scholarship', 'Build a career path'],
    beginnerFriendly: true,
    gradesEligible: ['11th', '12th'],
    residencyRequired: 'Chicago resident',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Confirm current program sites at the official website.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Contact Chicago Scholars for current enrollment information.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.chicagoscholars.org/apply/',
    officialContactUrl: 'https://www.chicagoscholars.org/contact/',
    sourceUrl: 'https://www.chicagoscholars.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['college prep', 'first generation', 'high school', 'mentorship', 'free', 'scholars'],
    region: 'chicago',
  },

  // ── Chicago Park District ─────────────────────────────────────────────────
  {
    id: 'cpd-youth-sports',
    organizationId: 'chicago-park-district',
    name: 'Youth Sports Programs',
    shortDescription:
      'Youth sports leagues, swimming lessons, fitness classes, and athletic programs at parks across Chicago — many free or low-cost.',
    fullDescription:
      'The Chicago Park District offers youth sports leagues, swimming, fitness programs, and athletic activities at parks citywide. Programs include basketball, soccer, tennis, volleyball, track, and more. Many programs are free or low-cost. Confirm current offerings, locations, and registration at the official site.',
    whatParticipantsDo: [
      'Participate in youth sports leagues and classes',
      'Develop athletic skills with qualified instructors',
      'Join teams and compete with other park district youth',
    ],
    interestsSupported: ['Basketball', 'Soccer', 'Football', 'Track & Field', 'Swimming', 'Tennis', 'Volleyball'],
    goalsSupported: ['Develop a skill', 'Stay busy and productive', 'Make friends / build community'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Hundreds of park locations citywide. Search by park at the official site.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by program and park. See official site.' },
    cost: 'free',
    costNotes: 'Many programs are free. Some programs have small fees. Confirm at official site.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.chicagoparkdistrict.com/parks-facilities/youth/',
    officialContactUrl: 'https://www.chicagoparkdistrict.com/contact/',
    sourceUrl: 'https://www.chicagoparkdistrict.com/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['sports', 'youth', 'basketball', 'soccer', 'swimming', 'fitness', 'parks', 'free'],
    region: 'chicago',
  },
  {
    id: 'cpd-arts-culture',
    organizationId: 'chicago-park-district',
    name: 'Arts & Cultural Programs',
    shortDescription:
      'Youth art classes, music lessons, dance, and cultural programming at Chicago Park District locations citywide.',
    fullDescription:
      'The Chicago Park District offers youth arts programs including visual art classes, music lessons, dance, theater, and cultural programming at parks across the city. Many programs are free or low-cost. Confirm current offerings at the official site.',
    whatParticipantsDo: [
      'Take art, music, or dance classes with qualified instructors',
      'Create original work in various art forms',
      'Participate in performances and cultural events',
    ],
    interestsSupported: ['Visual Art', 'Music', 'Dance', 'Graphic Design', 'Theater / Acting'],
    goalsSupported: ['Develop a skill', 'Explore new interests', 'Make friends / build community'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Locations vary. Search by park at the official site.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by program and park. See official site.' },
    cost: 'free',
    costNotes: 'Many programs are free or low-cost. Confirm at official site.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.chicagoparkdistrict.com/parks-facilities/arts/',
    officialContactUrl: 'https://www.chicagoparkdistrict.com/contact/',
    sourceUrl: 'https://www.chicagoparkdistrict.com/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['arts', 'music', 'dance', 'culture', 'youth', 'parks', 'free'],
    region: 'chicago',
  },

  // ── Chicago Public Library ─────────────────────────────────────────────────
  {
    id: 'cpl-youmedia',
    organizationId: 'chicago-public-library',
    name: 'YOUmedia Chicago',
    shortDescription:
      'Free digital media lab for Chicago teens at Harold Washington Library — music production, video, design, coding, and 3D printing.',
    fullDescription:
      'YOUmedia Chicago is a free digital media learning lab for teens at the Harold Washington Library Center. Teens access music production, video editing, graphic design, coding, and 3D printing equipment alongside mentors. YOUmedia is part of the Chicago Public Library network. Confirm current hours and program availability at the official site.',
    whatParticipantsDo: [
      'Create music, videos, and digital media with professional equipment',
      'Learn coding, 3D design, and digital fabrication',
      'Work with mentors and industry professionals',
      'Build a portfolio of original work',
    ],
    interestsSupported: ['Music', 'Filmmaking', 'Video Editing', 'Coding / Programming', 'Graphic Design', 'Animation'],
    goalsSupported: ['Develop a skill', 'Build a career path', 'Explore new interests'],
    beginnerFriendly: true,
    minAge: 13,
    maxAge: 21,
    locations: [
      { neighborhood: 'Loop / Downtown', city: 'Chicago', virtual: false,
        address: 'Harold Washington Library Center, 400 S State St, Chicago',
        notes: 'Main location at Harold Washington Library. Additional sites may exist.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Confirm current hours at the official site.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.chipublib.org/youmedia/',
    officialContactUrl: 'https://www.chipublib.org/youmedia/',
    sourceUrl: 'https://www.chipublib.org/youmedia/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['digital media', 'music', 'film', 'coding', '3d printing', 'teens', 'free', 'library', 'youmedia'],
    region: 'chicago',
  },
  {
    id: 'cpl-teen-tech',
    organizationId: 'chicago-public-library',
    name: 'Teen Tech Programs',
    shortDescription:
      'Free coding, 3D printing, and digital making programs for teens at Chicago Public Library branches.',
    fullDescription:
      'Chicago Public Library offers Teen Tech programs at various branch locations, providing free access to coding workshops, 3D printing, digital making, and STEM activities. Program availability varies by branch. Confirm current offerings at the official site.',
    whatParticipantsDo: [
      'Learn coding and programming basics',
      'Use 3D printers and digital fabrication tools',
      'Complete STEM projects and workshops',
    ],
    interestsSupported: ['Coding / Programming', 'Robotics', 'Game Design', 'Science'],
    goalsSupported: ['Develop a skill', 'Explore new interests', 'Get college-ready'],
    beginnerFriendly: true,
    minAge: 13,
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Available at select Chicago Public Library branches. See official site for locations.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by branch. See official site.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.chipublib.org/teens/',
    officialContactUrl: 'https://www.chipublib.org/',
    sourceUrl: 'https://www.chipublib.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['coding', 'tech', 'stem', '3d printing', 'teens', 'free', 'library'],
    region: 'chicago',
  },

  // ── Engage Chicago ────────────────────────────────────────────────────────
  {
    id: 'engage-chicago-civic',
    organizationId: 'engage-chicago',
    name: 'Civic Leadership & Internship Program',
    shortDescription:
      'Civic leadership and internship program connecting Chicago high school students to city institutions, nonprofits, and community organizations.',
    fullDescription:
      'Engage Chicago provides high school students with civic leadership experiences, internships, and community engagement opportunities. Students connect with Chicago civic institutions and organizations to build leadership and civic skills. Confirm current program details at the official site.',
    whatParticipantsDo: [
      'Participate in civic leadership activities and internships',
      'Engage with Chicago civic institutions and community organizations',
      'Build leadership, communication, and professional skills',
    ],
    interestsSupported: ['Leadership', 'Public Speaking', 'Community Service', 'Entrepreneurship'],
    goalsSupported: ['Build a career path', 'Give back to my community', 'Find mentorship', 'Get college-ready'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Confirm current program sites at the official website.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Contact Engage Chicago for current enrollment information.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://engagechicago.org/',
    officialContactUrl: 'https://engagechicago.org/',
    sourceUrl: 'https://engagechicago.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['civic', 'leadership', 'internship', 'high school', 'free', 'community'],
    region: 'chicago',
  },

  // ── Champaign Park District ────────────────────────────────────────────────
  {
    id: 'cpd-cu-youth-sports',
    organizationId: 'champaign-park-district',
    name: 'Youth Sports Leagues',
    shortDescription:
      'Youth basketball, soccer, swimming, and sports programs in Champaign, IL — recreational leagues and instruction for young people.',
    fullDescription:
      'The Champaign Park District offers youth sports leagues and programs including basketball, soccer, swimming, and more. Programs serve youth of various ages. Confirm current offerings, registration, and fees at the official site.',
    whatParticipantsDo: [
      'Participate in youth sports leagues and classes',
      'Develop athletic skills with qualified instructors',
      'Join teams and compete in local leagues',
    ],
    interestsSupported: ['Basketball', 'Soccer', 'Swimming', 'Track & Field', 'Volleyball'],
    goalsSupported: ['Develop a skill', 'Stay busy and productive', 'Make friends / build community'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        notes: 'Various park locations throughout Champaign. See official site.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by program and season. See official site.' },
    cost: 'varies',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.champaignparkdistrict.com/recreation/',
    officialContactUrl: 'https://www.champaignparkdistrict.com/contact/',
    sourceUrl: 'https://www.champaignparkdistrict.com/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['sports', 'youth', 'basketball', 'soccer', 'swimming', 'champaign'],
    region: 'champaign-urbana',
  },
  {
    id: 'cpd-cu-afterschool',
    organizationId: 'champaign-park-district',
    name: 'After-School Programs',
    shortDescription:
      'After-school enrichment and recreation programs at Champaign Park District facilities for school-age youth.',
    fullDescription:
      'The Champaign Park District provides after-school programming for school-age youth including recreation, enrichment activities, and homework support. Confirm current availability, locations, and fees at the official site.',
    whatParticipantsDo: [
      'Participate in after-school recreation and enrichment activities',
      'Engage in supervised programming after the school day',
    ],
    interestsSupported: ['Community Service', 'Leadership'],
    goalsSupported: ['Stay busy and productive', 'Make friends / build community'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        notes: 'Confirm current locations at the official site.' }
    ],
    schedule: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], times: ['Afternoon (12pm–5pm)'],
      notes: 'After school weekdays. Confirm current schedule at the official site.' },
    cost: 'varies',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.champaignparkdistrict.com/recreation/',
    officialContactUrl: 'https://www.champaignparkdistrict.com/contact/',
    sourceUrl: 'https://www.champaignparkdistrict.com/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['after school', 'youth', 'champaign', 'enrichment'],
    region: 'champaign-urbana',
  },

  // ── Urbana Park District ──────────────────────────────────────────────────
  {
    id: 'upd-youth-programs',
    organizationId: 'urbana-park-district',
    name: 'Youth Programs & Sports',
    shortDescription:
      'Youth sports, arts, and recreation programs at Urbana Park District facilities in Urbana, IL.',
    fullDescription:
      'The Urbana Park District offers youth programs including sports leagues, arts activities, and community enrichment programs. Confirm current offerings, registration, and fees at the official site.',
    whatParticipantsDo: [
      'Participate in youth sports and recreation programs',
      'Engage in arts and enrichment activities',
    ],
    interestsSupported: ['Basketball', 'Soccer', 'Visual Art', 'Community Service'],
    goalsSupported: ['Stay busy and productive', 'Make friends / build community', 'Develop a skill'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Urbana', city: 'Urbana', virtual: false,
        notes: 'Various park locations in Urbana. See official site.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by program and season. See official site.' },
    cost: 'varies',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.urbanaparks.org/programs/',
    officialContactUrl: 'https://www.urbanaparks.org/contact/',
    sourceUrl: 'https://www.urbanaparks.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['sports', 'youth', 'arts', 'urbana', 'recreation'],
    region: 'champaign-urbana',
  },

  // ── Champaign Public Library ──────────────────────────────────────────────
  {
    id: 'cpl-cu-teen-programs',
    organizationId: 'champaign-public-library',
    name: 'Teen Programs & Digital Literacy',
    shortDescription:
      'Free teen programs at Champaign Public Library including digital literacy, makerspace access, and community learning resources.',
    fullDescription:
      'Champaign Public Library offers free programs for teens including digital literacy workshops, makerspace access, and community learning. Programs cover a range of tech and creative skills. Confirm current availability at the official site.',
    whatParticipantsDo: [
      'Participate in digital literacy and tech workshops',
      'Access makerspace tools and equipment',
      'Engage in community learning programs',
    ],
    interestsSupported: ['Coding / Programming', 'Graphic Design', 'Science'],
    goalsSupported: ['Develop a skill', 'Explore new interests'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        address: 'Champaign Public Library, 200 W Green St, Champaign, IL',
        notes: 'Confirm current program availability at the official site.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by program. See official site.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.champaign.org/teens/',
    officialContactUrl: 'https://www.champaign.org/',
    sourceUrl: 'https://www.champaign.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['digital literacy', 'makerspace', 'teens', 'free', 'library', 'champaign'],
    region: 'champaign-urbana',
  },

  // ── UI Extension ──────────────────────────────────────────────────────────
  {
    id: 'ui-extension-4h',
    organizationId: 'ui-community-programs',
    name: '4-H Youth Development Programs',
    shortDescription:
      'U of I Extension 4-H programs in Champaign-Urbana helping youth build skills in STEM, agriculture, leadership, and community service.',
    fullDescription:
      'University of Illinois Extension\'s 4-H program supports youth development in Champaign and surrounding counties. Programs cover STEM, agriculture, leadership, and community service. Youth develop life skills through project-based learning and community engagement. Confirm current clubs and activities at the official site.',
    whatParticipantsDo: [
      'Participate in 4-H clubs and project-based activities',
      'Build STEM, leadership, and life skills',
      'Engage in community service and civic activities',
    ],
    interestsSupported: ['Science', 'Leadership', 'Community Service', 'Robotics'],
    goalsSupported: ['Develop a skill', 'Give back to my community', 'Build a career path'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        notes: 'Activities across Champaign County. Contact U of I Extension C-U for details.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by club and activity. Contact the Extension office.' },
    cost: 'free',
    costNotes: 'Generally free or low-cost. Confirm with the Extension office.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://extension.illinois.edu/champaign/4-h',
    officialContactUrl: 'https://extension.illinois.edu/champaign/',
    sourceUrl: 'https://extension.illinois.edu/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['4-H', 'STEM', 'leadership', 'community service', 'youth', 'champaign', 'extension'],
    region: 'champaign-urbana',
  },

  // ── Parkland College ──────────────────────────────────────────────────────
  {
    id: 'parkland-dual-credit',
    organizationId: 'parkland-college',
    name: 'Dual Credit & Early College Programs',
    shortDescription:
      'High school students in the Champaign-Urbana area can take Parkland College courses for dual credit, earning college credit while still in high school.',
    fullDescription:
      'Parkland College offers dual credit and early college programs allowing eligible high school students in Champaign-Urbana to earn college credit. Students take college-level courses at Parkland or at their high school. Confirm eligibility, available courses, and enrollment details at the official site.',
    whatParticipantsDo: [
      'Take college-level courses for dual credit',
      'Earn college credit while completing high school requirements',
      'Explore college-level academics in various subjects',
    ],
    interestsSupported: ['Science', 'Math', 'Coding / Programming', 'Writing'],
    goalsSupported: ['Get college-ready', 'Earn a scholarship', 'Build a career path'],
    beginnerFriendly: false,
    experienceRequired: 'Must be enrolled in a high school in the Parkland College district.',
    gradesEligible: ['9th', '10th', '11th', '12th'],
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        address: 'Parkland College, 2400 W Bradley Ave, Champaign, IL',
        notes: 'Courses available at Parkland campus and select high schools.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Course schedules vary by semester. See official site.' },
    cost: 'varies',
    costNotes: 'Costs vary. Some programs may be free or subsidized. Confirm with Parkland.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.parkland.edu/main/academics/early-college/',
    officialContactUrl: 'https://www.parkland.edu/main/contacts/',
    sourceUrl: 'https://www.parkland.edu/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['dual credit', 'early college', 'high school', 'college prep', 'champaign', 'parkland'],
    region: 'champaign-urbana',
  },

  // ── Big Brothers Big Sisters CU ───────────────────────────────────────────
  {
    id: 'bbbs-cu-mentoring',
    organizationId: 'big-brothers-cu',
    name: 'Big Brothers Big Sisters Mentoring Programs',
    shortDescription:
      'One-on-one and group mentoring programs in Champaign-Urbana connecting youth with caring adult mentors.',
    fullDescription:
      'Big Brothers Big Sisters of East Central Illinois provides mentoring programs in Champaign-Urbana. Youth are matched with trained adult volunteer mentors for one-on-one (community-based) or group (site-based) mentoring. Programs support youth development, school success, and positive relationships. Confirm current availability and enrollment at the official site.',
    whatParticipantsDo: [
      'Meet regularly with an adult mentor',
      'Build a positive, supportive relationship with a volunteer',
      'Engage in activities and conversations that support growth',
    ],
    interestsSupported: ['Tutoring / Mentoring', 'Community Service', 'Leadership'],
    goalsSupported: ['Find mentorship', 'Stay busy and productive', 'Make friends / build community'],
    beginnerFriendly: true,
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        notes: 'Community-based and site-based programs in Champaign-Urbana.' },
      { neighborhood: 'Urbana', city: 'Urbana', virtual: false }
    ],
    schedule: { days: [], times: [],
      notes: 'Mentoring meetings scheduled based on mentor/mentee availability.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.bigbrocu.org/enroll/',
    officialContactUrl: 'https://www.bigbrocu.org/contact/',
    sourceUrl: 'https://www.bigbrocu.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['mentorship', 'big brothers big sisters', 'champaign', 'urbana', 'free', 'youth'],
    region: 'champaign-urbana',
  },

  // ── Mikva Challenge ───────────────────────────────────────────────────────
  {
    id: 'mikva-issues-to-action',
    organizationId: 'mikva-challenge',
    name: 'Issues to Action',
    shortDescription:
      'Youth civic engagement program where Chicago students identify community issues, research solutions, and advocate for real policy change.',
    fullDescription:
      'Mikva Challenge\'s Issues to Action program engages Chicago students in authentic civic action. Students identify issues affecting their communities, research root causes, develop policy proposals, and advocate before decision-makers. The program runs in partnership with Chicago Public Schools and community organizations. Confirm current program sites, eligibility, and enrollment at the official site.',
    whatParticipantsDo: [
      'Identify and research real community issues',
      'Develop policy proposals and advocacy strategies',
      'Present to elected officials and community decision-makers',
      'Build civic leadership and public speaking skills',
    ],
    interestsSupported: ['Leadership', 'Public Speaking', 'Community Service', 'Writing', 'Journalism'],
    goalsSupported: ['Make a difference in my community', 'Build a career path', 'Get college-ready'],
    beginnerFriendly: true,
    minAge: 13,
    maxAge: 18,
    residencyRequired: 'Chicago student',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Program runs through Chicago Public Schools and partner sites. See official site.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedule varies by school/site. See mikvachallenge.org.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://mikvachallenge.org/programs/',
    officialContactUrl: 'https://mikvachallenge.org/contact/',
    sourceUrl: 'https://mikvachallenge.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['civic engagement', 'leadership', 'policy', 'advocacy', 'chicago', 'teens', 'free'],
    region: 'chicago',
  },

  // ── Youth Guidance ────────────────────────────────────────────────────────
  {
    id: 'youth-guidance-bam',
    organizationId: 'youth-guidance',
    name: 'Becoming A Man (BAM)',
    shortDescription:
      'School-based counseling and social-emotional learning program for young men in Chicago Public Schools focused on decision-making and leadership.',
    fullDescription:
      'Becoming A Man (BAM) is Youth Guidance\'s evidence-based, school-based program for young men in Chicago. BAM focuses on social-emotional learning, identity development, and prosocial decision-making. Facilitators meet weekly with small groups of young men to build skills and community. BAM is delivered in Chicago Public Schools. Eligibility and enrollment through school counselors or Youth Guidance directly.',
    whatParticipantsDo: [
      'Participate in weekly small-group sessions with a trained facilitator',
      'Develop social-emotional and decision-making skills',
      'Build community with peers and mentors',
      'Set and work toward personal goals',
    ],
    interestsSupported: ['Leadership', 'Community Service', 'Tutoring / Mentoring'],
    goalsSupported: ['Find mentorship', 'Stay busy and productive', 'Make friends / build community'],
    beginnerFriendly: true,
    minAge: 12,
    maxAge: 18,
    residencyRequired: 'Enrolled in a participating Chicago Public School',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Available at select Chicago Public Schools. Contact your school counselor.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Weekly in-school sessions. See youth-guidance.org for participating schools.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.youth-guidance.org/programs/bam/',
    officialContactUrl: 'https://www.youth-guidance.org/contact/',
    sourceUrl: 'https://www.youth-guidance.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['BAM', 'mentorship', 'social emotional', 'school-based', 'chicago', 'youth', 'free'],
    region: 'chicago',
  },

  // ── Free Spirit Media ─────────────────────────────────────────────────────
  {
    id: 'free-spirit-media-training',
    organizationId: 'free-spirit-media',
    name: 'Media Arts & Journalism Training',
    shortDescription:
      'Hands-on media training for Chicago youth in journalism, digital storytelling, podcast production, and community media.',
    fullDescription:
      'Free Spirit Media provides media arts and journalism training for young people on Chicago\'s South and West sides. Programs teach reporting, interviewing, audio/video production, and community storytelling. Youth produce real content published in community outlets. Confirm current programs, eligibility, and enrollment at freespiritmedia.org.',
    whatParticipantsDo: [
      'Learn journalism fundamentals and media production',
      'Report on and produce stories about their communities',
      'Develop skills in audio, video, and digital storytelling',
      'Publish work in community media outlets',
    ],
    interestsSupported: ['Journalism', 'Filmmaking', 'Video Editing', 'Photography', 'Writing', 'Music'],
    goalsSupported: ['Develop a skill', 'Build a career path', 'Make a difference in my community'],
    beginnerFriendly: true,
    minAge: 14,
    maxAge: 24,
    locations: [
      { neighborhood: 'South Side', city: 'Chicago', virtual: false,
        notes: 'Programs run on the South and West sides. See official site for current locations.' },
    ],
    schedule: { days: [], times: [],
      notes: 'Schedule varies by program. See freespiritmedia.org for current offerings.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://freespiritmedia.org/',
    officialContactUrl: 'https://freespiritmedia.org/contact/',
    sourceUrl: 'https://freespiritmedia.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['media', 'journalism', 'storytelling', 'film', 'chicago', 'south side', 'west side', 'free'],
    region: 'chicago',
  },

  // ── Inspiration Corporation ───────────────────────────────────────────────
  {
    id: 'inspiration-corp-job-training',
    organizationId: 'inspiration-corporation',
    name: 'Job Training & Career Development',
    shortDescription:
      'Job training, career coaching, and culinary arts workforce development for young adults facing barriers to employment in Chicago.',
    fullDescription:
      'Inspiration Corporation offers job training and career development programs designed to help people facing poverty and homelessness gain employment. Programs include culinary arts training, career coaching, and job placement support. Services are open to young adults who face employment barriers. Confirm current eligibility, program offerings, and enrollment at the official site.',
    whatParticipantsDo: [
      'Complete vocational or culinary arts training',
      'Receive one-on-one career coaching and job placement support',
      'Develop job readiness, workplace skills, and professional networks',
    ],
    interestsSupported: ['Leadership', 'Community Service'],
    goalsSupported: ['Earn money', 'Build a career path', 'Find mentorship'],
    beginnerFriendly: true,
    minAge: 18,
    locations: [
      { neighborhood: 'Uptown', city: 'Chicago', virtual: false,
        address: 'Inspiration Corporation, 4554 N. Broadway, Chicago, IL' }
    ],
    schedule: { days: [], times: [],
      notes: 'Program schedules vary. Confirm at inspirationcorp.org.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.inspirationcorp.org/services/',
    officialContactUrl: 'https://www.inspirationcorp.org/contact/',
    sourceUrl: 'https://www.inspirationcorp.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['job training', 'career', 'workforce', 'culinary', 'chicago', 'young adults', 'free'],
    region: 'chicago',
  },

  // ── Skills for Chicagoland's Future ──────────────────────────────────────
  {
    id: 'skills-chicagoland-job-placement',
    organizationId: 'skills-chicagolands-future',
    name: 'Job Placement & Career Connections',
    shortDescription:
      'Free job placement and career connections service for unemployed and underemployed job seekers in the Chicago metro area.',
    fullDescription:
      "Skills for Chicagoland's Future helps unemployed and underemployed job seekers — including young adults — connect to real job openings at Chicago-area companies. The organization works directly with employers to match candidates to open positions. Services are free for job seekers. Confirm current program details, eligibility, and how to register at the official site.",
    whatParticipantsDo: [
      'Connect with real job openings at partnering Chicago employers',
      'Receive resume and job search support',
      'Get matched to opportunities aligned with their skills and goals',
    ],
    interestsSupported: ['Leadership', 'Community Service'],
    goalsSupported: ['Earn money', 'Build a career path'],
    beginnerFriendly: true,
    minAge: 16,
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: true,
        notes: 'Services available citywide. See skillsforchicagolandsfuture.com.' }
    ],
    schedule: { days: [], times: [],
      notes: 'On-demand service. Register at the official site.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://skillsforchicagolandsfuture.com/job-seekers/',
    officialContactUrl: 'https://skillsforchicagolandsfuture.com/contact/',
    sourceUrl: 'https://skillsforchicagolandsfuture.com/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['jobs', 'job placement', 'career', 'employment', 'chicago', 'young adults', 'free'],
    region: 'chicago',
  },

  // ── Street Level Youth Media ──────────────────────────────────────────────
  {
    id: 'street-level-media-arts',
    organizationId: 'street-level-youth-media',
    name: 'Community Media Arts Production',
    shortDescription:
      'Filmmaking and digital media arts production training for Chicago youth through community-based projects and IIT partnership programs.',
    fullDescription:
      'Street Level Youth Media provides hands-on media arts education for young people in Chicago, with a focus on community storytelling, filmmaking, and digital production. Programs are rooted in underserved communities and are delivered through community partnerships including Illinois Institute of Technology. Confirm current program availability at the official site.',
    whatParticipantsDo: [
      'Create short films and digital media projects',
      'Learn camera operation, editing, and storytelling',
      'Collaborate on community-based media production',
      'Develop a production portfolio',
    ],
    interestsSupported: ['Filmmaking', 'Video Editing', 'Photography', 'Visual Art', 'Journalism'],
    goalsSupported: ['Develop a skill', 'Build a career path', 'Make a difference in my community'],
    beginnerFriendly: true,
    minAge: 13,
    maxAge: 24,
    locations: [
      { neighborhood: 'Humboldt Park', city: 'Chicago', virtual: false,
        notes: 'Programs rooted in West and South Side communities. See official site.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Program schedules vary. See streetlevel.iit.edu for current offerings.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.streetlevel.iit.edu/',
    officialContactUrl: 'https://www.streetlevel.iit.edu/',
    sourceUrl: 'https://www.streetlevel.iit.edu/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['film', 'media arts', 'storytelling', 'humboldt park', 'chicago', 'free', 'teens'],
    region: 'chicago',
  },

  // ── Chicago Youth Programs ────────────────────────────────────────────────
  {
    id: 'chicago-youth-programs-mentoring',
    organizationId: 'chicago-youth-programs',
    name: 'Mentoring & College Access Programs',
    shortDescription:
      'One-on-one mentoring, tutoring, and college preparation services for young people in underserved Chicago communities.',
    fullDescription:
      'Chicago Youth Programs provides mentoring, tutoring, and college readiness support for young people on the North Side and citywide. Programs pair youth with mentors and tutors to support academic success and college preparation. Confirm current offerings, eligibility, and enrollment at chicagoyouthprograms.org.',
    whatParticipantsDo: [
      'Work with a one-on-one mentor or tutor',
      'Receive college preparation support',
      'Build academic skills and long-term goals',
      'Participate in enrichment activities',
    ],
    interestsSupported: ['Tutoring / Mentoring', 'Leadership', 'Community Service'],
    goalsSupported: ['Get college-ready', 'Find mentorship', 'Earn a scholarship'],
    beginnerFriendly: true,
    minAge: 6,
    maxAge: 24,
    locations: [
      { neighborhood: 'Cabrini-Green area', city: 'Chicago', virtual: false,
        notes: 'Programs at Chicago Youth Programs sites. See official site for locations.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedule varies by program. See chicagoyouthprograms.org.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.chicagoyouthprograms.org/',
    officialContactUrl: 'https://www.chicagoyouthprograms.org/contact/',
    sourceUrl: 'https://www.chicagoyouthprograms.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['mentoring', 'tutoring', 'college prep', 'chicago', 'north side', 'free', 'youth'],
    region: 'chicago',
  },

  // ── BUILD Chicago ─────────────────────────────────────────────────────────
  {
    id: 'build-chicago-workforce',
    organizationId: 'build-chicago',
    name: 'Workforce Development & Mentoring',
    shortDescription:
      'Job training, employment support, and mentoring for youth ages 8–24 on Chicago\'s West Side impacted by poverty and community violence.',
    fullDescription:
      'BUILD Chicago provides comprehensive services including workforce development, job training, mentoring, and violence prevention for young people ages 8–24 in Humboldt Park and Austin on Chicago\'s West Side. Programs connect youth to jobs and caring adults while addressing trauma and poverty. Confirm current program offerings and enrollment at buildchicago.org.',
    whatParticipantsDo: [
      'Access job training and workforce development programs',
      'Work with mentors and career coaches',
      'Build job readiness, work ethic, and professional skills',
      'Connect to employment opportunities',
    ],
    interestsSupported: ['Leadership', 'Community Service', 'Tutoring / Mentoring'],
    goalsSupported: ['Earn money', 'Build a career path', 'Find mentorship', 'Make a difference in my community'],
    beginnerFriendly: true,
    minAge: 8,
    maxAge: 24,
    locations: [
      { neighborhood: 'Humboldt Park', city: 'Chicago', virtual: false,
        address: 'BUILD Chicago, 223 N. Pulaski Rd, Chicago, IL' },
      { neighborhood: 'Austin', city: 'Chicago', virtual: false }
    ],
    schedule: { days: [], times: [],
      notes: 'Program schedules vary. See buildchicago.org for current offerings.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://buildchicago.org/programs/',
    officialContactUrl: 'https://buildchicago.org/contact/',
    sourceUrl: 'https://buildchicago.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['workforce', 'mentoring', 'job training', 'humboldt park', 'austin', 'chicago', 'free', 'violence prevention'],
    region: 'chicago',
  },

  // ── Don Moyer Boys & Girls Club ───────────────────────────────────────────
  {
    id: 'don-moyer-bgc-programs',
    organizationId: 'don-moyer-boys-girls-club',
    name: 'After-School & Youth Development Programs',
    shortDescription:
      'After-school programs, mentoring, sports, arts, and enrichment activities for young people in Champaign, IL.',
    fullDescription:
      'Don Moyer Boys & Girls Club in Champaign, IL offers a broad range of after-school and youth development programs including tutoring, mentoring, sports leagues, arts activities, and character development. Programs serve youth from elementary through high school age. Confirm current program schedules, eligibility, and fees at the official site.',
    whatParticipantsDo: [
      'Participate in after-school academic support and tutoring',
      'Engage in sports leagues and fitness activities',
      'Explore arts and creative programs',
      'Build relationships with mentors and peers',
    ],
    interestsSupported: ['Basketball', 'Soccer', 'Visual Art', 'Tutoring / Mentoring', 'Community Service', 'Leadership'],
    goalsSupported: ['Stay busy and productive', 'Find mentorship', 'Make friends / build community', 'Develop a skill'],
    beginnerFriendly: true,
    minAge: 6,
    maxAge: 18,
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        notes: 'Don Moyer Boys & Girls Club, Champaign, IL. See official site for address.' }
    ],
    schedule: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], times: ['Afternoon (12pm–5pm)'],
      notes: 'After-school hours; some evening and weekend programming available. Confirm at official site.' },
    cost: 'free',
    costNotes: 'Low cost or free for eligible youth. Confirm membership fees at the official site.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.donmoyerboysandgirlsclub.org/',
    officialContactUrl: 'https://www.donmoyerboysandgirlsclub.org/contact/',
    sourceUrl: 'https://www.donmoyerboysandgirlsclub.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['after school', 'mentoring', 'sports', 'arts', 'champaign', 'boys girls club', 'free'],
    region: 'champaign-urbana',
  },

  // ── YMCA of Champaign County ──────────────────────────────────────────────
  {
    id: 'ymca-champaign-sports',
    organizationId: 'ymca-champaign',
    name: 'Youth Sports & Swim Programs',
    shortDescription:
      'Youth sports leagues, swim lessons, fitness programs, and after-school activities at the YMCA of Champaign County.',
    fullDescription:
      'The YMCA of Champaign County offers youth sports leagues, swim lessons, fitness programs, and after-school activities for young people in the Champaign-Urbana area. Programs serve youth of all ages and skill levels. Confirm current programs, fees, and registration at the official site.',
    whatParticipantsDo: [
      'Participate in organized youth sports leagues',
      'Take swim lessons and fitness classes',
      'Attend after-school programming',
      'Engage in group fitness and wellness activities',
    ],
    interestsSupported: ['Basketball', 'Soccer', 'Swimming', 'Football', 'Track & Field'],
    goalsSupported: ['Stay active / get fit', 'Make friends / build community', 'Develop a skill'],
    beginnerFriendly: true,
    minAge: 5,
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        notes: 'YMCA of Champaign County. See ymcachampco.org for locations and schedules.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Program schedules vary by season. See ymcachampco.org.' },
    cost: 'varies',
    costNotes: 'Membership and program fees apply. Financial assistance available. Confirm at the official site.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.ymcachampco.org/programs/',
    officialContactUrl: 'https://www.ymcachampco.org/contact/',
    sourceUrl: 'https://www.ymcachampco.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['sports', 'swim', 'basketball', 'soccer', 'champaign', 'ymca', 'youth'],
    region: 'champaign-urbana',
  },

  // ── Illinois Leadership Center ────────────────────────────────────────────
  {
    id: 'illinois-leadership-workshops',
    organizationId: 'illinois-leadership-center',
    name: 'Leadership Development Workshops & Retreats',
    shortDescription:
      'Free leadership workshops, retreats, and programs at the University of Illinois Urbana-Champaign for U of I students.',
    fullDescription:
      'The Illinois Leadership Center at the University of Illinois Urbana-Champaign offers free leadership development programming for U of I students. Programs include workshops, multi-day retreats, and the signature "i" programs (iLead, iChallenge, iGrow). Activities focus on developing leadership skills, self-awareness, and community impact. Open to any currently enrolled U of I student.',
    whatParticipantsDo: [
      'Attend leadership workshops and skill-building sessions',
      'Participate in multi-day leadership retreats (iLead, iChallenge)',
      'Reflect on personal leadership style and values',
      'Connect with other student leaders across campus',
    ],
    interestsSupported: ['Leadership', 'Public Speaking', 'Community Service'],
    goalsSupported: ['Build a career path', 'Get college-ready', 'Make friends / build community'],
    beginnerFriendly: true,
    minAge: 17,
    residencyRequired: 'Currently enrolled University of Illinois Urbana-Champaign student',
    locations: [
      { neighborhood: 'Urbana', city: 'Urbana', virtual: false,
        address: 'Illinois Leadership Center, University of Illinois, Urbana-Champaign, IL' }
    ],
    schedule: { days: [], times: [],
      notes: 'Programs offered each semester. See leadership.illinois.edu for schedule and registration.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://leadership.illinois.edu/programs/',
    officialContactUrl: 'https://leadership.illinois.edu/contact/',
    sourceUrl: 'https://leadership.illinois.edu/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['leadership', 'university of illinois', 'champaign', 'urbana', 'uiuc', 'college', 'free', 'workshops'],
    region: 'champaign-urbana',
  },

  // ── YMCA of Metropolitan Chicago ──────────────────────────────────────────
  {
    id: 'ymca-chicago-youth-sports',
    organizationId: 'ymca-chicago',
    name: 'Youth Sports & Swim Programs',
    shortDescription:
      'Youth basketball, soccer, swim lessons, fitness, and after-school programs at YMCA locations across Chicago — many with financial assistance available.',
    fullDescription:
      'The YMCA of Metropolitan Chicago offers youth sports leagues, swim lessons, fitness classes, and after-school programs at multiple locations throughout the city. Programs serve youth of all ages and skill levels. Financial assistance is available. Confirm current offerings, locations, fees, and schedules at the official site.',
    whatParticipantsDo: [
      'Join youth sports leagues including basketball, soccer, and more',
      'Take swim lessons and fitness classes',
      'Attend after-school programming',
    ],
    interestsSupported: ['Basketball', 'Soccer', 'Swimming', 'Football', 'Track & Field'],
    goalsSupported: ['Stay active / get fit', 'Make friends / build community', 'Develop a skill'],
    beginnerFriendly: true,
    minAge: 5,
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Multiple YMCA locations citywide. See ymcachicago.org for nearest branch.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by location and program. See ymcachicago.org.' },
    cost: 'varies',
    costNotes: 'Membership and program fees apply. Financial assistance available. Confirm at the official site.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.ymcachicago.org/programs/',
    officialContactUrl: 'https://www.ymcachicago.org/contact/',
    sourceUrl: 'https://www.ymcachicago.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['sports', 'swim', 'basketball', 'soccer', 'youth', 'ymca', 'chicago', 'citywide'],
    region: 'chicago',
  },

  // ── Chicago Urban League ───────────────────────────────────────────────────
  {
    id: 'cul-workforce-youth',
    organizationId: 'chicago-urban-league',
    name: 'Youth Workforce Development Programs',
    shortDescription:
      'Career exploration, job training, and workforce readiness programs for young adults in Chicago through the Chicago Urban League.',
    fullDescription:
      'The Chicago Urban League provides workforce development and economic empowerment programming for young adults, connecting them with career pathways, job training, and employment resources. The organization serves Chicago\'s African American community with a range of economic and civic programs. Confirm current program offerings, eligibility, and enrollment at the official site.',
    whatParticipantsDo: [
      'Access career exploration and job training resources',
      'Build job readiness and professional skills',
      'Connect with employment pathways and opportunities',
    ],
    interestsSupported: ['Leadership', 'Community Service', 'Entrepreneurship'],
    goalsSupported: ['Earn money', 'Build a career path', 'Find mentorship'],
    beginnerFriendly: true,
    minAge: 16,
    locations: [
      { neighborhood: 'South Side', city: 'Chicago', virtual: false,
        notes: 'Chicago Urban League headquarters on South Side. See thechicagourbanleague.org.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Program schedules vary. See thechicagourbanleague.org for current offerings.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.thechicagourbanleague.org/programs/',
    officialContactUrl: 'https://www.thechicagourbanleague.org/contact/',
    sourceUrl: 'https://www.thechicagourbanleague.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['workforce', 'career', 'youth', 'chicago', 'urban league', 'south side', 'free'],
    region: 'chicago',
  },

  // ── Breakthrough Urban Ministries ─────────────────────────────────────────
  {
    id: 'breakthrough-youth-programs',
    organizationId: 'breakthrough-urban',
    name: 'Youth Tutoring, Mentoring & College Prep',
    shortDescription:
      'Tutoring, mentoring, sports, arts, and college preparation for youth in West Garfield Park — one of Chicago\'s most under-resourced West Side communities.',
    fullDescription:
      'Breakthrough Urban Ministries provides comprehensive youth services in West Garfield Park including tutoring, one-on-one mentoring, sports programs, arts activities, and college preparation support. Programs serve youth from early childhood through young adulthood. Confirm current program availability, eligibility, and enrollment at breakthroughurban.org.',
    whatParticipantsDo: [
      'Receive academic tutoring and homework help',
      'Work with a one-on-one mentor',
      'Participate in sports, arts, and enrichment activities',
      'Access college preparation support',
    ],
    interestsSupported: ['Tutoring / Mentoring', 'Leadership', 'Community Service', 'Basketball', 'Visual Art'],
    goalsSupported: ['Get college-ready', 'Find mentorship', 'Stay busy and productive', 'Make friends / build community'],
    beginnerFriendly: true,
    minAge: 5,
    locations: [
      { neighborhood: 'West Garfield Park', city: 'Chicago', virtual: false,
        notes: 'Breakthrough Urban Ministries, West Garfield Park. See breakthroughurban.org for address.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by program. See breakthroughurban.org.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.breakthroughurban.org/youth-programs/',
    officialContactUrl: 'https://www.breakthroughurban.org/contact/',
    sourceUrl: 'https://www.breakthroughurban.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['tutoring', 'mentoring', 'college prep', 'west garfield park', 'west side', 'chicago', 'free'],
    region: 'chicago',
  },

  // ── SkyArt Chicago ────────────────────────────────────────────────────────
  {
    id: 'skyart-visual-arts',
    organizationId: 'skyart-chicago',
    name: 'Free Visual Arts Programs',
    shortDescription:
      'Free painting, drawing, mixed media, and gallery programs for Chicago youth on the South Side — no experience required.',
    fullDescription:
      'SkyArt Chicago provides free visual arts education programs for underserved youth on Chicago\'s South Side. Programs cover painting, drawing, mixed media, and gallery experiences. Youth work with professional artists and develop original work for community exhibitions. All programs are free. Confirm current class schedules and enrollment at skyart.org.',
    whatParticipantsDo: [
      'Create original artwork in painting, drawing, and mixed media',
      'Work with professional artist instructors',
      'Exhibit work in community gallery shows',
      'Develop artistic voice and creative confidence',
    ],
    interestsSupported: ['Visual Art', 'Photography', 'Graphic Design', 'Animation'],
    goalsSupported: ['Develop a skill', 'Explore new interests', 'Build a career path'],
    beginnerFriendly: true,
    minAge: 6,
    maxAge: 18,
    locations: [
      { neighborhood: 'South Side', city: 'Chicago', virtual: false,
        notes: 'SkyArt studio on Chicago\'s South Side. See skyart.org for address and schedule.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Class schedules vary by season. See skyart.org for current offerings.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://skyart.org/',
    officialContactUrl: 'https://skyart.org/contact/',
    sourceUrl: 'https://skyart.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['visual arts', 'painting', 'drawing', 'gallery', 'south side', 'chicago', 'free', 'youth'],
    region: 'chicago',
  },


  // ── Mikva Challenge ───────────────────────────────────────────────────────
  {
    id: 'mikva-action-civics',
    organizationId: 'mikva-challenge',
    name: 'Action Civics Program',
    shortDescription:
      'Mikva Challenge Action Civics empowers Chicago students to identify issues in their communities and design real policy solutions, culminating in presentations to decision-makers.',
    fullDescription:
      'The Mikva Challenge Action Civics Program is a school-based civic education model in which students choose a real issue affecting their community, research it, build power through organizing, and present solutions to authentic audiences including city officials. The program is embedded in Chicago public high schools. Confirm current school partnerships and participation options at mikvachallenge.org.',
    whatParticipantsDo: [
      'Choose a community issue to investigate',
      'Research the issue and interview stakeholders',
      'Develop a policy proposal or advocacy campaign',
      'Present findings to real decision-makers',
    ],
    interestsSupported: ['Leadership', 'Public Speaking', 'Community Service', 'Writing', 'Journalism'],
    goalsSupported: ['Give back to my community', 'Build a career path', 'Develop a skill', 'Make friends / build community'],
    beginnerFriendly: true,
    minAge: 14,
    maxAge: 18,
    residencyRequired: 'Chicago public school student',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'School-based program at participating CPS high schools. See mikvachallenge.org for school list.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Runs during the school year at participating schools. Contact Mikva Challenge for details.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://mikvachallenge.org/programs/',
    officialContactUrl: 'https://mikvachallenge.org/contact/',
    sourceUrl: 'https://mikvachallenge.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['civics', 'leadership', 'policy', 'chicago', 'high school', 'free', 'community'],
    region: 'chicago',
  },

  // ── Youth Guidance / BAM ──────────────────────────────────────────────────
  {
    id: 'yg-becoming-a-man',
    organizationId: 'youth-guidance',
    name: 'Becoming A Man (BAM)',
    shortDescription:
      'School-based counseling and social-emotional learning program for young men in Chicago, using sports and cognitive behavioral techniques to build social-emotional skills.',
    fullDescription:
      "Youth Guidance's Becoming A Man (BAM) program works with young men primarily in Chicago public schools to build social-emotional skills including integrity, accountability, and self-determination. The program uses sports activities and group counseling sessions rooted in cognitive behavioral intervention techniques. BAM is delivered in school during the day. Eligibility and school partnerships confirmed through Youth Guidance. See youth-guidance.org for details.",
    whatParticipantsDo: [
      'Participate in weekly group counseling sessions',
      'Engage in sports and physical activities',
      'Practice social-emotional skills and decision-making',
      'Work with youth counselors on personal goals',
    ],
    interestsSupported: ['Tutoring / Mentoring', 'Leadership', 'Community Service', 'Basketball'],
    goalsSupported: ['Find mentorship', 'Stay busy and productive', 'Make friends / build community'],
    beginnerFriendly: true,
    minAge: 13,
    maxAge: 18,
    residencyRequired: 'Enrolled in a participating Chicago public school',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'School-based at participating CPS schools. See youth-guidance.org for school list.' }
    ],
    schedule: { days: [], times: [],
      notes: 'During school hours at participating schools. Contact Youth Guidance for details.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.youth-guidance.org/programs/',
    officialContactUrl: 'https://www.youth-guidance.org/contact/',
    sourceUrl: 'https://www.youth-guidance.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['counseling', 'social emotional', 'young men', 'chicago', 'bam', 'school-based', 'free'],
    region: 'chicago',
  },

  // ── Free Spirit Media ─────────────────────────────────────────────────────
  {
    id: 'free-spirit-journalism',
    organizationId: 'free-spirit-media',
    name: 'Youth Journalism & Media Production',
    shortDescription:
      'Free Spirit Media offers youth journalism training, digital storytelling, and media production programs for young people on the South and West sides of Chicago.',
    fullDescription:
      "Free Spirit Media provides media arts and journalism education for Chicago youth, with an emphasis on South and West Side communities. Programs cover digital storytelling, video production, audio journalism, and community reporting. Youth learn to produce original media content under professional mentorship. Confirm current program offerings, eligibility, and enrollment at freespiritmedia.org.",
    whatParticipantsDo: [
      'Report on community stories using digital media',
      'Produce video, audio, and written journalism',
      'Learn media production skills under professional mentorship',
      'Publish work to real audiences',
    ],
    interestsSupported: ['Journalism', 'Filmmaking', 'Video Editing', 'Photography', 'Writing'],
    goalsSupported: ['Develop a skill', 'Build a career path', 'Give back to my community'],
    beginnerFriendly: true,
    minAge: 14,
    maxAge: 24,
    locations: [
      { neighborhood: 'South Side', city: 'Chicago', virtual: false,
        notes: 'Programs on Chicago South and West sides. See freespiritmedia.org for current locations.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by program. See freespiritmedia.org for current offerings.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://freespiritmedia.org/',
    officialContactUrl: 'https://freespiritmedia.org/contact/',
    sourceUrl: 'https://freespiritmedia.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['journalism', 'media', 'filmmaking', 'storytelling', 'south side', 'west side', 'chicago', 'free'],
    region: 'chicago',
  },

  // ── BUILD Chicago ─────────────────────────────────────────────────────────
  {
    id: 'build-chicago-workforce',
    organizationId: 'build-chicago',
    name: 'Youth Workforce Development & Mentoring',
    shortDescription:
      'BUILD Chicago provides job training, mentoring, and violence intervention for youth ages 8–24 in Humboldt Park and Austin on Chicago\'s West Side.',
    fullDescription:
      "BUILD (Broader Urban Involvement and Leadership Development) Chicago offers workforce development, job training, mentoring, and anti-violence programming for young people ages 8–24 in Humboldt Park and Austin. Programs include after-school activities, job readiness training, and one-on-one mentoring. Confirm current program availability and enrollment at buildchicago.org.",
    whatParticipantsDo: [
      'Receive mentoring from trained adult mentors',
      'Access job readiness and workforce training',
      'Participate in after-school and summer activities',
      'Develop professional skills and life skills',
    ],
    interestsSupported: ['Tutoring / Mentoring', 'Leadership', 'Community Service', 'Entrepreneurship'],
    goalsSupported: ['Find mentorship', 'Earn money', 'Stay busy and productive', 'Make friends / build community'],
    beginnerFriendly: true,
    minAge: 8,
    maxAge: 24,
    locations: [
      { neighborhood: 'Humboldt Park', city: 'Chicago', virtual: false,
        notes: 'BUILD Chicago serves Humboldt Park and Austin areas on the West Side. See buildchicago.org.' }
    ],
    schedule: { days: [], times: [],
      notes: 'After-school and summer programming. See buildchicago.org for current schedule.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://buildchicago.org/programs/',
    officialContactUrl: 'https://buildchicago.org/contact/',
    sourceUrl: 'https://buildchicago.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['mentoring', 'workforce', 'humboldt park', 'austin', 'west side', 'chicago', 'free', 'youth'],
    region: 'chicago',
  },

  // ── Don Moyer Boys & Girls Club ───────────────────────────────────────────
  {
    id: 'don-moyer-after-school',
    organizationId: 'don-moyer-boys-girls-club',
    name: 'After-School & Youth Development Programs',
    shortDescription:
      'Don Moyer Boys & Girls Club in Champaign offers after-school programs, mentoring, sports, arts, homework help, and leadership development for youth.',
    fullDescription:
      "Don Moyer Boys & Girls Club provides comprehensive after-school and summer programming for youth in Champaign, IL including homework help, sports, arts, mentoring, and leadership development. Programs serve youth from elementary through high school. Confirm current hours, fees, and enrollment at donmoyerboysandgirlsclub.org.",
    whatParticipantsDo: [
      'Get homework help and academic tutoring',
      'Participate in sports, arts, and enrichment activities',
      'Work with mentors toward personal goals',
      'Develop leadership skills',
    ],
    interestsSupported: ['Basketball', 'Visual Art', 'Tutoring / Mentoring', 'Leadership', 'Community Service'],
    goalsSupported: ['Stay busy and productive', 'Find mentorship', 'Make friends / build community', 'Develop a skill'],
    beginnerFriendly: true,
    minAge: 6,
    maxAge: 18,
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        notes: 'Don Moyer Boys & Girls Club, Champaign. See donmoyerboysandgirlsclub.org for address.' }
    ],
    schedule: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], times: ['Afternoon (12pm–5pm)'],
      notes: 'After-school hours. Summer programming also available. Confirm current schedule at donmoyerboysandgirlsclub.org.' },
    cost: 'varies',
    costNotes: 'Membership fee required. Financial assistance may be available. Confirm at official site.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.donmoyerboysandgirlsclub.org/',
    officialContactUrl: 'https://www.donmoyerboysandgirlsclub.org/contact/',
    sourceUrl: 'https://www.donmoyerboysandgirlsclub.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['after school', 'mentoring', 'sports', 'arts', 'champaign', 'champaign-urbana', 'youth'],
    region: 'champaign-urbana',
  },

  // ── YMCA of Champaign County ──────────────────────────────────────────────
  {
    id: 'ymca-champaign-programs',
    organizationId: 'ymca-champaign',
    name: 'Youth Sports, Swim & After-School Programs',
    shortDescription:
      'YMCA of Champaign County offers youth sports leagues, swim lessons, fitness programs, and after-school activities for youth of all ages in the C-U area.',
    fullDescription:
      "The YMCA of Champaign County provides youth sports leagues, swim lessons, group fitness, after-school programming, and summer camps for young people in the Champaign-Urbana area. Financial assistance is available for qualifying families. Confirm current program offerings, fees, and enrollment at ymcachampco.org.",
    whatParticipantsDo: [
      'Participate in youth sports leagues (basketball, soccer, and more)',
      'Take swim lessons and fitness classes',
      'Attend after-school programming',
      'Join summer camp programs',
    ],
    interestsSupported: ['Basketball', 'Soccer', 'Swimming', 'Football', 'Track & Field'],
    goalsSupported: ['Stay busy and productive', 'Make friends / build community', 'Develop a skill'],
    beginnerFriendly: true,
    minAge: 3,
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        notes: 'YMCA of Champaign County. See ymcachampco.org for branch locations and schedules.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Year-round programming. Schedules vary. See ymcachampco.org.' },
    cost: 'varies',
    costNotes: 'Membership and program fees apply. Financial assistance available for qualifying families.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.ymcachampco.org/programs/',
    officialContactUrl: 'https://www.ymcachampco.org/contact/',
    sourceUrl: 'https://www.ymcachampco.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['sports', 'swim', 'basketball', 'soccer', 'champaign', 'champaign-urbana', 'ymca'],
    region: 'champaign-urbana',
  },

  // ── Parkland College ──────────────────────────────────────────────────────
  {
    id: 'parkland-dual-credit',
    organizationId: 'parkland-college',
    name: 'Dual Credit & Early College Programs',
    shortDescription:
      'Parkland College in Champaign allows eligible high school students in the C-U area to earn college credits while still in high school.',
    fullDescription:
      "Parkland College offers dual credit programs that allow high school students in Champaign-Urbana to take college-level courses and earn college credit while still enrolled in high school. These programs can help students get ahead on college requirements, explore career pathways, and reduce future tuition costs. Eligibility and course availability depend on the student's high school and grade level. See parkland.edu for current offerings.",
    whatParticipantsDo: [
      'Take college-level courses at Parkland while in high school',
      'Earn transferable college credits',
      'Explore career pathways in various fields',
      'Prepare for college-level coursework',
    ],
    interestsSupported: ['Coding / Programming', 'Science', 'Math', 'Writing', 'Leadership'],
    goalsSupported: ['Get college-ready', 'Earn a scholarship', 'Build a career path'],
    beginnerFriendly: false,
    minAge: 15,
    maxAge: 18,
    locations: [
      { address: '2400 W Bradley Ave', neighborhood: 'Champaign', city: 'Champaign', virtual: false }
    ],
    schedule: { days: [], times: [],
      notes: 'Courses follow semester schedule. See parkland.edu for current offerings and registration.' },
    cost: 'varies',
    costNotes: 'Reduced or waived fees may be available for dual credit students. Confirm with Parkland and your high school.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.parkland.edu/dual-credit/',
    officialContactUrl: 'https://www.parkland.edu/contact/',
    sourceUrl: 'https://www.parkland.edu/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['dual credit', 'college prep', 'high school', 'champaign', 'champaign-urbana', 'college'],
    region: 'champaign-urbana',
  },

  // ── Big Brothers Big Sisters CU ───────────────────────────────────────────
  {
    id: 'bbbs-cu-mentoring',
    organizationId: 'big-brothers-cu',
    name: 'Big Brothers Big Sisters — One-on-One Mentoring',
    shortDescription:
      'One-on-one and group mentoring programs in Champaign-Urbana connecting youth ages 7–17 with caring adult mentors.',
    fullDescription:
      "Big Brothers Big Sisters of East Central Illinois provides one-on-one and group mentoring programs in the Champaign-Urbana area, matching youth ages 7–17 with screened adult volunteer mentors. Mentors meet with their mentees regularly for activities, conversations, and support. The program is free for youth participants. See bigbrocu.org to apply as a youth participant or volunteer mentor.",
    whatParticipantsDo: [
      'Meet regularly with an adult mentor',
      'Participate in activities, conversations, and goal-setting',
      'Develop confidence, skills, and connections',
    ],
    interestsSupported: ['Tutoring / Mentoring', 'Leadership', 'Community Service'],
    goalsSupported: ['Find mentorship', 'Make friends / build community', 'Explore new interests'],
    beginnerFriendly: true,
    minAge: 7,
    maxAge: 17,
    locations: [
      { neighborhood: 'Champaign', city: 'Champaign', virtual: false,
        notes: 'Serving Champaign-Urbana area. See bigbrocu.org for details.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Mentorship matches meet regularly on a schedule agreed upon by mentor and mentee. See bigbrocu.org.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.bigbrocu.org/youth/',
    officialContactUrl: 'https://www.bigbrocu.org/contact/',
    sourceUrl: 'https://www.bigbrocu.org/',
    sourceLastChecked: '2025-01-15',
    listingType: 'real',
    tags: ['mentoring', 'one-on-one', 'champaign', 'urbana', 'champaign-urbana', 'free', 'youth'],
    region: 'champaign-urbana',
  },

  // ── Chicago Scholars ──────────────────────────────────────────────────────
  {
    id: 'chicago-scholars-program',
    organizationId: 'chicago-scholars',
    name: 'College Access & Scholarship Program',
    shortDescription:
      'Chicago Scholars supports first-generation, underrepresented high school students in Chicago with college access coaching, scholarship funding, and college success support.',
    fullDescription:
      "Chicago Scholars is a college access and success nonprofit that works with first-generation, underrepresented, and low-income high school students in Chicago. The program provides individualized college counseling, scholarship assistance, and ongoing support through college graduation. Scholars receive coaching from dedicated advisors and access to a network of alumni and supporters. Confirm current cohort enrollment and eligibility at chicagoscholars.org.",
    whatParticipantsDo: [
      'Receive individualized college counseling and college application support',
      'Access scholarship funding opportunities',
      'Meet with dedicated advisors throughout high school and college',
      'Connect with a network of Chicago Scholars alumni',
    ],
    interestsSupported: ['Leadership', 'Writing', 'Public Speaking', 'Entrepreneurship'],
    goalsSupported: ['Get college-ready', 'Earn a scholarship', 'Build a career path', 'Find mentorship'],
    beginnerFriendly: true,
    minAge: 14,
    maxAge: 18,
    residencyRequired: 'Chicago student',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Chicago Scholars serves Chicago high school students citywide. See chicagoscholars.org.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Year-round advisory support. Application typically in sophomore or junior year. See chicagoscholars.org.' },
    cost: 'free',
    stipendAvailable: false,
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.chicagoscholars.org/apply/',
    officialContactUrl: 'https://www.chicagoscholars.org/contact/',
    sourceUrl: 'https://www.chicagoscholars.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['college access', 'scholarship', 'first-generation', 'chicago', 'high school', 'free'],
    region: 'chicago',
  },

  // ── Chicago Park District ─────────────────────────────────────────────────
  {
    id: 'cpd-youth-sports',
    organizationId: 'chicago-park-district',
    name: 'Youth Sports Leagues & Recreation Programs',
    shortDescription:
      'The Chicago Park District runs youth sports leagues, swim lessons, fitness programs, and after-school activities at parks across all 77 Chicago neighborhoods.',
    fullDescription:
      "The Chicago Park District offers extensive youth programming at parks throughout all Chicago neighborhoods, including basketball leagues, soccer, football, swimming, tennis, track and field, gymnastics, martial arts, fitness classes, and after-school activities. Many programs are free or low-cost. Some programs require Chicago residency. See chicagoparkdistrict.com to find programs at your nearest park.",
    whatParticipantsDo: [
      'Join youth sports leagues including basketball, soccer, tennis, and more',
      'Take swim lessons and fitness classes',
      'Participate in after-school and summer enrichment',
      'Compete in citywide youth sports tournaments',
    ],
    interestsSupported: ['Basketball', 'Soccer', 'Football', 'Tennis', 'Swimming', 'Track & Field', 'Martial Arts', 'Dance'],
    goalsSupported: ['Stay busy and productive', 'Make friends / build community', 'Develop a skill'],
    beginnerFriendly: true,
    minAge: 5,
    residencyRequired: 'Chicago resident preferred; check individual program requirements',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'Programs at 600+ parks citywide. See chicagoparkdistrict.com to find your nearest park.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by park and program. See chicagoparkdistrict.com for current offerings.' },
    cost: 'free',
    costNotes: 'Many programs are free. Some require registration fees. Confirm at the official site.',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.chicagoparkdistrict.com/parks-facilities/',
    officialContactUrl: 'https://www.chicagoparkdistrict.com/contact/',
    sourceUrl: 'https://www.chicagoparkdistrict.com/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['sports', 'basketball', 'soccer', 'swim', 'chicago', 'citywide', 'free', 'parks'],
    region: 'chicago',
  },

  // ── Chicago Public Library ─────────────────────────────────────────────────
  {
    id: 'cpl-teen-programs',
    organizationId: 'chicago-public-library',
    name: 'Teen Digital Media Labs & Programs',
    shortDescription:
      'Chicago Public Library offers free teen programs including digital media labs (YouMedia), 3D printing, coding, music production, and community learning at branches across the city.',
    fullDescription:
      "Chicago Public Library's YouMedia program provides free digital media labs at select branches for teens to access professional equipment, software, and mentorship for music production, filmmaking, digital art, coding, photography, and 3D printing. Additional teen programming at neighborhood branches includes homework help, college prep workshops, and enrichment activities. All CPL programs are free with a library card. See chipublib.org for locations and schedules.",
    whatParticipantsDo: [
      'Use professional music production, filmmaking, and digital art equipment',
      'Access coding resources, 3D printers, and digital tools',
      'Participate in workshops with industry mentors',
      'Create and share original digital media projects',
    ],
    interestsSupported: ['Music', 'Filmmaking', 'Photography', 'Coding / Programming', 'Graphic Design', 'Animation', 'Songwriting', 'DJing'],
    goalsSupported: ['Develop a skill', 'Build a career path', 'Explore new interests'],
    beginnerFriendly: true,
    minAge: 13,
    maxAge: 21,
    residencyRequired: 'Chicago library card required (free to Chicago residents)',
    locations: [
      { neighborhood: 'Citywide Chicago', city: 'Chicago', virtual: false,
        notes: 'YouMedia at Harold Washington Library and other branches. See chipublib.org/youmedia for locations.' }
    ],
    schedule: { days: [], times: [],
      notes: 'Schedules vary by branch. See chipublib.org for current hours and programs.' },
    cost: 'free',
    enrollmentStatus: 'unknown',
    officialApplicationUrl: 'https://www.chipublib.org/youmedia/',
    officialContactUrl: 'https://www.chipublib.org/using-the-library/contact-us/',
    sourceUrl: 'https://www.chipublib.org/',
    sourceLastChecked: '2025-06-01',
    listingType: 'real',
    tags: ['digital media', 'music', 'filmmaking', 'coding', '3d printing', 'chicago', 'free', 'teens', 'youmedia'],
    region: 'chicago',
  },


]

// ─── Sample / Demo programs (NOT included in PROGRAMS array) ─────────────────
// These are clearly fictional and only shown when demo mode is active.
// Import SAMPLE_PROGRAMS in demo-only contexts.

export const SAMPLE_ORGANIZATIONS: Organization[] = [
  {
    id: 'demo-org',
    name: 'Branch Demo Organization',
    shortDescription:
      'A fictional organization used exclusively for demonstrating the Branch inquiry workflow. Not a real program.',
    website: '#',
    neighborhoods: ['North Lawndale'],
    sourceUrl: '',
    sourceLastChecked: '',
    listingType: 'demo',
    verified: true,
    region: 'chicago',
  },
]

export const SAMPLE_PROGRAMS: Program[] = [
  {
    id: 'sample-film-workshop',
    organizationId: 'demo-org',
    name: 'West Side Film & Video Workshop',
    shortDescription:
      '⚠ SAMPLE — Fictional program for demonstration. Teens learn video production and editing over 10 weeks.',
    fullDescription:
      'SAMPLE PROGRAM — This is a fictional listing for demonstrating Branch features only. Teens in this sample program meet weekday afternoons to learn filmmaking fundamentals: camera operation, editing, and story structure.',
    whatParticipantsDo: [
      'Learn camera operation and lighting',
      'Edit video using industry software',
      'Write and direct a short film',
    ],
    interestsSupported: ['Filmmaking', 'Video Editing', 'Photography', 'Visual Art'],
    goalsSupported: ['Develop a skill', 'Build a career path', 'Explore new interests'],
    beginnerFriendly: true,
    minAge: 14,
    maxAge: 19,
    residencyRequired: 'Chicago resident',
    locations: [{ address: '123 Sample Street (fictional)', neighborhood: 'North Lawndale', city: 'Chicago', virtual: false }],
    schedule: { days: ['Monday', 'Wednesday', 'Friday'], times: ['Afternoon (12pm–5pm)'], sessionDates: 'Sample session: Jan–Mar', durationWeeks: 10 },
    cost: 'free',
    applicationDeadline: 'Rolling',
    enrollmentStatus: 'accepting',
    officialApplicationUrl: '#demo',
    officialContactUrl: '#demo',
    sourceUrl: '',
    sourceLastChecked: '',
    listingType: 'sample',
    tags: ['film', 'video', 'sample', 'demo', 'free', 'weekday', 'afternoon'],
    region: 'chicago',
  },
  {
    id: 'sample-basketball-mentorship',
    organizationId: 'demo-org',
    name: 'Next Level Basketball & Mentorship',
    shortDescription:
      '⚠ SAMPLE — Fictional program for demonstration. Weekly basketball training with mentoring and college prep.',
    fullDescription:
      'SAMPLE PROGRAM — Fictional listing. Players train twice a week and participate in weekly mentoring sessions focused on goal-setting, college applications, and career pathways.',
    whatParticipantsDo: [
      'Train with coaches twice per week',
      'Participate in mentoring circles',
      'Build college and career readiness skills',
    ],
    interestsSupported: ['Basketball', 'Leadership'],
    goalsSupported: ['Find mentorship', 'Get college-ready', 'Stay busy and productive'],
    beginnerFriendly: false,
    experienceRequired: 'Some basketball experience preferred.',
    minAge: 13,
    maxAge: 18,
    locations: [{ neighborhood: 'North Lawndale', city: 'Chicago', virtual: false }],
    schedule: { days: ['Tuesday', 'Thursday'], times: ['Afternoon (12pm–5pm)'] },
    cost: 'free',
    enrollmentStatus: 'waitlist',
    officialApplicationUrl: '#demo',
    officialContactUrl: '#demo',
    sourceUrl: '',
    sourceLastChecked: '',
    listingType: 'sample',
    tags: ['basketball', 'mentorship', 'sample', 'demo', 'free', 'weekday'],
    region: 'chicago',
  },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function getOrganizationById(id: string): Organization | undefined {
  return [...ORGANIZATIONS, ...SAMPLE_ORGANIZATIONS].find((o) => o.id === id)
}

export function getProgramById(id: string): Program | undefined {
  return [...PROGRAMS, ...SAMPLE_PROGRAMS].find((p) => p.id === id)
}

export function getProgramsByOrg(orgId: string): Program[] {
  return [...PROGRAMS, ...SAMPLE_PROGRAMS].filter((p) => p.organizationId === orgId)
}

// Real programs only (no sample/demo)
export const REAL_PROGRAMS = PROGRAMS.filter(p => p.listingType === 'real')

// Real organizations only
export const REAL_ORGANIZATIONS = ORGANIZATIONS.filter(o => o.listingType === 'real')
