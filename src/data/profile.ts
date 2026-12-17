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
  certifications: [
    { name: 'Claude Academy: Claude Code 101', issuer: 'Anthropic', date: 'Noviembre 2026' },
    { name: 'Claude Academy: Claude 101', issuer: 'Anthropic', date: 'Octubre 2026' },
    { name: 'Scrum Fundamentals Certified', issuer: 'SCRUMstudy', date: 'Abril 2026' },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/JessVulle' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jessica-villegas-897022424/' },
    { label: 'Correo', href: 'mailto:jessica.villegas.cortes@est.una.ac.cr' },
  ],
}
