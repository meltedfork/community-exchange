import { render, screen } from '@testing-library/react'
import { mockPage } from '~/test/mocks/inertia'
import SignupSection from '.'
import { site } from '~/test/fixtures/site'

vi.mock('@inertiajs/react', () => import('~/test/mocks/inertia'))

describe('SignupSection', () => {
  beforeEach(() => {
    mockPage({ props: { site } })
  })

  it('is the #signup target the navbar "Sign Up" link jumps to', () => {
    render(<SignupSection />)

    expect(screen.getByRole('region', { name: 'Join Our Mailing List' })).toHaveAttribute('id', 'signup')
  })

  it('uses an h2 by default (homepage) and an h1 when asked (/signup page)', () => {
    const { unmount } = render(<SignupSection />)
    expect(screen.getByRole('heading', { level: 2, name: 'Join Our Mailing List' })).toBeInTheDocument()
    unmount()

    render(<SignupSection headingLevel={1} />)
    expect(screen.getByRole('heading', { level: 1, name: 'Join Our Mailing List' })).toBeInTheDocument()
  })

  it('offers the contact email as a fallback', () => {
    render(<SignupSection />)

    expect(screen.getByRole('link', { name: 'hello@example.com' })).toHaveAttribute('href', 'mailto:hello@example.com')
  })

  it('leaves out the fallback when there is no contact email', () => {
    mockPage({ props: {} })
    render(<SignupSection />)

    expect(screen.queryByText(/Trouble with the form/)).not.toBeInTheDocument()
  })

  it('hides the decorative photos from screen readers', () => {
    render(<SignupSection />)

    expect(screen.queryAllByRole('img')).toHaveLength(0)
  })
})
