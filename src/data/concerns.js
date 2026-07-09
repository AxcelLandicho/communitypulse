// Concern pipeline: submitted → under-review → in-progress → resolved | rejected
// A rejection always carries an explanation — that is the contract.

export const concernStages = ['submitted', 'under-review', 'in-progress', 'resolved']

export const concernStatusMeta = {
  submitted: { label: 'Submitted', tone: 'neutral', icon: '📨' },
  'under-review': { label: 'Under review', tone: 'warning', icon: '🔎' },
  'in-progress': { label: 'In progress', tone: 'info', icon: '🛠' },
  resolved: { label: 'Resolved', tone: 'good', icon: '✅' },
  rejected: { label: 'Rejected — with explanation', tone: 'critical', icon: '⛔' },
}

export const concernCategories = [
  'Roads & lighting',
  'Water & drainage',
  'Waste & environment',
  'Safety & order',
  'Health services',
  'Youth & education',
  'Other',
]

export const seedConcerns = [
  {
    id: 'c-1001',
    lat: 14.6527,
    lng: 121.0469,
    title: 'Streetlight out at Rizal St. corner Mabini',
    category: 'Roads & lighting',
    location: 'Rizal St. corner Mabini St., Purok 2',
    description:
      'The lamppost in front of the sari-sari store has been out for two weeks. The corner is completely dark by 7pm and students pass here from evening class.',
    photoHue: '#5b6470',
    submittedBy: 'Resident (Purok 2)',
    submittedAt: '2026-06-02',
    status: 'resolved',
    history: [
      { status: 'submitted', date: '2026-06-02', note: 'Received via CommunityPulse.' },
      { status: 'under-review', date: '2026-06-04', note: 'Verified by community watch; ballast failure confirmed.' },
      { status: 'in-progress', date: '2026-06-09', note: 'Replacement part ordered; scheduled with electrician.' },
      { status: 'resolved', date: '2026-06-14', note: 'Lamp replaced and tested. Marked resolved with photo.' },
    ],
  },
  {
    id: 'c-1002',
    lat: 14.6508,
    lng: 121.0501,
    title: 'Uncollected garbage pile near the creek footbridge',
    category: 'Waste & environment',
    location: 'Creekside footbridge, Purok 5',
    description:
      'Garbage has been accumulating beside the footbridge for over a week. It is starting to fall into the creek — the same creek the SK clean-up program is working on.',
    photoHue: '#4c5b52',
    submittedBy: 'SK volunteer',
    submittedAt: '2026-06-18',
    status: 'in-progress',
    history: [
      { status: 'submitted', date: '2026-06-18', note: 'Received with photo and pin location.' },
      { status: 'under-review', date: '2026-06-19', note: 'Confirmed missed collection route; endorsed to municipal waste office.' },
      { status: 'in-progress', date: '2026-06-24', note: 'Special pickup scheduled; segregation bins to be added at the site.' },
    ],
  },
  {
    id: 'c-1003',
    lat: 14.6542,
    lng: 121.0488,
    title: 'Deep pothole on the school service road',
    category: 'Roads & lighting',
    location: 'School service road, in front of Gate 2',
    description:
      'A pothole roughly half a meter wide has formed after the last storm. Tricycles swerve toward the pedestrian lane to avoid it.',
    photoHue: '#6b5b45',
    submittedBy: 'Parent-Teacher Association',
    submittedAt: '2026-06-27',
    status: 'under-review',
    history: [
      { status: 'submitted', date: '2026-06-27', note: 'Received via CommunityPulse.' },
      { status: 'under-review', date: '2026-06-29', note: 'Site inspection scheduled with the municipal engineering office (road is municipal, not local community, jurisdiction).' },
    ],
  },
  {
    id: 'c-1004',
    lat: 14.6515,
    lng: 121.0463,
    title: 'Request to remove the basketball court for a parking area',
    category: 'Other',
    location: 'Community covered court',
    description:
      'Requesting conversion of the covered court into paid parking to raise local community revenue.',
    photoHue: '#718096',
    submittedBy: 'Resident',
    submittedAt: '2026-05-20',
    status: 'rejected',
    history: [
      { status: 'submitted', date: '2026-05-20', note: 'Received via CommunityPulse.' },
      { status: 'under-review', date: '2026-05-23', note: 'Reviewed by the council secretary; referred to committee.' },
      {
        status: 'rejected',
        date: '2026-06-03',
        note: 'Rejected with explanation: the court was rehabilitated in 2025 through a youth proposal and serves ~300 league players weekly. The council explains that converting recreational space to commercial use would also require a public hearing under the zoning ordinance. The revenue idea was referred to the finance committee as a separate study.',
      },
    ],
  },
]
