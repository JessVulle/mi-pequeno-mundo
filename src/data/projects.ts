import type { Project } from '../types'

// role, value and links are optional on purpose: only confirmed information goes here.
export const projects: Project[] = [
  {
    id: 'pos-erp',
    name: 'Pruebas automatizadas POS + ERP',
    summary:
      'Red de regresión para un sistema de punto de venta y ERP, con foco en contabilidad e inventario.',
    tags: [
      'TypeScript',
      'Playwright',
      'Vitest',
      'GitHub Actions',
      'PostgreSQL',
      'Docker',
      'Prisma',
    ],
    links: [
      { label: 'Ver en GitHub', href: 'https://github.com/JessVulle/JessVulle#proyecto-pos' },
    ],
  },
  {
    id: 'officecore',
    name: 'OfficeCore CR',
    summary:
      'Plataforma web que centraliza los trámites de RR. HH. y finanzas de un cliente real, desde reclutar candidatos hasta calcular una liquidación laboral.',
    tags: [
      'C#',
      '.NET',
      'React',
      'Redux Toolkit',
      'PostgreSQL',
      'JWT',
      'Vite',
      'Axios',
      'Entity Framework Core',
      'Azure DevOps',
      'Git',
    ],
    role: 'Backend, frontend y base de datos.',
    links: [
      {
        label: 'Ver en GitHub',
        href: 'https://github.com/JessVulle/JessVulle#proyecto-officecore',
      },
    ],
  },
  {
    id: 'kode',
    name: 'KODE',
    summary:
      'Planificador universitario inteligente que centraliza horarios, tareas, calificaciones y sesiones de estudio.',
    tags: [
      'Kotlin',
      'Jetpack Compose',
      'Spring Boot',
      'PostgreSQL',
      'Spring Security',
      'Supabase',
      'Gemini',
      'Material 3',
      'Hilt',
      'Retrofit',
      'WorkManager',
      'JWT',
      'Docker',
      'Render',
    ],
    links: [
      { label: 'Ver en GitHub', href: 'https://github.com/JessVulle/JessVulle#proyecto-kode' },
    ],
  },
  {
    id: 'morphos',
    name: 'MORPHOS · Spa y bienestar',
    summary:
      'Sitio web bilingüe y sistema de reservas para MORPHOS, un spa de La Fortuna de San Carlos que atiende a domicilio con tratamientos corporales de relajación.',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Fastify',
      'PostgreSQL',
      'Prisma',
      'Zod',
      'Playwright',
      'Vitest',
      'Docker',
      'GitHub Actions',
      'Render',
      'Neon',
      'OWASP',
      '2FA',
    ],
    stack: [
      'Gmail API',
      'OAuth 2.0',
      'Cloudflare Turnstile',
      'Helmet',
      'OWASP ZAP',
      'Gitleaks',
      'pnpm workspaces',
      'knip',
      'jscpd',
    ],
    links: [
      {
        label: 'Ver en GitHub',
        href: 'https://github.com/JessVulle/JessVulle#proyecto-morphos',
      },
    ],
  },
]
