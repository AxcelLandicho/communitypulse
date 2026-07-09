// Learn module — plain-language micro-lessons with country tracks.
// The same six-lesson journey is taught through a chosen country's own
// institutions: the Philippines / Singapore (Asia) or Bosnia & Herzegovina
// (Europe). Each variant: 3 short sections, a takeaway, and a checkpoint quiz.
import { lessonsSG } from './lessonsSG.js'
import { lessonsExtra } from './lessonsExtra.js'

export const countries = [
  { id: 'ph', label: 'Philippines', region: 'Asia', flag: '🇵🇭' },
  { id: 'sg', label: 'Singapore', region: 'Asia', flag: '🇸🇬' },
  { id: 'ba', label: 'Bosnia & Herzegovina', region: 'Europe', flag: '🇧🇦' },
]

export const lessons = [
  {
    id: 'how-local-gov-works',
    order: 1,
    title: 'How your local government actually works',
    minutes: 3,
    summary:
      'Who does what at the most local level of government — and where a young person fits in.',
    variants: {
      ph: {
        sections: [
          {
            heading: 'The smallest unit is the most powerful one for you',
            body: 'In the Philippines, the local community (the barangay) is the smallest unit of government — the one closest to your street. National politics is loud, but the decisions that change your daily life (the basketball court, the streetlight, the youth program) are made here.',
          },
          {
            heading: 'Who sits at the table',
            body: 'A local community is run by a community captain and a council of Kagawads, each handling a committee: health, education, sports, peace and order. The Sangguniang Kabataan (SK) is the youth council — elected officials aged 18–24 with their own budget, guaranteed by law.',
          },
          {
            heading: 'Where you come in',
            body: 'Every one of these bodies is required to hold assemblies and consultations that are open to residents — including you. Most decisions that feel “closed” were made in a meeting anyone could have attended. Knowing the calendar is half the power.',
          },
        ],
        takeaway:
          'Local government is small enough that one prepared young person can be heard. Learn the structure and you know exactly whose door to knock on.',
        quiz: [
          {
            q: 'Which body is specifically reserved for youth-led governance in the Philippines?',
            options: [
              'Sangguniang Kabataan (SK)',
              'The provincial board',
              'The community watch',
              'The national youth commission only',
            ],
            answer: 0,
            explain:
              'The SK is an elected youth council (ages 18–24) with its own mandate and its own budget — the model CommunityPulse is built on.',
          },
          {
            q: 'The decisions that most affect daily life in your neighborhood are usually made at…',
            options: [
              'The local community or municipal level',
              'The national congress',
              'International summits',
              'The supreme court',
            ],
            answer: 0,
            explain:
              'Streetlights, courts, youth programs, drainage — these are local decisions, made in meetings that residents can attend.',
          },
        ],
      },
      ba: {
        sections: [
          {
            heading: 'The smallest unit is the most powerful one for you',
            body: 'In Bosnia & Herzegovina, daily life is governed by the municipality (općina/opština) — and below it, the mjesna zajednica, the neighborhood-level local community with its own elected board. Entity and state politics dominate the news, but the playground, the road, and the youth program are decided at municipal level.',
          },
          {
            heading: 'Who sits at the table',
            body: 'A municipality is run by a directly elected mayor (načelnik) and a municipal council (općinsko vijeće / skupština opštine) with standing committees. Youth have a legal foothold too: youth laws in both entities require municipalities to plan and fund youth policy, and recognized youth councils (vijeće mladih) speak for young people to the council.',
          },
          {
            heading: 'Where you come in',
            body: 'Residents have formal tools: the zbor građana (citizens’ assembly) of a local community, citizens’ initiatives with signatures, and public hearings before big decisions. Most decisions that feel “closed” had a public step someone could have used. Knowing the calendar is half the power.',
          },
        ],
        takeaway:
          'The municipality and your mjesna zajednica are small enough that one prepared young person can be heard. Learn the structure and you know whose door to knock on.',
        quiz: [
          {
            q: 'What is the neighborhood-level body of local self-government in Bosnia & Herzegovina called?',
            options: [
              'Mjesna zajednica',
              'The cantonal assembly',
              'The presidency',
              'The constitutional court',
            ],
            answer: 0,
            explain:
              'The mjesna zajednica is the local community within a municipality — the closest formal structure to your street.',
          },
          {
            q: 'The decisions that most affect daily life in your neighborhood are usually made at…',
            options: [
              'The municipal level',
              'The state parliament',
              'International summits',
              'The constitutional court',
            ],
            answer: 0,
            explain:
              'Roads, playgrounds, youth programs, utilities — these are municipal decisions, made in sessions with public steps.',
          },
        ],
      },
    },
  },
  {
    id: 'how-budgets-are-decided',
    order: 2,
    title: 'How local budgets are decided',
    minutes: 4,
    summary:
      'Where the money comes from, who divides it, and the calendar moments where citizens can weigh in.',
    variants: {
      ph: {
        sections: [
          {
            heading: 'Where the money comes from',
            body: 'A local community receives a yearly share of national taxes (the National Tax Allotment) plus local fees. The key fact: the budget is a fixed pot, decided once a year, in a process with public steps.',
          },
          {
            heading: 'The budget calendar',
            body: 'Budgets are drafted by the executive (captain or mayor), reviewed by the council, and approved before the fiscal year starts. In the Philippines, 10% of the local community budget is reserved for the SK — youth money, by law.',
          },
          {
            heading: 'Reading a budget without being an accountant',
            body: 'You only need three numbers per project: allocated (what was promised), spent (what has been used), and the gap between them. A project 90% through its timeline but 20% through its budget is a question worth asking in public. That is what the project dashboard under Propose teaches you to see.',
          },
        ],
        takeaway:
          'A budget is a plan written in numbers. If you can compare “allocated” with “spent,” you can hold a project accountable.',
        quiz: [
          {
            q: 'What share of a Philippine local community budget is reserved for the youth council (SK) by law?',
            options: ['10%', '1%', '50%', 'None — youth have no budget'],
            answer: 0,
            explain:
              'The SK receives 10% of the general fund — real public money that young officials plan and spend.',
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
              'A big gap between timeline and spending is not proof of wrongdoing — it is exactly the kind of evidence-based question citizens are entitled to ask.',
          },
        ],
      },
      ba: {
        sections: [
          {
            heading: 'Where the money comes from',
            body: 'A municipality in Bosnia & Herzegovina runs on its share of indirect taxes (VAT revenue distributed downward), plus property tax, local fees, and grants. The key fact: the budget is a fixed pot, adopted once a year by the municipal council, in a process with public steps.',
          },
          {
            heading: 'The budget calendar',
            body: 'The mayor’s office drafts the budget in autumn; a javna rasprava (public hearing) must be held before the council adopts it, usually by December. Youth money has a legal hook too: entity youth laws oblige municipalities to fund youth strategies and programs — a line you can look for by name in the draft.',
          },
          {
            heading: 'Reading a budget without being an accountant',
            body: 'You only need three numbers per project: allocated (what was promised), spent (what has been used), and the gap between them. A project 90% through its timeline but 20% through its budget is a question worth asking at the javna rasprava. That is what the project dashboard under Propose teaches you to see.',
          },
        ],
        takeaway:
          'A budget is a plan written in numbers. If you can compare “allocated” with “spent,” you can hold a project accountable.',
        quiz: [
          {
            q: 'What must happen before a municipal council in BiH adopts the yearly budget?',
            options: [
              'A javna rasprava — a public hearing open to residents',
              'A national referendum',
              'Approval by the EU',
              'Nothing — it is adopted in private',
            ],
            answer: 0,
            explain:
              'The public hearing is the legal moment where any resident — including a prepared young one — can question a budget line on the record.',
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
              'A big gap between timeline and spending is not proof of wrongdoing — it is exactly the kind of evidence-based question citizens are entitled to ask.',
          },
        ],
      },
    },
  },
  {
    id: 'concern-complaint-proposal',
    order: 3,
    title: 'Concern, complaint, or proposal?',
    minutes: 3,
    summary:
      'Three different channels, three different results. Using the right one is the difference between being heard and being filed away.',
    variants: {
      ph: {
        sections: [
          {
            heading: 'A concern reports a condition',
            body: 'A broken streetlight, a flooded street, an unsafe corner. A concern says: “here is a specific thing, at a specific place, that needs fixing.” It travels through an operations pipeline — Submitted, Under Review, In Progress, Resolved — and its power is in the photo, the location, and the clear description.',
          },
          {
            heading: 'A complaint challenges a decision or conduct',
            body: 'A complaint is formal: it says a rule was broken or a service failed its standard, and it names who is responsible. It deserves a written response and follows a legal or administrative procedure. Use it sparingly and precisely — it is the strongest channel and the slowest one.',
          },
          {
            heading: 'A proposal offers a change',
            body: 'A proposal says: “here is something we should do that we are not doing.” It needs a problem, beneficiaries, a solution, and a resource estimate. It goes to a deliberative body — the council, the SK, or a participatory budget — not to a repair crew. This is the channel the Propose tab builds you toward.',
          },
        ],
        takeaway:
          'Match the message to the channel: conditions → concern, conduct → complaint, change → proposal. CommunityPulse routes each one differently.',
        quiz: [
          {
            q: '“The village basketball court has no lighting after 6pm, so nobody can use it” — which channel fits best first?',
            options: [
              'A concern (report the condition), possibly followed by a proposal for lighting',
              'A formal complaint against the captain',
              'A national petition',
              'Nothing can be done',
            ],
            answer: 0,
            explain:
              'It is a specific, fixable condition — a concern. If the fix needs new budget (solar lights), it graduates into a proposal.',
          },
          {
            q: 'Which channel goes to a deliberative body like the council rather than a repair crew?',
            options: ['A proposal', 'A concern', 'A lost-and-found notice', 'A complaint hotline'],
            answer: 0,
            explain:
              'Proposals ask for new action and new budget — decisions, not repairs — so they route to the body that deliberates and votes.',
          },
        ],
      },
      ba: {
        sections: [
          {
            heading: 'A concern reports a condition',
            body: 'A broken streetlight, an illegal dump, a dangerous crossing. A concern says: “here is a specific thing, at a specific place, that needs fixing.” In BiH it goes to the mjesna zajednica board, the municipal service desk, or the utility company — and its power is in the photo, the location, and the clear description.',
          },
          {
            heading: 'A complaint challenges a decision or conduct',
            body: 'A complaint is formal: it says a rule was broken or a service failed its standard. In BiH that means the municipal inspection services, or — for rights violations by institutions — the Institution of the Human Rights Ombudsman. It deserves a written response. Use it sparingly and precisely — it is the strongest channel and the slowest one.',
          },
          {
            heading: 'A proposal offers a change',
            body: 'A proposal says: “here is something we should do that we are not doing.” It goes to a deliberative body: the municipal council — via a councilor, the youth council (vijeće mladih), or a citizens’ initiative with signatures — not to a repair crew. This is the channel the Propose tab builds you toward.',
          },
        ],
        takeaway:
          'Match the message to the channel: conditions → concern, conduct → complaint, change → proposal. CommunityPulse routes each one differently.',
        quiz: [
          {
            q: '“The park behind our school has no lighting after dark, so nobody uses it” — which channel fits best first?',
            options: [
              'A concern (report the condition), possibly followed by a proposal for lighting',
              'A formal complaint to the ombudsman',
              'A referendum',
              'Nothing can be done',
            ],
            answer: 0,
            explain:
              'It is a specific, fixable condition — a concern. If the fix needs new budget, it graduates into a proposal to the council.',
          },
          {
            q: 'Which channel goes to a deliberative body like the municipal council rather than a repair crew?',
            options: ['A proposal', 'A concern', 'A lost-and-found notice', 'A complaint hotline'],
            answer: 0,
            explain:
              'Proposals ask for new action and new budget — decisions, not repairs — so they route to the body that deliberates and votes.',
          },
        ],
      },
    },
  },
  {
    id: 'how-consultations-work',
    order: 4,
    title: 'How public consultations work',
    minutes: 3,
    summary:
      'Assemblies, hearings, and comment periods — what they are for and how to show up prepared.',
    variants: {
      ph: {
        sections: [
          {
            heading: 'Consultations are required, not optional favors',
            body: 'Community assemblies must be held regularly and are open to all residents. Budget hearings and development council meetings are the same idea: the law forces a moment where officials must listen before deciding.',
          },
          {
            heading: 'The difference between attending and participating',
            body: 'Most attendees listen. Participants come with one specific, prepared point: a question about one project, one budget line, one proposal. Officials remember the resident who asked “the drainage project was allocated ₱850,000 — how much has been spent?” far longer than a general complaint.',
          },
          {
            heading: 'Follow-up is the real consultation',
            body: 'Minutes are public documents. After the meeting, the question becomes: did what was said happen? Tracking one commitment from one meeting teaches you more about governance than a semester of theory.',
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
      ba: {
        sections: [
          {
            heading: 'Consultations are required, not optional favors',
            body: 'The zbor građana (citizens’ assembly) of a mjesna zajednica, the javna rasprava before budgets and spatial plans, comment periods on draft decisions — these are legal moments where officials must listen before deciding, not favors they grant.',
          },
          {
            heading: 'The difference between attending and participating',
            body: 'Most attendees listen. Participants come with one specific, prepared point: a question about one project, one budget line, one proposal. Officials remember the resident who asked “the road reconstruction was allocated 150,000 KM — how much has been spent?” far longer than a general complaint.',
          },
          {
            heading: 'Follow-up is the real consultation',
            body: 'The zapisnik (minutes) is a public document. After the meeting, the question becomes: did what was said happen? Tracking one commitment from one meeting teaches you more about governance than a semester of theory.',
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
    },
  },
  {
    id: 'reading-a-project',
    order: 5,
    title: 'How to read a public project',
    minutes: 4,
    summary:
      'Budget, timeline, beneficiaries, evidence — the four things every legitimate project must show you.',
    variants: {
      ph: {
        sections: [
          {
            heading: 'The four fields that matter',
            body: 'Every public project can be summarized in four fields: what it costs (budget), when it happens (timeline), who it serves (beneficiaries), and how you can check (evidence — photos, documents, a source link). If any field is missing, that absence is itself information.',
          },
          {
            heading: 'Before, during, after',
            body: 'Photos dated before, during, and after a project are the cheapest accountability technology ever invented. A resurfaced road with no “before” photo is a claim; with one, it is a record. CommunityPulse asks every posted project for all three.',
          },
          {
            heading: 'The source link habit',
            body: 'Trust is not asking people to believe — it is giving them the way to verify. Every card on the project dashboard carries a link to its source: the appropriation ordinance, the SK resolution, the council minutes. Verifying one link makes you a different kind of citizen than repeating one rumor.',
          },
        ],
        takeaway:
          'Budget, timeline, beneficiaries, evidence. Four fields. If you can read them, no project is opaque to you.',
        quiz: [
          {
            q: 'Why does every project in CommunityPulse carry a source link?',
            options: [
              'So any user can verify the claim themselves instead of taking it on trust',
              'For decoration',
              'To make pages load slower',
              'Only officials can open it',
            ],
            answer: 0,
            explain: 'Provenance delivered as a link: verification is the habit the app is designed to teach.',
          },
          {
            q: 'Which set of photos turns a project claim into a record?',
            options: [
              'Before, during, and after',
              'Only a poster of the groundbreaking',
              'A photo of the mayor',
              'No photos are ever needed',
            ],
            answer: 0,
            explain:
              'The three-photo sequence is simple, cheap, and hard to fake retroactively — accountability anyone can practice.',
          },
        ],
      },
      ba: {
        sections: [
          {
            heading: 'The four fields that matter',
            body: 'Every public project can be summarized in four fields: what it costs (budget), when it happens (timeline), who it serves (beneficiaries), and how you can check (evidence — photos, documents, a source link). If any field is missing, that absence is itself information.',
          },
          {
            heading: 'Before, during, after',
            body: 'Photos dated before, during, and after a project are the cheapest accountability technology ever invented. A repaved street with no “before” photo is a claim; with one, it is a record. CommunityPulse asks every posted project for all three.',
          },
          {
            heading: 'The source link habit',
            body: 'Trust is not asking people to believe — it is giving them the way to verify. In BiH the trail exists: council decisions in the službeni glasnik (official gazette), tenders on the public procurement portal, budgets on the municipal website. Every card on the project dashboard carries that link. Verifying one makes you a different kind of citizen than repeating one rumor.',
          },
        ],
        takeaway:
          'Budget, timeline, beneficiaries, evidence. Four fields. If you can read them, no project is opaque to you.',
        quiz: [
          {
            q: 'Where would you verify a municipal project’s paper trail in BiH?',
            options: [
              'The official gazette, the procurement portal, or the municipal budget — via the source link',
              'A rumor in a group chat',
              'There is no way to check',
              'Only a lawyer can access it',
            ],
            answer: 0,
            explain:
              'The documents are public — the habit CommunityPulse teaches is following the link before repeating the claim.',
          },
          {
            q: 'Which set of photos turns a project claim into a record?',
            options: [
              'Before, during, and after',
              'Only a poster of the opening ceremony',
              'A photo of the mayor',
              'No photos are ever needed',
            ],
            answer: 0,
            explain:
              'The three-photo sequence is simple, cheap, and hard to fake retroactively — accountability anyone can practice.',
          },
        ],
      },
    },
  },
  {
    id: 'participatory-budgeting-eu-asia',
    order: 6,
    title: 'Participatory budgeting: Europe & Asia, side by side',
    minutes: 4,
    summary:
      'Paris lets residents allocate €100M a year. The Philippine SK gives youth 10% by law. Two answers to the same question.',
    variants: {
      ph: {
        sections: [
          {
            heading: 'The same idea, two directions',
            body: 'Participatory budgeting means citizens directly decide part of a public budget. Paris runs one of the world’s largest — residents propose and vote on projects worth around €100 million a year. The Philippines took a different route: an elected youth council (the SK) that owns 10% of every local community budget.',
          },
          {
            heading: 'What each model teaches the other',
            body: 'The European model teaches process at scale: open calls, public deliberation, transparent voting. The Philippine model teaches ownership: young people don’t just vote on a budget — they hold office, sign documents, and answer for the money. A youth exchange between the two is two halves of one curriculum.',
          },
          {
            heading: 'Your move',
            body: 'Open the Exchange tab and compare how a Philippine community and a European municipality each run youth consultation. Then ask the question this whole app is built on: which parts would work in your community — and what is stopping you from proposing them?',
          },
        ],
        takeaway:
          'Europe scales citizen process; the Philippines legislates youth ownership. A young person fluent in both models can improve either one.',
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
      ba: {
        sections: [
          {
            heading: 'The same idea, two directions',
            body: 'Participatory budgeting means citizens directly decide part of a public budget. Paris runs one of the world’s largest (~€100M a year); several BiH municipalities have piloted smaller versions where residents vote on neighborhood projects. The Philippines took a third route: an elected youth council (the SK) that owns 10% of every local community budget by law.',
          },
          {
            heading: 'What each model teaches the other',
            body: 'The Western European model teaches process at scale: open calls, deliberation, transparent voting. The Philippine model teaches ownership: young people hold office, sign for money, and answer for it. For BiH — where youth trust in institutions is low and emigration is high — both halves matter: visible process and real ownership are what make staying and engaging feel worth it.',
          },
          {
            heading: 'Your move',
            body: 'Open the Exchange tab and compare how a Philippine community and a European municipality each run youth consultation. Then ask the question this whole app is built on: which parts would work in your municipality — and what is stopping you from proposing them at the next javna rasprava?',
          },
        ],
        takeaway:
          'Europe scales citizen process; the Philippines legislates youth ownership. A young person fluent in both models can improve either one.',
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
    },
  },
]

// Attach the Singapore variant to each core lesson (kept in its own file for
// readability). Every core lesson has an sg entry.
for (const lesson of lessons) {
  const sg = lessonsSG[lesson.id]
  if (sg) lesson.variants.sg = sg
}

// The extra modules (AI regulation, digital government) already ship all three
// tracks inline, so append them after the SG merge.
lessons.push(...lessonsExtra)

export const learnBadges = [
  {
    id: 'first-steps',
    label: 'First Steps',
    rule: 'Complete your first lesson',
    threshold: 1,
  },
  {
    id: 'budget-reader',
    label: 'Budget Reader',
    rule: 'Complete the budget and project-reading lessons',
    threshold: 3,
  },
  {
    id: 'civic-foundations',
    label: 'Civic Foundations',
    rule: 'Complete every lesson in the track — the countable Learn outcome',
    threshold: lessons.length,
  },
]
