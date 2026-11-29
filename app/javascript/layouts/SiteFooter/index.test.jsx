import { render, screen } from '@testing-library/react'
import { mockPage } from '~/test/mocks/inertia'
import SiteFooter from '.'
import { site } from '~/test/fixtures/site'

vi.mock('@inertiajs/react', () => import('~/test/mocks/inertia'))


describe('SiteFooter', () => {
  it('lists the email and social links under a named list', () => {
    mockPage({ props: { site } })
    render(<SiteFooter />)

    expect(screen.getByRole('list', { name: 'Contact and social media' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Email us at hello@example.com' })).toHaveAttribute(
      'href',
      'mailto:hello@example.com'
    )
  })

  it('opens social links in a new tab and says so to screen readers', () => {
    mockPage({ props: { site } })
    render(<SiteFooter />)

    for (const name of ['Facebook', 'Instagram']) {
      const link = screen.getByRole('link', { name: `${name} (opens in a new tab)` })
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noreferrer')
    }
  })

  it('shows the current year and site name', () => {
    mockPage({ props: { site } })
    render(<SiteFooter />)

    expect(screen.getByText(`Copyright © ${new Date().getFullYear()} Foobar Exchange`)).toBeInTheDocument()
  })

  it('links to unsubscribe in a new tab', () => {
    mockPage({ props: { site } })
    render(<SiteFooter />)

    expect(
      screen.getByRole('link', { name: 'Unsubscribe from our emails (opens in a new tab)' })
    ).toHaveAttribute('href', site.unsubscribe_url)
  })

  it('only shows links the site has', () => {
    mockPage({ props: { site: { email: site.email } } })
    render(<SiteFooter />)

    expect(screen.getAllByRole('link')).toHaveLength(1)
    expect(screen.queryByRole('link', { name: /facebook/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /unsubscribe/i })).not.toBeInTheDocument()
  })

  it('still renders with no site info, using the default name', () => {
    mockPage({ props: {} })
    render(<SiteFooter />)

    expect(screen.queryAllByRole('link')).toHaveLength(0)
    // Falls back to the real name built into the component
    expect(screen.getByText(/The Community Exchange/)).toBeInTheDocument()
  })
})
