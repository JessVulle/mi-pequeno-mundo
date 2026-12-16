import { GithubIcon } from '../GithubIcon/GithubIcon'

/** Logo for a profile link, matched by its label; falls back to the label text. */
export function SocialIcon({ label }: { label: string }) {
  if (label === 'GitHub') return <GithubIcon />
  if (label === 'LinkedIn')
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"
        />
      </svg>
    )
  if (label === 'Correo')
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      >
        <rect x="2.5" y="5" width="19" height="14" rx="2" />
        <path d="m3 6.5 9 7 9-7" />
      </svg>
    )
  return <>{label}</>
}
