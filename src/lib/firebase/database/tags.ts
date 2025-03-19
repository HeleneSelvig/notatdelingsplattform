export const tags = [
    'none',
    'Eksamensnotat',
    'Øving',
    'Forelesning',
    'Oppgave',
    'Lab',
    'Prosjekt'
  ] as const;
  
  export type Tag = (typeof tags)[number];