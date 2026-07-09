// Local-governance glossary in plain words.
// region: 'ph' | 'sg' | 'ba' (country-specific) | 'general' (used everywhere)

export const glossaryRegions = [
  { id: 'all', label: 'All regions', group: '' },
  { id: 'ph', label: 'Philippines', group: 'Asia' },
  { id: 'sg', label: 'Singapore', group: 'Asia' },
  { id: 'ba', label: 'Bosnia & Herzegovina', group: 'Europe' },
]

export const glossary = [
  /* ------------------------------- Asia (PH) ------------------------------- */
  {
    term: 'Barangay',
    plain:
      'The smallest unit of government in the Philippines — your village or neighborhood as a local community, with its own elected captain, council, and budget.',
    category: 'Structures',
    region: 'ph',
  },
  {
    term: 'Sangguniang Kabataan (SK)',
    plain:
      'The elected youth council of every Philippine local community. Members are 18–24 years old and control 10% of the community budget by law.',
    category: 'Structures',
    region: 'ph',
  },
  {
    term: 'Katipunan ng Kabataan',
    plain:
      'The youth assembly of a Philippine local community — every resident aged 15–30 is automatically a member and can speak on the record when it convenes.',
    category: 'Structures',
    region: 'ph',
  },
  {
    term: 'Purok',
    plain:
      'A sub-zone of a Philippine local community — a cluster of streets or households, often the level where concerns are first spotted and reported.',
    category: 'Structures',
    region: 'ph',
  },
  {
    term: 'Kagawad',
    plain:
      'An elected councilor of a Philippine local community, usually chairing a committee such as health, education, sports, or peace and order.',
    category: 'Structures',
    region: 'ph',
  },
  {
    term: 'National Tax Allotment (NTA)',
    plain:
      'The yearly share of national taxes automatically given to each Philippine local government — the main income of most local communities.',
    category: 'Money',
    region: 'ph',
  },
  {
    term: 'ABYIP',
    plain:
      'The Annual Barangay Youth Investment Program — the budget plan young SK officials draft and sign for their 10% share. Youth money with youth signatories.',
    category: 'Money',
    region: 'ph',
  },
  {
    term: 'Community assembly (PH)',
    plain:
      'A meeting of all residents of a Philippine local community, required at least twice a year, where officials report and residents speak on the record.',
    category: 'Process',
    region: 'ph',
  },

  /* ----------------------------- Asia (Singapore) -------------------------- */
  {
    term: 'Town Council',
    plain:
      'The body that runs a Singapore HDB estate — lifts, cleaning, landscaping, common areas — chaired by Members of Parliament and funded largely by residents\u2019 Service & Conservancy Charges.',
    category: 'Structures',
    region: 'sg',
  },
  {
    term: 'Community Development Council (CDC)',
    plain:
      'One of five district-level bodies in Singapore that deliver local programmes and assistance schemes — the closest thing to a regional local government.',
    category: 'Structures',
    region: 'sg',
  },
  {
    term: 'People\u2019s Association (PA) grassroots',
    plain:
      'Singapore\u2019s network of grassroots organisations \u2014 Residents\u2019 Networks and Citizens\u2019 Consultative Committees \u2014 that channel neighbourhood views to government.',
    category: 'Structures',
    region: 'sg',
  },
  {
    term: 'National Youth Council (NYC)',
    plain:
      'Singapore\u2019s national body for youth development, behind schemes like Youth Corps Singapore and the SG Youth Action Plan.',
    category: 'Structures',
    region: 'sg',
  },
  {
    term: 'Meet-the-People Session',
    plain:
      'A weekly clinic where any resident can raise an issue directly with their Member of Parliament in Singapore \u2014 the most direct citizen-to-decision-maker channel.',
    category: 'Process',
    region: 'sg',
  },
  {
    term: 'REACH',
    plain:
      'Singapore\u2019s national feedback unit \u2014 the government\u2019s channel for gathering and responding to citizen views on policy.',
    category: 'Process',
    region: 'sg',
  },
  {
    term: 'Service & Conservancy Charges (S&CC)',
    plain:
      'The monthly fee HDB residents pay their Town Council to maintain the estate \u2014 the money whose audited accounts you can read.',
    category: 'Money',
    region: 'sg',
  },
  {
    term: 'OneService',
    plain:
      'A Singapore app that routes municipal concerns \u2014 faulty lights, cleanliness, pests \u2014 to the right agency, cutting across who-owns-what.',
    category: 'Process',
    region: 'sg',
  },
  {
    term: 'GeBIZ',
    plain:
      'Singapore\u2019s public procurement portal, where government tenders and awards are published \u2014 part of a project\u2019s verifiable paper trail.',
    category: 'Process',
    region: 'sg',
  },

  /* ------------------------------ Europe (BiH) ----------------------------- */
  {
    term: 'Općina / Opština',
    plain:
      'The municipality — the main unit of local self-government in Bosnia & Herzegovina, run by a directly elected mayor and a municipal council.',
    category: 'Structures',
    region: 'ba',
  },
  {
    term: 'Mjesna zajednica',
    plain:
      'The neighborhood-level local community in Bosnia & Herzegovina — a sub-municipal body with its own elected board, the closest formal structure to your street.',
    category: 'Structures',
    region: 'ba',
  },
  {
    term: 'Načelnik',
    plain:
      'The directly elected mayor of a municipality in Bosnia & Herzegovina — drafts the budget and runs the administration the council oversees.',
    category: 'Structures',
    region: 'ba',
  },
  {
    term: 'Vijeće mladih',
    plain:
      'The recognized youth council that represents young people to a municipality in Bosnia & Herzegovina — entity youth laws oblige municipalities to plan and fund youth policy.',
    category: 'Structures',
    region: 'ba',
  },
  {
    term: 'Javna rasprava',
    plain:
      'The public hearing required in Bosnia & Herzegovina before big municipal decisions — most importantly the yearly budget. The legal moment any resident can question a budget line on the record.',
    category: 'Process',
    region: 'ba',
  },
  {
    term: 'Zbor građana',
    plain:
      'A citizens’ assembly of a mjesna zajednica — residents meet, speak on the record, and send positions to the municipality.',
    category: 'Process',
    region: 'ba',
  },
  {
    term: 'Zapisnik',
    plain:
      'The official minutes of a meeting in Bosnia & Herzegovina — a public document, and the tool for checking whether what was promised was done.',
    category: 'Process',
    region: 'ba',
  },
  {
    term: 'Službeni glasnik',
    plain:
      'The official gazette where municipal decisions, ordinances, and budgets in Bosnia & Herzegovina are published — the document a source link points to.',
    category: 'Process',
    region: 'ba',
  },
  {
    term: 'Citizens’ initiative (BiH)',
    plain:
      'A formal proposal residents force onto the municipal council’s agenda by collecting signatures — the strongest citizen channel for change in Bosnia & Herzegovina.',
    category: 'Process',
    region: 'ba',
  },

  /* -------------------------------- General -------------------------------- */
  {
    term: 'Municipality / Commune',
    plain:
      'The general European term for hyperlocal government: a town or city district with a mayor, a council, and local taxing power.',
    category: 'Structures',
    region: 'general',
  },
  {
    term: 'Youth council / youth advisory board',
    plain:
      'A body of young residents that advises a local government on decisions affecting youth — advisory in most of Europe, budget-holding in the Philippine SK model.',
    category: 'Structures',
    region: 'general',
  },
  {
    term: 'Appropriation',
    plain:
      'The official act of setting aside money for a specific purpose. “Allocated” on a project card means an appropriation exists for it.',
    category: 'Money',
    region: 'general',
  },
  {
    term: 'Allocated vs. spent',
    plain:
      'Allocated is what was promised for a project; spent is what has actually been used. The gap between them is the first thing to check.',
    category: 'Money',
    region: 'general',
  },
  {
    term: 'Participatory budgeting (PB)',
    plain:
      'A process where residents directly propose and vote on how to spend part of a public budget. Pioneered in Porto Alegre, scaled by cities like Paris and Lisbon, piloted in several BiH municipalities.',
    category: 'Money',
    region: 'general',
  },
  {
    term: 'Fiscal year',
    plain:
      'The 12-month period a budget covers. Decisions about next year’s money are made near the end of this year — that is when to show up.',
    category: 'Money',
    region: 'general',
  },
  {
    term: 'Ordinance / resolution',
    plain:
      'An ordinance is a local law; a resolution is a formal decision or expression of intent. Projects usually trace back to one of these — the document a source link points to.',
    category: 'Process',
    region: 'general',
  },
  {
    term: 'Public consultation',
    plain:
      'A legally required moment where officials must hear residents before deciding: assemblies, budget hearings, comment periods on plans.',
    category: 'Process',
    region: 'general',
  },
  {
    term: 'Minutes',
    plain:
      'The official written record of a meeting. Public documents — reading them is how you check whether what was promised was done.',
    category: 'Process',
    region: 'general',
  },
  {
    term: 'Beneficiaries',
    plain:
      'The specific people a project is meant to serve. “The youth of Purok 3” is a beneficiary statement; “the community” is usually an evasion.',
    category: 'Process',
    region: 'general',
  },
  {
    term: 'Provenance',
    plain:
      'Where a claim comes from and how you can trace it. In this app, provenance is delivered as a source link on every project.',
    category: 'Process',
    region: 'general',
  },
  {
    term: 'Concern pipeline',
    plain:
      'The visible path a reported concern travels: Submitted → Under Review → In Progress → Resolved (or Rejected, always with an explanation).',
    category: 'Process',
    region: 'general',
  },
]
