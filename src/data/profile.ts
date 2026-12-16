import type { Profile } from '../types'

export const profile: Profile = {
  name: 'Jessica',
  role: 'Dev + QA',
  tagline: 'Esta es una pequeña parte de quién soy',
  stats: [
    {
      label: 'Última misión',
      value:
        'Práctica profesional en QA y desarrollo en Datacor Costa Rica (completada en noviembre 2026)',
    },
    {
      label: 'Objetivo',
      value: 'Graduarme en mayo de 2027 de Ingeniería en Sistemas de Información (UNA)',
    },
    { label: 'Especialidad', value: 'Desarrollo full stack y QA' },
    { label: 'Busco', value: 'Empleo como junior en full stack y QA' },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/JessVulle' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jessica-villegas-897022424/' },
    { label: 'Correo', href: 'mailto:jessica.villegas.cortes@est.una.ac.cr' },
  ],
}
