// Two extra modules on the summer school's digital-literacy theme, taught
// per country: AI regulation, and digitalization of government. Each lesson
// carries all three tracks inline (ph, sg, ba).

export const lessonsExtra = [
  {
    id: 'ai-regulation',
    order: 7,
    title: 'AI, rules, and your rights',
    minutes: 4,
    summary:
      'How your country is starting to govern artificial intelligence — and why a young citizen should care.',
    variants: {
      ph: {
        sections: [
          {
            heading: 'Why AI is a governance question',
            body: 'AI already decides things about you — which posts you see, whether a loan or a scholarship gets flagged, how a chatbot answers a government query. When a public office uses AI, the same questions you learned to ask about a budget apply: who is accountable, how can you verify it, and where do you appeal.',
          },
          {
            heading: 'Where the Philippines stands',
            body: 'The Philippines does not yet have a dedicated AI law, but the Data Privacy Act of 2012 (RA 10173) already governs how your personal data can be used — including by AI systems — and the National AI Strategy (led by the DTI) sets direction. That gap is exactly where informed youth can push for guardrails.',
          },
          {
            heading: 'Your move',
            body: 'When a local office rolls out an AI tool (a chatbot, a CCTV analytics system), ask the four accountability questions in public: what data does it use, who audited it, what happens when it is wrong, and how do I opt out or appeal. Transparency you can demand is the first regulation.',
          },
        ],
        takeaway:
          'AI in public services is a transparency-and-accountability problem — the same civic muscles you built in Track and Propose apply directly.',
        quiz: [
          {
            q: 'Which existing Philippine law already governs how AI systems may use your personal data?',
            options: [
              'The Data Privacy Act of 2012 (RA 10173)',
              'There is no relevant law at all',
              'The Revised Penal Code only',
              'A UN treaty that overrides local law',
            ],
            answer: 0,
            explain:
              'Even without a dedicated AI statute, data-protection law already constrains AI that processes personal data — a real lever citizens can use.',
          },
          {
            q: 'A public office deploys an AI decision tool. What is the most useful first question to ask?',
            options: [
              'What data does it use, who audited it, and how do I appeal a wrong result?',
              'Nothing — AI is always neutral',
              'Can it be banned worldwide?',
              'Who invented AI?',
            ],
            answer: 0,
            explain:
              'Accountability questions — data, audit, redress — are how citizens hold automated decisions to the same standard as human ones.',
          },
        ],
      },
      sg: {
        sections: [
          {
            heading: 'Why AI is a governance question',
            body: 'Singapore uses AI across public services — from planning to service chatbots. When the state automates a decision, the citizen’s questions are the same as for any public action: who is accountable, how was it tested, and where do you appeal an error.',
          },
          {
            heading: 'Where Singapore stands',
            body: 'Singapore leads the region on AI governance frameworks: the Model AI Governance Framework and the AI Verify testing toolkit (from IMDA and the PDPC) set out how organisations should deploy AI responsibly, alongside the Personal Data Protection Act (PDPA). These are guidance-and-testing tools, not a single ban — a distinctive, delivery-focused approach.',
          },
          {
            heading: 'Your move',
            body: 'Learn the four questions — data, testing, redress, opt-out — and ask them of any AI a public body uses. In a country that publishes governance frameworks, a citizen who can read them is a citizen who can hold them to account.',
          },
        ],
        takeaway:
          'Singapore governs AI through frameworks and testing rather than a single law — knowing those tools is how a young citizen participates.',
        quiz: [
          {
            q: 'Which Singapore tools set out responsible-AI practice?',
            options: [
              'The Model AI Governance Framework and AI Verify (IMDA / PDPC)',
              'There is no guidance in Singapore',
              'A worldwide AI ban',
              'The Highway Code',
            ],
            answer: 0,
            explain:
              'Singapore’s approach is framework-and-testing led — published, auditable guidance rather than a single prohibition.',
          },
          {
            q: 'A public body deploys an AI decision tool. What is the most useful first question?',
            options: [
              'What data does it use, how was it tested, and how do I appeal a wrong result?',
              'Nothing — AI is always neutral',
              'Who invented AI?',
              'Can it be banned worldwide?',
            ],
            answer: 0,
            explain:
              'Data, testing, and redress are the accountability questions that keep automated decisions answerable.',
          },
        ],
      },
      ba: {
        sections: [
          {
            heading: 'Why AI is a governance question',
            body: 'When a public office automates a decision — benefits, flags, chatbots — the citizen’s questions are unchanged: who is accountable, how was it checked, and where do you appeal. AI does not remove accountability; it moves it into code.',
          },
          {
            heading: 'Where Bosnia & Herzegovina stands',
            body: 'BiH does not yet have a dedicated AI law, but the Law on Personal Data Protection already governs automated processing of your data, and as an EU candidate country, BiH is expected to align over time with the EU AI Act — the world’s first comprehensive AI law, which classifies AI by risk. Knowing that direction is a head start.',
          },
          {
            heading: 'Your move',
            body: 'When an institution rolls out an AI system, ask in public: what data does it use, who audited it, what happens when it errs, and how do I appeal. Demanding transparency is the first, citizen-led form of regulation.',
          },
        ],
        takeaway:
          'BiH’s AI future runs through data-protection law today and EU AI Act alignment tomorrow — a young citizen who tracks both can shape the guardrails.',
        quiz: [
          {
            q: 'What comprehensive AI law is BiH, as an EU candidate, expected to align with over time?',
            options: [
              'The EU AI Act — the first comprehensive, risk-based AI law',
              'There is no such law anywhere',
              'A ban on all computers',
              'The Aarhus Convention',
            ],
            answer: 0,
            explain:
              'The EU AI Act classifies AI systems by risk; EU-accession alignment makes it directly relevant to BiH’s future rules.',
          },
          {
            q: 'A public body deploys an AI decision tool. What is the most useful first question?',
            options: [
              'What data does it use, who audited it, and how do I appeal a wrong result?',
              'Nothing — AI is always neutral',
              'Who invented AI?',
              'Can it be banned worldwide?',
            ],
            answer: 0,
            explain:
              'Data, audit, and redress are how citizens keep automated public decisions accountable.',
          },
        ],
      },
    },
  },
  {
    id: 'digital-government',
    order: 8,
    title: 'Government goes digital',
    minutes: 4,
    summary:
      'Digital public services can widen access — or widen the gap. How your country is digitalizing, and how to keep it inclusive.',
    variants: {
      ph: {
        sections: [
          {
            heading: 'The promise and the trap',
            body: 'Digitalizing government — e-services, digital IDs, online payments — can cut queues and corruption. But if it assumes everyone has a smartphone, stable data, and the skills to use them, it can quietly lock out the very people public services exist for.',
          },
          {
            heading: 'Where the Philippines stands',
            body: 'The Philippines is rolling out the national ID (PhilSys), the eGov PH super-app, and the Ease of Doing Business Act’s push for online services. The opportunity — and the risk — is real: youth who are digitally fluent can help bridge others across the gap instead of leaving them behind.',
          },
          {
            heading: 'Your move',
            body: 'When a service goes digital, ask the inclusion question: what is the offline fallback, and who helps those who can’t use the app? Proposing a digital-help desk or a youth-run assist program is exactly the kind of idea the Propose tab is built for.',
          },
        ],
        takeaway:
          'Digital government only counts as progress if no one is locked out — inclusion is the measure, and youth are the bridge.',
        quiz: [
          {
            q: 'What is the national digital identity system of the Philippines?',
            options: ['PhilSys (the Philippine Identification System)', 'MyKad', 'Aadhaar', 'eIDAS'],
            answer: 0,
            explain:
              'PhilSys is the foundational digital ID; how inclusively it is rolled out determines whether it widens or narrows access.',
          },
          {
            q: 'A public service moves fully online. What is the key inclusion question?',
            options: [
              'What is the offline fallback, and who helps those who can’t use the app?',
              'How fast is the server?',
              'What color is the logo?',
              'Is it available abroad?',
            ],
            answer: 0,
            explain:
              'Without an offline path and human help, digitalization can exclude the people public services most need to reach.',
          },
        ],
      },
      sg: {
        sections: [
          {
            heading: 'The promise and the trap',
            body: 'Singapore is among the world’s most digitally advanced governments — but even here, the goal is that digital services widen access rather than leave any resident behind. Speed and convenience are not enough if an elderly resident cannot complete a task alone.',
          },
          {
            heading: 'Where Singapore stands',
            body: 'Singapore runs Singpass (national digital identity), the LifeSG app for citizen services, and a Smart Nation strategy. It pairs these with digital-inclusion programmes — SG Digital Office ambassadors help seniors and small businesses get online. Delivery plus inclusion is the model.',
          },
          {
            heading: 'Your move',
            body: 'Ask the inclusion question of any new digital service: what is the assisted or offline path, and who is left out? Youth can volunteer as digital ambassadors — or propose a new assist scheme through the channels you learned in Propose.',
          },
        ],
        takeaway:
          'Even the most digital government measures success by who is included, not just how fast the app is — and youth are natural digital ambassadors.',
        quiz: [
          {
            q: 'What is Singapore’s national digital identity system?',
            options: ['Singpass', 'PhilSys', 'Aadhaar', 'eIDAS'],
            answer: 0,
            explain:
              'Singpass anchors access to hundreds of digital services; inclusion programmes exist so the less digitally confident are not left behind.',
          },
          {
            q: 'A public service moves fully online. What is the key inclusion question?',
            options: [
              'What is the assisted or offline path, and who is left out?',
              'How fast is the server?',
              'What color is the logo?',
              'Is it available abroad?',
            ],
            answer: 0,
            explain:
              'Inclusion — an assisted path and attention to who is excluded — is what turns digitalization into genuine access.',
          },
        ],
      },
      ba: {
        sections: [
          {
            heading: 'The promise and the trap',
            body: 'Digitalizing government — e-services, e-IDs, online registries — can cut queues, cost, and corruption. But if it assumes universal connectivity and skills, it can widen the very gaps it was meant to close, especially in smaller municipalities.',
          },
          {
            heading: 'Where Bosnia & Herzegovina stands',
            body: 'BiH is advancing e-government unevenly across its entities and cantons, supported by EU accession requirements and donor programmes (UNDP, EU) for digital public administration. Fragmented systems make interoperability the hard part — and make digitally literate youth genuinely useful to their communities.',
          },
          {
            heading: 'Your move',
            body: 'When a municipality digitalizes a service, ask: what is the offline fallback, and who helps residents without the skills or connection? A youth-run digital-help initiative is a concrete, fundable proposal — exactly what the Propose tab structures.',
          },
        ],
        takeaway:
          'In BiH, digital government’s challenge is inclusion and interoperability — and digitally fluent youth are the bridge across both.',
        quiz: [
          {
            q: 'What is a major driver of e-government reform in Bosnia & Herzegovina?',
            options: [
              'EU accession requirements and donor-supported digital-administration programmes',
              'There is no digital reform at all',
              'A single nationwide super-app already used by everyone',
              'A ban on paper',
            ],
            answer: 0,
            explain:
              'EU alignment and donor programmes push digital public administration forward — though fragmentation across entities makes interoperability the challenge.',
          },
          {
            q: 'A municipal service moves fully online. What is the key inclusion question?',
            options: [
              'What is the offline fallback, and who helps those without the skills or connection?',
              'How fast is the server?',
              'What color is the logo?',
              'Is it available abroad?',
            ],
            answer: 0,
            explain:
              'Without an offline path and human help, digitalization can exclude the residents public services most need to reach.',
          },
        ],
      },
    },
  },
]
