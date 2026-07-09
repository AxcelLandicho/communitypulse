// Partner organizations proposals can be routed to. Admin-managed and scoped
// by country so a resident only sees bodies relevant to their community (no
// mixed-up cross-country list). `country`: 'ph' | 'sg' | 'ba' | 'all'
// ('all' = cross-region partners shown to everyone).
export const seedPartners = [
  // Philippines
  { id: 'org-sk', name: 'Local Community Council · San Isidro Community', kind: 'Local government', country: 'ph' },
  { id: 'org-skfed', name: 'SK Federation · Municipality of San Rafael', kind: 'Youth government', country: 'ph' },
  { id: 'org-health', name: 'Committee on Health · San Isidro Community', kind: 'Local government', country: 'ph' },
  { id: 'org-education', name: 'Committee on Education · San Isidro Community', kind: 'Local government', country: 'ph' },

  // Singapore
  { id: 'org-cdc', name: 'Community Development Council (partner district)', kind: 'Local government', country: 'sg' },
  { id: 'org-tc', name: 'Town Council · partner estate', kind: 'Local government', country: 'sg' },
  { id: 'org-yac', name: 'Youth Action Challenge panel', kind: 'Youth government', country: 'sg' },

  // Bosnia & Herzegovina
  { id: 'org-tuzla', name: 'Youth Council (Vijeće mladih) · City of Tuzla', kind: 'Youth government', country: 'ba' },
  { id: 'org-opcina', name: 'Municipal Council (Općinsko vijeće) · partner municipality', kind: 'Local government', country: 'ba' },

  // Cross-region
  { id: 'org-ngo', name: 'CivicSpark Youth NGO (Europe–Asia partner)', kind: 'Civil-society partner', country: 'all' },
]
