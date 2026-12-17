import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    id: 'dev',
    title: 'Desarrollo',
    book: '#b8392f',
    quote: 'Del diseño a la base de datos.',
    skills: [
      'TypeScript',
      'Python',
      'Kotlin',
      'Next.js',
      'Spring Boot',
      'Tailwind',
      'PostgreSQL',
      'Prisma',
      'Supabase',
      'Neon',
    ],
  },
  {
    id: 'qa',
    title: 'QA y automatización',
    book: '#3f7d58',
    quote: 'Si se puede romper, mejor encontrarlo antes.',
    skills: [
      'Playwright',
      'Vitest',
      'Pruebas de integración',
      'GitHub Actions',
      'Reportes de hallazgos',
    ],
  },
  {
    id: 'sec',
    title: 'Seguridad',
    book: '#3d4f9a',
    quote: 'Proteger también es construir.',
    skills: ['Nmap', 'Metasploit', 'SQLmap', 'OWASP Juice Shop', 'Wazuh', 'ISO 27001'],
  },
]
