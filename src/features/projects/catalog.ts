export const projects = [
  {
    id: 'legado',
    name: 'Legado Banquetería',
    image: 'legado-banqueteria.jpg',
    url: 'https://ndsg24.github.io/legado-banqueteria/',
    action: 'site',
  },
  {
    id: 'conceoutlet',
    name: 'ConceOutlet',
    image: 'conceoutlet.jpg',
    url: 'https://ndsg24.github.io/conceoutlet/',
    action: 'demo',
  },
  {
    id: 'starters',
    name: 'Project Starters',
    image: null,
    url: 'https://github.com/ndsg24/project-starters',
    action: 'source',
  },
] as const

export type Project = (typeof projects)[number]
