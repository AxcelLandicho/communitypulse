// Propose module — guided builder output + showcase of adopted proposals.
// A proposal has five structured parts: problem, beneficiaries, solution,
// resources, priority (why now). Statuses reuse the Track pipeline idea.

export const proposalStatusMeta = {
  draft: { label: 'Draft', tone: 'neutral', icon: '✎' },
  submitted: { label: 'Submitted', tone: 'neutral', icon: '📨' },
  'under-review': { label: 'Under review', tone: 'warning', icon: '🔎' },
  endorsed: { label: 'Endorsed to council', tone: 'info', icon: '📋' },
  adopted: { label: 'Adopted & funded', tone: 'good', icon: '✓' },
  'not-adopted': { label: 'Not adopted — with explanation', tone: 'critical', icon: '⛔' },
}

export const proposalSteps = [
  {
    key: 'problem',
    title: 'The problem',
    prompt: 'What is broken, missing, or unfair — specifically?',
    help:
      'Name the place, the people, and the pattern. “Purok 3 walkway is unlit and students walk it nightly” beats “safety is bad”. One or two sentences of evidence (a count, a photo, a date) doubles your credibility.',
    placeholder:
      'e.g. The walkway between the school and the main road has no lighting. Around 40 students use it after evening classes and two incidents were reported last semester.',
    example:
      'Out-of-school youth in our local community (we counted 62 in the last CBMS survey) have no free access to computers, so they cannot apply for jobs online, take free courses, or prepare requirements — the nearest internet café charges ₱40/hour.',
  },
  {
    key: 'beneficiaries',
    title: 'Who benefits',
    prompt: 'Who exactly is this for — and how many of them are there?',
    help:
      'Deciders fund people, not abstractions. Count them if you can, name the groups if you can’t. Include indirect beneficiaries (families, the local community itself).',
    placeholder:
      'e.g. ~150 senior-high and out-of-school youth ages 15–24; indirectly, their families and local employers.',
    example:
      '62 out-of-school youth directly; around 150 senior-high students who need computers for schoolwork; indirectly, every household that currently pays internet-café rates for government e-forms.',
  },
  {
    key: 'solution',
    title: 'The solution',
    prompt: 'What should be done — concretely, in steps?',
    help:
      'Describe what would exist or happen if this is approved. Keep it doable by a local community or municipality: a program, a facility, a schedule, a partnership. Say who runs it.',
    placeholder:
      'e.g. Convert the unused storage room at the community hall into a 6-workstation lab, open Saturdays, run by SK volunteers with a monthly skills workshop.',
    example:
      'A six-workstation digital lab in the community hall’s unused storage room, open Wed–Sat. SK volunteers staff it; a partner org provides a weekend curriculum (digital literacy → design → basic coding). Year one goal: 150 youth served, 60 completing at least one course.',
  },
  {
    key: 'resources',
    title: 'Resources needed',
    prompt: 'What will it take — money, people, space, partners?',
    help:
      'A rough, honest estimate beats a missing one. Split it into one-time costs and running costs. Name what already exists (a room, volunteers, a program that can be tapped) — reuse is persuasive.',
    placeholder:
      'e.g. One-time: 6 refurbished PCs (~₱150k), wiring (~₱40k). Running: internet ₱2k/month, volunteer stipends. Existing: the room, SK volunteers.',
    example:
      'One-time: ₱240,000 (6 refurbished PCs, furniture, rewiring). Running: ₱4,500/month (internet, electricity, maintenance) — fits within the SK 10% allocation. Existing: the storage room, 8 SK volunteers, and a free curriculum from the Europe–Asia exchange partner in Estonia.',
  },
  {
    key: 'priority',
    title: 'Why prioritize it',
    prompt: 'Why this, why now — over everything else asking for the same money?',
    help:
      'Connect to a plan or promise that already exists (the youth development plan, a campaign commitment, an SDG, a resolution). Show cost of delay. This is the paragraph a councilor can read aloud to justify a yes.',
    placeholder:
      'e.g. The Municipal Youth Development Plan lists digital skills as priority 3.2 but has no funded program; every year of delay is another cohort applying for jobs without basic digital skills.',
    example:
      'Digital skills are priority 3.2 of the Municipal Youth Development Plan — currently unfunded. The SK allocation can cover it without new taxes. Each year of delay sends another cohort of ~60 youth into the job market without the skills the plan itself says they need.',
  },
]

// The worked example, assembled — shown side-by-side in the builder.
export const workedExample = {
  title: 'Youth digital skills lab at the community hall',
  author: 'SK Kagawad, San Isidro Community (adopted 2026)',
  fields: Object.fromEntries(proposalSteps.map((s) => [s.key, s.example])),
}

export const seedProposals = [
  {
    id: 'p-2001',
    title: 'Youth digital skills lab at the community hall',
    author: 'SK Committee on Education',
    submittedAt: '2025-11-08',
    status: 'adopted',
    supports: 128,
    routedTo: 'SK Federation · Municipality of San Rafael',
    fields: {
      problem:
        '62 out-of-school youth (CBMS 2025) have no free computer access; the nearest internet café charges ₱40/hour, pricing out exactly the youth who most need online job applications and free courses.',
      beneficiaries:
        '62 out-of-school youth directly; ~150 senior-high students; indirectly every household paying café rates for government e-forms.',
      solution:
        'A six-workstation digital lab in the community hall’s unused storage room, open Wed–Sat, staffed by SK volunteers, with a weekend curriculum from digital literacy to basic coding.',
      resources:
        'One-time ₱240,000 (PCs, furniture, rewiring); running ₱4,500/month — within the SK 10% allocation. Room and volunteers already exist.',
      priority:
        'Implements the unfunded priority 3.2 of the Municipal Youth Development Plan at no new tax cost; each year of delay affects another ~60-youth cohort.',
    },
    outcome:
      'Adopted by the SK Federation and funded at ₱320,000 as the “Youth digital skills lab (pilot)” — now on the project dashboard under Propose.',
    linkedProjectId: 'youth-skills-lab',
    history: [
      { status: 'submitted', date: '2025-11-08' },
      { status: 'under-review', date: '2025-11-20' },
      { status: 'endorsed', date: '2026-01-12' },
      { status: 'adopted', date: '2026-03-02' },
    ],
  },
  {
    id: 'p-2002',
    title: 'Covered court roof repair and evening lighting',
    author: 'Youth league captains (petition of 214 signatures)',
    submittedAt: '2024-10-02',
    status: 'adopted',
    supports: 214,
    routedTo: 'Local Community Council · San Isidro Community',
    fields: {
      problem:
        'The covered court roof was destroyed by Typhoon Egay; leagues for ~300 players stopped, and the space that hosted vaccination drives and assemblies became unusable in rain.',
      beneficiaries:
        '≈300 league players ages 12–24; all ≈4,000 residents who use the court for community events.',
      solution:
        'Full roof replacement plus LED floodlights to extend safe play to 10pm, restoring both sports and the local community’s largest covered venue.',
      resources:
        '₱450,000 estimated from the community development fund; labor partly through municipal engineering.',
      priority:
        'The court is the only large covered space in the local community; every month of delay cancels leagues, events, and health drives at once.',
    },
    outcome: 'Adopted, funded at ₱450,000, and completed November 2025 — on time and on budget.',
    linkedProjectId: 'covered-court-repair',
    history: [
      { status: 'submitted', date: '2024-10-02' },
      { status: 'under-review', date: '2024-10-15' },
      { status: 'endorsed', date: '2024-12-01' },
      { status: 'adopted', date: '2025-02-10' },
    ],
  },
  {
    id: 'p-2003',
    title: 'Free menstrual products in the local community health station',
    author: 'Grade 12 student, submitted via CommunityPulse',
    submittedAt: '2026-05-14',
    status: 'under-review',
    supports: 86,
    routedTo: 'Committee on Health · San Isidro Community',
    fields: {
      problem:
        'Students miss classes during their period when they cannot afford products; the health station stocks none.',
      beneficiaries: '≈400 menstruating students and young residents.',
      solution:
        'A monthly stocked dispenser at the health station and the senior-high guidance office, managed by the health worker.',
      resources: '≈₱3,000/month from the local community health budget or SK allocation.',
      priority:
        'Small cost, direct attendance impact; aligns with the municipal gender and development (GAD) budget mandate.',
    },
    outcome: null,
    linkedProjectId: null,
    history: [
      { status: 'submitted', date: '2026-05-14' },
      { status: 'under-review', date: '2026-05-28' },
    ],
  },
]
