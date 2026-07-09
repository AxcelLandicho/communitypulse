// The "concern vs. proposal vs. complaint" guide — the router between
// Learn, Track, and Propose.

export const channels = [
  {
    id: 'concern',
    label: 'Concern',
    tone: 'info',
    icon: '📍',
    tagline: 'Report a condition',
    definition:
      'A specific thing, at a specific place, that needs fixing: a broken light, a flooded street, an unsafe corner.',
    goesTo: 'The local community/municipal operations side — tracked through the status pipeline.',
    needs: ['A photo', 'A location', 'A category', 'A clear description'],
    inApp: 'Report it in the Track tab and watch it move: Submitted → Under Review → In Progress → Resolved.',
    route: '/track/report',
    routeLabel: 'Report a concern',
    example: '“The streetlight at Rizal corner Mabini has been out for two weeks.”',
  },
  {
    id: 'proposal',
    label: 'Proposal',
    tone: 'violet',
    icon: '💡',
    tagline: 'Offer a change',
    definition:
      'Something your community should do that it is not doing: a program, a facility, a policy. It asks for a decision and a budget.',
    goesTo: 'A deliberative body — the SK, the council, or a participatory budget.',
    needs: ['A problem', 'Who benefits', 'A solution', 'A resource estimate', 'Why prioritize it'],
    inApp: 'Build it step-by-step in the Propose tab — the guided builder structures it for you.',
    route: '/propose/new',
    routeLabel: 'Start a proposal',
    example: '“Convert the unused storage room into a six-workstation digital skills lab.”',
  },
  {
    id: 'complaint',
    label: 'Complaint',
    tone: 'critical',
    icon: '⚖️',
    tagline: 'Challenge conduct or a decision',
    definition:
      'A formal statement that a rule was broken or a service failed its standard — it names responsibility and demands a written answer.',
    goesTo: 'Formal channels: the council in writing, the ombudsman, or administrative bodies.',
    needs: ['The rule or standard involved', 'What happened, with dates', 'Documents or evidence', 'What remedy you seek'],
    inApp:
      'CommunityPulse teaches you when a complaint is the right tool and links the proper offices — formal complaints stay in formal channels by design.',
    route: '/learn/concern-complaint-proposal',
    routeLabel: 'Learn when to use it',
    example: '“The mandated community assembly has not been called this year despite written requests.”',
  },
]
