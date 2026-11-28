import { Link, usePage } from '@inertiajs/react'
import { Navbar, PageAnnouncer, SkipLink } from '~/components/nb'
import SiteFooter from '~/layouts/SiteFooter'
import navLogo from '~/images/art_supplies_logonav.png'
import './styles.css'

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 11 12 4l8.5 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </svg>
  )
}

// Shared frame for every page: skip link, navbar, <main>, footer.
// Pages opt in with: Page.layout = (page) => <SiteLayout>{page}</SiteLayout>
// Inertia keeps the layout mounted between pages, so the navbar doesn't reload.
export default function SiteLayout({ children }) {
  const { url, props } = usePage()
  const path = url.split(/[?#]/)[0]
  const donateUrl = 'https://www.paypal.com/pool/9g3mvR5vom'

  const items = [
    { href: '/home', label: <HomeIcon />, ariaLabel: 'Home', linkClassName: 'site-nav-icon', inertia: true },
    { href: '/about', label: 'About Us', inertia: true },
    { href: '/home#signup', label: 'Sign Up', inertia: true },
    { href: donateUrl, label: 'Make a Donation', external: true },
  ].map((item) => ({ ...item, current: item.inertia && item.href === path }))

  return (
    <>
      <SkipLink />
      <PageAnnouncer />
      <Navbar
        className="site-navbar"
        toggleLabel="☰"
        toggleAriaLabel="Toggle site navigation"
        linkComponent={Link}
        brand={
          <Link href="/home" className="site-brand-link">
            <img src={navLogo} alt={`${props.site?.name ?? 'The Community Exchange'} home`} className="site-brand-logo" />
          </Link>
        }
        items={items}
      />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  )
}
