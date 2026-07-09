// Singapore (Asia) variants for the six-lesson Learn journey, keyed by lesson
// id. Merged into `lessons` in lessons.js. Singapore is a city-state, so
// "local" means the Town Council (HDB estate), the Community Development
// Council district, and People's Association grassroots bodies.

export const lessonsSG = {
  'how-local-gov-works': {
    sections: [
      {
        heading: 'A city-state, so “local” looks different',
        body: 'Singapore has no separate local council the way most countries do — but three bodies sit closest to your street. The Town Council runs your HDB estate (lifts, cleaning, common areas); the Community Development Council (CDC) delivers local programmes across five districts; and grassroots organisations under the People’s Association channel neighbourhood views.',
      },
      {
        heading: 'Who sits at the table',
        body: 'Town Councils are chaired by Members of Parliament with appointed and elected members. Grassroots bodies — Residents’ Networks and Citizens’ Consultative Committees — feed local opinion upward. Youth have their own structures: the National Youth Council and Youth Corps Singapore, plus the SG Youth Action Plan.',
      },
      {
        heading: 'Where you come in',
        body: 'Weekly Meet-the-People Sessions let any resident raise an issue with their MP directly. Grassroots volunteering, the Youth Action Challenge, and the SG Youth Action Plan give young people structured ways in. The channels exist — most young people just don’t know they have a seat.',
      },
    ],
    takeaway:
      'Even in a city-state, the estate, the CDC district, and grassroots bodies are close enough that one prepared young person can be heard.',
    quiz: [
      {
        q: 'Which body manages the common areas of your HDB estate — lifts, cleaning, landscaping?',
        options: ['The Town Council', 'The Cabinet', 'The Supreme Court', 'The CDC only'],
        answer: 0,
        explain:
          'Town Councils run the day-to-day upkeep of HDB estates, funded largely by residents’ Service & Conservancy Charges.',
      },
      {
        q: 'The decisions that most affect your daily neighbourhood in Singapore run mainly through…',
        options: [
          'Town Councils, CDCs, and grassroots organisations',
          'International summits',
          'The Istana alone',
          'The courts',
        ],
        answer: 0,
        explain:
          'Estate upkeep, local programmes, and neighbourhood feedback flow through these three bodies — the closest thing to local government.',
      },
    ],
  },
  'how-budgets-are-decided': {
    sections: [
      {
        heading: 'Where the money comes from',
        body: 'Town Councils collect Service & Conservancy Charges (S&CC) from residents, topped up by government grants, to maintain estates. National programmes — including youth schemes — are funded by the national Budget delivered in Parliament each year.',
      },
      {
        heading: 'The budget calendar',
        body: 'The national Budget Statement is delivered in Parliament (usually February) and debated openly over days. Town Councils must publish audited annual financial statements. Youth money flows through named schemes such as the SG Youth Action Plan and the Youth Action Challenge — funding you can look for by name.',
      },
      {
        heading: 'Reading a budget without being an accountant',
        body: 'You still only need three numbers per project: allocated (what was promised), spent (what has been used), and the gap between them. Town Council reports and data.gov.sg let you compare them. That is what the project dashboard under Propose teaches you to see.',
      },
    ],
    takeaway:
      'A budget is a plan written in numbers. If you can compare “allocated” with “spent,” you can hold a project accountable.',
    quiz: [
      {
        q: 'What do Town Councils collect from residents to maintain HDB estates?',
        options: [
          'Service & Conservancy Charges (S&CC)',
          'Income tax',
          'Nothing — estates are free to run',
          'Import duties',
        ],
        answer: 0,
        explain:
          'S&CC funds the cleaning, lift maintenance, and landscaping a Town Council is responsible for — and its accounts are audited and published.',
      },
      {
        q: 'A project is 90% through its timeline but has only spent 20% of its budget. What does that suggest?',
        options: [
          'It deserves a public question — delivery may be behind the plan',
          'Nothing — budgets never matter',
          'The project is automatically corrupt',
          'The project finished early',
        ],
        answer: 0,
        explain:
          'A big gap between timeline and spending is not proof of wrongdoing — it is exactly the kind of evidence-based question a resident is entitled to ask.',
      },
    ],
  },
  'concern-complaint-proposal': {
    sections: [
      {
        heading: 'A concern reports a condition',
        body: 'A faulty lift, a dark walkway, an overflowing bin. A concern says: “here is a specific thing, at a specific place, that needs fixing.” In Singapore it goes through the OneService app (which routes across agencies), the Town Council, or your estate office — and its power is in the photo, the location, and the clear description.',
      },
      {
        heading: 'A complaint challenges a decision or conduct',
        body: 'A complaint is formal: it says a rule was broken or a service failed its standard. In Singapore that means formal feedback to the responsible agency or statutory board, or the national feedback unit REACH. It deserves a written reply. Use it precisely — it is the strongest channel and the slowest.',
      },
      {
        heading: 'A proposal offers a change',
        body: 'A proposal says: “here is something we should do that we are not doing.” It goes to a body that can decide: grassroots channels, the Youth Action Challenge, or your MP at a Meet-the-People Session — not to a maintenance crew. This is the channel the Propose tab builds you toward.',
      },
    ],
    takeaway:
      'Match the message to the channel: conditions → concern, conduct → complaint, change → proposal. CommunityPulse routes each one differently.',
    quiz: [
      {
        q: '“The void deck walkway has no working lights after dark, so nobody uses it” — which channel fits best first?',
        options: [
          'A concern via OneService (report the condition), then a proposal if new works are needed',
          'A formal complaint to a minister',
          'A national referendum',
          'Nothing can be done',
        ],
        answer: 0,
        explain:
          'It is a specific, fixable condition — a concern. If the fix needs new works or budget, it graduates into a proposal.',
      },
      {
        q: 'Which channel goes to a body that decides, rather than a maintenance crew?',
        options: ['A proposal', 'A concern', 'A lost-and-found notice', 'A complaint hotline'],
        answer: 0,
        explain:
          'Proposals ask for new action and new budget — decisions, not repairs — so they route to a body that deliberates.',
      },
    ],
  },
  'how-consultations-work': {
    sections: [
      {
        heading: 'Consultations are structured, not favours',
        body: 'REACH is Singapore’s national feedback unit; agencies run public consultation exercises on government portals; grassroots dialogues and national engagements like Forward Singapore invite residents to shape policy. These are designed moments to be heard — if you show up prepared.',
      },
      {
        heading: 'The difference between attending and participating',
        body: 'Most attendees listen. Participants come with one specific, prepared point: a question about one project, one budget line, one scheme. Officials remember the resident who asked “the upgrading works were budgeted at $2 million — how much has been spent?” far longer than a general grumble.',
      },
      {
        heading: 'Follow-up is the real consultation',
        body: 'Consultation summaries and Town Council reports are published. After the session, the question becomes: did what was said happen? Tracking one commitment from one engagement teaches you more about governance than a semester of theory.',
      },
    ],
    takeaway:
      'Come with one prepared, specific question — and follow up on one commitment. That is participation, and anyone can do it.',
    quiz: [
      {
        q: 'What makes a consultation contribution effective?',
        options: [
          'One specific, prepared point about a concrete project or budget line',
          'Speaking the longest',
          'Criticizing everything on the agenda',
          'Attending silently',
        ],
        answer: 0,
        explain: 'Specific and verifiable beats loud and general. One project, one number, one question.',
      },
    ],
  },
  'reading-a-project': {
    sections: [
      {
        heading: 'The four fields that matter',
        body: 'Every public project can be summarized in four fields: what it costs (budget), when it happens (timeline), who it serves (beneficiaries), and how you can check (evidence — photos, documents, a source link). If any field is missing, that absence is itself information.',
      },
      {
        heading: 'Before, during, after',
        body: 'Photos dated before, during, and after a project are the cheapest accountability technology ever invented. An upgraded playground with no “before” photo is a claim; with one, it is a record. CommunityPulse asks every posted project for all three.',
      },
      {
        heading: 'The source link habit',
        body: 'Trust is not asking people to believe — it is giving them the way to verify. In Singapore the trail is open: Town Council annual financial reports, open datasets on data.gov.sg, and tenders on the GeBIZ procurement portal. Every card on the project dashboard carries that link. Verifying one makes you a different kind of citizen than repeating one rumour.',
      },
    ],
    takeaway:
      'Budget, timeline, beneficiaries, evidence. Four fields. If you can read them, no project is opaque to you.',
    quiz: [
      {
        q: 'Where would you verify a public project’s paper trail in Singapore?',
        options: [
          'Town Council reports, data.gov.sg, or the GeBIZ tender portal — via the source link',
          'A rumour in a chat group',
          'There is no way to check',
          'Only a lawyer can access it',
        ],
        answer: 0,
        explain:
          'The records are public — the habit CommunityPulse teaches is following the link before repeating the claim.',
      },
      {
        q: 'Which set of photos turns a project claim into a record?',
        options: [
          'Before, during, and after',
          'Only a poster of the launch event',
          'A photo of the minister',
          'No photos are ever needed',
        ],
        answer: 0,
        explain:
          'The three-photo sequence is simple, cheap, and hard to fake retroactively — accountability anyone can practice.',
      },
    ],
  },
  'participatory-budgeting-eu-asia': {
    sections: [
      {
        heading: 'The same idea, several directions',
        body: 'Participatory budgeting means citizens directly decide part of a public budget. Paris runs one of the world’s largest (~€100M a year). Singapore has piloted participatory budgeting through CDCs and youth schemes like the Youth Action Challenge, where young people design and pitch projects for funding. The Philippines legislates it: an elected youth council (the SK) owns 10% of every local community budget.',
      },
      {
        heading: 'What each model teaches the other',
        body: 'Europe teaches process at scale; the Philippines teaches youth ownership; Singapore teaches disciplined delivery and digital government — projects that actually get built and measured. A young person fluent in all three can improve any one of them.',
      },
      {
        heading: 'Your move',
        body: 'Open the Exchange tab and compare how communities across Asia and Europe run youth consultation. Then ask the question this whole app is built on: which parts would work where you live — and what is stopping you from proposing them?',
      },
    ],
    takeaway:
      'Europe scales process, the Philippines legislates ownership, Singapore delivers and measures. Fluency in all three makes you dangerous — in the best way.',
    quiz: [
      {
        q: 'What does the Philippine SK model contribute that classic participatory budgeting does not?',
        options: [
          'Elected youth who own and answer for a legally reserved budget',
          'Larger total budgets than any city',
          'A mobile app',
          'Nothing — they are identical',
        ],
        answer: 0,
        explain:
          'PB lets citizens vote on money; the SK makes young people accountable officeholders of money. Ownership is the distinctive part.',
      },
      {
        q: 'Roughly how much does Paris allocate to participatory budgeting each year?',
        options: ['Around €100 million', '€10,000', 'Nothing', 'Its entire city budget'],
        answer: 0,
        explain:
          'Paris’s Budget Participatif is one of the largest in the world — proof the mechanism works at big-city scale.',
      },
    ],
  },
}
