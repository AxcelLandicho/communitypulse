// Track module — projects posted by officials/partners.
// Every project carries the four accountability fields the Learn module
// teaches: budget, timeline, beneficiaries, evidence (photos + source link).

export const projects = [
  {
    id: 'solar-streetlights-purok3',
    name: 'Solar streetlights along Purok 3 walkway',
    office: 'Sangguniang Kabataan · San Isidro Community',
    category: 'Safety',
    budget: 185000,
    spent: 141000,
    currency: '₱',
    start: '2026-02-10',
    end: '2026-08-30',
    status: 'in-progress',
    beneficiaries: '≈600 residents of Purok 3, including students walking home after evening classes',
    description:
      'Installation of 14 solar-powered LED streetlights along the 400m walkway between the elementary school and the main road. Proposed through the SK after a resident concern about unlit paths; funded from the SK 10% allocation.',
    source: {
      label: 'SK Resolution No. 2026-04 (appropriation)',
      url: 'https://example.org/brgy-san-isidro/sk-res-2026-04',
    },
    photos: [
      { phase: 'Before', hue: '#5b6470', caption: 'Unlit walkway, Jan 2026' },
      { phase: 'During', hue: '#8a6d3b', caption: 'Post installation, May 2026' },
      { phase: 'After', hue: '#2f6b46', caption: '9 of 14 lights live, Jun 2026' },
    ],
    updates: [
      { date: '2026-02-10', note: 'Groundbreaking; supplier contract signed.' },
      { date: '2026-04-22', note: 'First 6 posts installed and energized.' },
      { date: '2026-06-15', note: '9 of 14 lights operational; typhoon-season delay on remaining 5.' },
    ],
  },
  {
    id: 'drainage-rehab-mabini',
    name: 'Drainage rehabilitation, Mabini Street',
    office: 'Local Community Council · San Isidro Community',
    category: 'Infrastructure',
    budget: 850000,
    spent: 812000,
    currency: '₱',
    start: '2025-09-01',
    end: '2026-03-15',
    status: 'completed',
    beneficiaries: '120 households in the flood-prone lower section of Mabini Street',
    description:
      'Replacement of 300m of collapsed drainage canal that caused knee-deep flooding every rainy season. The most-requested fix in the 2025 community assembly.',
    source: {
      label: 'Appropriation Ordinance 2025-11, item 7',
      url: 'https://example.org/brgy-san-isidro/ord-2025-11',
    },
    photos: [
      { phase: 'Before', hue: '#4a5568', caption: 'Flooded street, Aug 2025' },
      { phase: 'During', hue: '#975a16', caption: 'Canal excavation, Nov 2025' },
      { phase: 'After', hue: '#276749', caption: 'Completed canal, Mar 2026' },
    ],
    updates: [
      { date: '2025-09-01', note: 'Excavation began at the lower section.' },
      { date: '2026-01-20', note: '220m of 300m completed ahead of schedule.' },
      { date: '2026-03-15', note: 'Final inspection passed; project closed at 95.5% of budget.' },
    ],
  },
  {
    id: 'youth-skills-lab',
    name: 'Youth digital skills lab (pilot)',
    office: 'SK Federation · Municipality of San Rafael',
    category: 'Education',
    budget: 320000,
    spent: 64000,
    currency: '₱',
    start: '2026-04-01',
    end: '2026-12-15',
    status: 'in-progress',
    beneficiaries: '150 out-of-school and senior-high youth, ages 15–24',
    description:
      'A six-workstation computer lab in the community hall offering weekend classes in digital literacy, design, and basic coding — co-designed with a partner municipality in Estonia through the Europe–Asia exchange.',
    source: {
      label: 'Municipal Youth Dev. Plan 2026, program 3.2',
      url: 'https://example.org/san-rafael/mydp-2026',
    },
    photos: [
      { phase: 'Before', hue: '#6b5b73', caption: 'Unused storage room, Mar 2026' },
      { phase: 'During', hue: '#8a6d3b', caption: 'Renovation underway, Jun 2026' },
      { phase: 'After', hue: '#9aa1a9', caption: 'Opening target: Sep 2026' },
    ],
    updates: [
      { date: '2026-04-01', note: 'Room turnover from local community council.' },
      { date: '2026-06-10', note: 'Electrical rewiring done; equipment bidding open — spending is intentionally back-loaded to the equipment purchase.' },
    ],
  },
  {
    id: 'covered-court-repair',
    name: 'Covered court roof repair & lighting',
    office: 'Local Community Council · San Isidro Community',
    category: 'Sports & Recreation',
    budget: 450000,
    spent: 450000,
    currency: '₱',
    start: '2025-06-01',
    end: '2025-11-30',
    status: 'completed',
    beneficiaries: 'Youth leagues (≈300 players) and community events for all ≈4,000 residents',
    description:
      'Full replacement of the typhoon-damaged roof and installation of LED floodlights, extending usable court hours to 10pm. Originated as a youth-submitted proposal in 2024.',
    source: {
      label: 'Appropriation Ordinance 2025-06, item 2',
      url: 'https://example.org/brgy-san-isidro/ord-2025-06',
    },
    photos: [
      { phase: 'Before', hue: '#718096', caption: 'Damaged roofing, May 2025' },
      { phase: 'During', hue: '#b7791f', caption: 'Trusses replaced, Sep 2025' },
      { phase: 'After', hue: '#2c7a7b', caption: 'Evening league night, Dec 2025' },
    ],
    updates: [
      { date: '2025-06-01', note: 'Demolition of damaged roofing.' },
      { date: '2025-11-30', note: 'Completed on time, 100% of budget used; evening leagues resumed.' },
    ],
  },
  {
    id: 'estero-cleanup-program',
    name: 'Estero clean-up & waste segregation drive',
    office: 'SK · San Isidro Community, with DENR volunteers',
    category: 'Environment',
    budget: 95000,
    spent: 31000,
    currency: '₱',
    start: '2026-05-01',
    end: '2026-10-31',
    status: 'delayed',
    beneficiaries: 'Households along the creek (≈80) and downstream communities',
    description:
      'Monthly creek clean-ups plus distribution of segregation bins. Two sessions postponed due to early typhoon season; catch-up schedule under review by the SK.',
    source: {
      label: 'SK Resolution No. 2026-09',
      url: 'https://example.org/brgy-san-isidro/sk-res-2026-09',
    },
    photos: [
      { phase: 'Before', hue: '#4c5b52', caption: 'Creek before first drive, Apr 2026' },
      { phase: 'During', hue: '#7b8c46', caption: 'Volunteer day 1, May 2026' },
      { phase: 'After', hue: '#9aa1a9', caption: 'Next drive: pending schedule' },
    ],
    updates: [
      { date: '2026-05-01', note: 'First clean-up: 42 volunteers, 60 sacks collected.' },
      { date: '2026-06-20', note: 'June and July sessions postponed (storm signals); revised schedule due for SK vote.' },
    ],
  },
]

export const projectStatusMeta = {
  'in-progress': { label: 'In progress', tone: 'info', icon: '◐' },
  completed: { label: 'Completed', tone: 'good', icon: '✓' },
  delayed: { label: 'Delayed', tone: 'warning', icon: '⏸' },
  planned: { label: 'Planned', tone: 'neutral', icon: '○' },
}
