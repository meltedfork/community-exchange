import { Link, usePage } from '@inertiajs/react'
import { Navbar, PageAnnouncer, SkipLink } from '~/components/nb'
import SiteFooter from '~/components/SiteFooter'
import navLogo from '~/images/art_supplies_logonav.png'
import './styles.css'

// Shared frame for every page: skip link, navbar, <main>, footer.
// Pages opt in with: Page.layout = (page) => <SiteLayout>{page}</SiteLayout>
// Inertia keeps the layout mounted between pages, so the navbar doesn't reload.
export default function SiteLayout({ children }) {
  const { url, props } = usePage()
  const path = url.split(/[?#]/)[0]
  const donateUrl = 'https://www.paypal.com/pool/9g3mvR5vom'

  const items = [
    { href: '/home', label: '⌂', ariaLabel: 'Home', linkClassName: 'site-nav-icon', inertia: true },
    { href: '/about', label: 'About Us', inertia: true },
    { href: '/pages/signup', label: 'Sign Up' },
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
