export const projects = [
  {
    id: 'legado',
    name: 'Legado Banquetería',
    image: 'legado-banqueteria',
    url: 'https://ndsg24.github.io/legado-banqueteria/',
    action: 'site',
  },
  {
    id: 'conceoutlet',
    name: 'ConceOutlet',
    image: 'conceoutlet',
    url: 'https://ndsg24.github.io/conceoutlet/designs/modern/',
    action: 'demo',
  },
] as const

export type Project = (typeof projects)[number]
