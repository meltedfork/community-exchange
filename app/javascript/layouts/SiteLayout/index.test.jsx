import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { emitRouterEvent, mockPage } from '~/test/mocks/inertia'
import SiteLayout from '.'
import { site } from '~/test/fixtures/site'

vi.mock('@inertiajs/react', () => import('~/test/mocks/inertia'))

// Render the layout as if the browser were at `url`, with a stand-in page inside
function renderAt(url) {
  mockPage({ url, props: { site } })
  return render(
    <SiteLayout>
      <h1>Page content</h1>
    </SiteLayout>
  )
}

describe('SiteLayout', () => {
  it('starts with a skip link to the main content', () => {
    renderAt('/home')

    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main')
  })

  it('puts the page inside <main id="main">', () => {
    renderAt('/home')
    const main = screen.getByRole('main')

    expect(main).toHaveAttribute('id', 'main')
    expect(within(main).getByRole('heading', { name: 'Page content' })).toBeInTheDocument()
  })

  it('has the primary navigation with all menu links', () => {
    renderAt('/home')
    const nav = screen.getByRole('navigation', { name: 'Primary' })

    expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/home')
    expect(within(nav).getByRole('link', { name: 'About Us' })).toHaveAttribute('href', '/about')
    expect(within(nav).getByRole('link', { name: 'Sign Up' })).toHaveAttribute('href', '/home#signup')
  })

  it('links the logo home, named after the site', () => {
    renderAt('/about')

    const logo = screen.getByRole('img', { name: 'Foobar Exchange home' })
    expect(logo.closest('a')).toHaveAttribute('href', '/home')
  })

  it('uses in-site links for site pages and a new tab for the donation page', () => {
    renderAt('/home')

    expect(screen.getByRole('link', { name: 'About Us' })).toHaveAttribute('data-inertia-link')
    const donate = screen.getByRole('link', { name: 'Make a Donation (opens in a new tab)' })
    expect(donate).not.toHaveAttribute('data-inertia-link')
    expect(donate).toHaveAttribute('target', '_blank')
  })

  it('marks the current page, ignoring query strings and #anchors', () => {
    renderAt('/home?ref=flyer#faqs')

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'About Us' })).not.toHaveAttribute('aria-current')
    // Sign Up points at a section of Home, so it isn't "the current page"
    expect(screen.getByRole('link', { name: 'Sign Up' })).not.toHaveAttribute('aria-current')
  })

  it('opens and closes the mobile menu, including with Escape', async () => {
    const user = userEvent.setup()
    renderAt('/home')
    const toggle = screen.getByRole('button', { name: 'Toggle site navigation' })

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('announces page changes and moves focus to the content, but not on first load', () => {
    renderAt('/home')
    document.title = 'About Us | The Community Exchange'
    const main = screen.getByRole('main')

    // Inertia fires this once when the page first loads: nothing should happen
    act(() => emitRouterEvent('navigate'))
    expect(main).not.toHaveFocus()
    expect(screen.queryByText('About Us | The Community Exchange')).not.toBeInTheDocument()

    // A real page change
    act(() => emitRouterEvent('navigate'))
    expect(main).toHaveFocus()
    expect(screen.getByText('About Us | The Community Exchange')).toBeInTheDocument()
  })

  it('includes the site footer', () => {
    renderAt('/home')

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
