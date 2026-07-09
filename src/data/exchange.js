// Europe–Asia Exchange — communities post "how we do X".
// Regions: 'asia' | 'europe'. Topics power the side-by-side comparison.

export const exchangeTopics = [
  { id: 'youth-consultation', label: 'Youth consultation' },
  { id: 'participatory-budgeting', label: 'Participatory budgeting' },
  { id: 'climate-adaptation', label: 'Climate adaptation' },
  { id: 'digital-tools', label: 'Digital tools our council uses' },
]

export const seedExchange = [
  {
    id: 'x-01',
    topic: 'youth-consultation',
    region: 'asia',
    community: 'San Isidro Community, Philippines',
    title: 'The Katipunan ng Kabataan assembly',
    body:
      'Every resident aged 15–30 is automatically a member of the Katipunan ng Kabataan — the youth assembly of the local community. The SK must call it at least twice a year to present its budget and programs, and any member can speak on the record. It is consultation with a legal floor: the meeting must happen whether or not officials feel like it.',
    lesson: 'A youth consultation that is required by law survives changes in leadership.',
    author: 'SK Secretary',
    postedAt: '2026-04-03',
  },
  {
    id: 'x-02',
    topic: 'youth-consultation',
    region: 'europe',
    community: 'Tampere, Finland',
    title: 'A youth council with a seat and a voice in committees',
    body:
      'Tampere’s youth council (Nuorisovaltuusto) is elected by 13–18-year-olds citywide. Its representatives hold speaking rights in city board and committee meetings, so youth opinion enters the room where decisions are drafted — not just at a separate “youth event” afterwards.',
    lesson: 'Put youth in the deciding room with speaking rights, not in a separate room with a microphone.',
    author: 'Youth council member',
    postedAt: '2026-04-11',
  },
  {
    id: 'x-09',
    topic: 'youth-consultation',
    region: 'europe',
    community: 'Novo Sarajevo, Bosnia & Herzegovina',
    title: 'The mjesna zajednica: a neighborhood with its own board',
    body:
      'Below the municipality, every neighborhood here has a mjesna zajednica — a local community with an elected board and the zbor građana, an assembly where residents speak on the record. Youth laws also oblige municipalities to consult recognized youth councils on youth policy. The structures exist; the gap is that young people rarely know they have a seat in them.',
    lesson:
      'Where participation structures already exist on paper, the missing infrastructure is knowledge — exactly what a civic-literacy layer adds.',
    author: 'Youth council volunteer',
    postedAt: '2026-04-18',
  },
  {
    id: 'x-03',
    topic: 'participatory-budgeting',
    region: 'europe',
    community: 'Paris, France',
    title: 'Budget Participatif: residents allocate ~€100M a year',
    body:
      'Paris reserves around 5% of its investment budget for projects that residents propose and vote on — roughly €100 million a year. Anyone can submit; the city screens for feasibility, then residents (including minors) vote by district. Winning projects are published with budgets and tracked publicly to delivery.',
    lesson: 'Screening for feasibility before the vote keeps the ballot credible and the winners buildable.',
    author: 'District volunteer',
    postedAt: '2026-03-19',
  },
  {
    id: 'x-04',
    topic: 'participatory-budgeting',
    region: 'asia',
    community: 'SK system, Philippines (nationwide)',
    title: 'The 10%: youth money written into law',
    body:
      'Instead of opening a slice of the budget to a public vote, the Philippines reserves 10% of every local community’s general fund for its elected youth council. Young officials draft the budget (the ABYIP), sign for the money, and are audited like any officeholder. It is participatory budgeting turned into ownership.',
    lesson: 'A legislated share with youth signatories builds capability, because young people carry real accountability.',
    author: 'SK Federation officer',
    postedAt: '2026-03-25',
  },
  {
    id: 'x-05',
    topic: 'climate-adaptation',
    region: 'asia',
    community: 'San Isidro Community, Philippines',
    title: 'Typhoon season is our planning calendar',
    body:
      'Every project here is scheduled around typhoon season: canals cleared before June, evacuation drills in May, materials procured early because storms delay everything. Our SK runs the creek clean-up program because clogged waterways turn a storm into a flood. Climate adaptation is not a separate plan — it is the constraint every plan starts from.',
    lesson: 'Adaptation works when it is embedded in the calendar of ordinary projects, not shelved in a separate document.',
    author: 'SK environment committee',
    postedAt: '2026-05-02',
  },
  {
    id: 'x-06',
    topic: 'climate-adaptation',
    region: 'europe',
    community: 'Rotterdam, Netherlands',
    title: 'Water squares: plazas that flood on purpose',
    body:
      'Rotterdam builds public squares that double as rain-catchment basins — dry-weather basketball courts that hold storm water during downpours. Residents, including school groups, were part of the design workshops. The infrastructure teaches: every user of the square learns how the city handles water.',
    lesson: 'The best climate infrastructure is visible and usable — it educates while it protects.',
    author: 'Municipal water program',
    postedAt: '2026-04-28',
  },
  {
    id: 'x-07',
    topic: 'digital-tools',
    region: 'europe',
    community: 'Barcelona, Spain',
    title: 'Decidim: the city’s participation platform is open source',
    body:
      'Barcelona built Decidim, a free and open-source platform where residents debate, propose, and vote. Because it is open source, any city (or local community) can inspect it, translate it, and run it. Its limitation is the honest lesson: a platform assumes citizens already know how to participate — which is exactly the gap CommunityPulse targets.',
    lesson: 'Open-source civic tools travel across borders; civic capability has to travel with them.',
    author: 'Civic tech volunteer',
    postedAt: '2026-05-15',
  },
  {
    id: 'x-08',
    topic: 'digital-tools',
    region: 'asia',
    community: 'Municipality of San Rafael, Philippines',
    title: 'A Facebook page is our city hall lobby',
    body:
      'Like most Philippine municipalities, our primary digital tool is a Facebook page: announcements, storm advisories, even concern reports in the comments. It reaches everyone but structures nothing — no status pipeline, no budget view, no record you can point to a year later. That gap is what a purpose-built layer like CommunityPulse adds on top.',
    lesson: 'Meet citizens on the platform they already use, but give their reports structure and memory.',
    author: 'Municipal information officer',
    postedAt: '2026-05-20',
  },
]

export const comparisonPrompts = [
  {
    topic: 'participatory-budgeting',
    prompt:
      'Paris lets residents vote on €100M; the SK gives youth signatories 10% by law. Which mechanism would move your community first — and could you propose a small version of the other one?',
  },
  {
    topic: 'youth-consultation',
    prompt:
      'Tampere gives youth speaking rights inside committees; the Katipunan ng Kabataan guarantees an assembly by law. What does your community guarantee — and what merely happens when someone remembers?',
  },
  {
    topic: 'climate-adaptation',
    prompt:
      'Rotterdam builds squares that flood on purpose; San Isidro schedules every project around typhoon season. What is one adaptation habit your community could copy this year?',
  },
  {
    topic: 'digital-tools',
    prompt:
      'Barcelona open-sourced its platform; San Rafael runs on a Facebook page. What is the smallest structured layer that would improve how your council listens online?',
  },
]
