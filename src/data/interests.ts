import type { Interest } from '../types'

export const interests: Interest[] = [
  {
    id: 'games',
    label: 'Videojuegos',
    back: 'Mundos que enseñan a resolver problemas: mecánicas, niveles y mucho ensayo y error.',
    color: '#ffc2db',
  },
  {
    id: 'anime',
    label: 'Anime',
    back: 'Historias y paisajes que me inspiran. De ahí sale la estética de este portafolio.',
    color: '#cbbcff',
  },
  {
    id: 'challenges',
    label: 'Nuevos retos',
    back: 'Si da un poquito de miedo, vale la pena. ¿Un reto de QA?',
    color: '#a8ecca',
    action: 'game',
  },
  {
    id: 'learning',
    label: 'Aprender cosas nuevas',
    back: 'Aprendo rápido y por cuenta propia: en OfficeCore aprendí todas sus tecnologías sobre la marcha.',
    color: '#ffeaa0',
  },
  {
    id: 'reading',
    label: 'Leer',
    back: 'Para desconectar y para encontrar ideas nuevas.',
    color: '#ffd4a8',
  },
  {
    id: 'music',
    label: 'Música',
    back: 'Un temita chiptune de regalo.',
    color: '#a8dcff',
    action: 'music',
  },
]
