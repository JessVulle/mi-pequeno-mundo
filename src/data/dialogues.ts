import type { SceneId } from '../types'

export const catLines: Record<SceneId, string[]> = {
  welcome: [
    '¡Miau! Bienvenido, viajero.',
    'Las monedas son de verdad, tócalas.',
    'Pulsa START cuando estés lista.',
  ],
  about: [
    'Toca a Jessica para ver sus logros.',
    'Aquí de noche brillan las luciérnagas.',
    'Jessica programa, prueba y protege.',
    'Miau… qué luna tan bonita.',
  ],
  projects: [
    'Cada nivel es un proyecto.',
    'Abre una tarjeta para ver más.',
    'Yo ayudé con el QA. Bueno, no.',
  ],
  skills: [
    'Shh, esto es una biblioteca.',
    'Toca una habilidad y te digo dónde la usó.',
    'Siempre hay un libro más.',
  ],
  interests: [
    '¿Pétalos? Mis favoritos.',
    'Toca una tarjeta, pasa algo.',
    'A mí también me gusta la música.',
  ],
  ending: ['¡Gracias por jugar conmigo!', 'Miau. Vuelve pronto.', 'Puedes jugar de nuevo abajo.'],
}

export const avatarLines = {
  skills: '¡Siempre aprendiendo!',
  interests: 'Esto soy fuera del código',
  ending: '¡Gracias por jugar!',
} as const
