import { usePage } from '@inertiajs/react'
import './styles.css'

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function SiteFooter() {
  const { site = {} } = usePage().props
  const year = new Date().getFullYear()

  const links = [
    site.email && { href: `mailto:${site.email}`, label: `Email us at ${site.email}`, icon: <MailIcon />, tone: 'yellow' },
    site.facebook_url && { href: site.facebook_url, label: 'Facebook', icon: <FacebookIcon />, tone: 'blue', external: true },
    site.instagram_url && { href: site.instagram_url, label: 'Instagram', icon: <InstagramIcon />, tone: 'pink', external: true },
  ].filter(Boolean)

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <ul className="site-footer-social" aria-label="Contact and social media">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`site-footer-icon site-footer-icon-${link.tone}`}
                aria-label={link.external ? `${link.label} (opens in a new tab)` : link.label}
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {link.icon}
              </a>
            </li>
          ))}
        </ul>

        <p className="site-footer-copy">
          Copyright © {year} {site.name ?? 'The Community Exchange'}
        </p>

        {site.unsubscribe_url && (
          <p className="site-footer-small">
            <a href={site.unsubscribe_url} target="_blank" rel="noreferrer">
              Unsubscribe from our emails
              <span className="nb-visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
        )}
      </div>
    </footer>
  )
}
