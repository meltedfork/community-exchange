import { render, screen } from '@testing-library/react'
import { mockPage } from '~/test/mocks/inertia'
import Signup from '.'
import { site } from '~/test/fixtures/site'

vi.mock('@inertiajs/react', () => import('~/test/mocks/inertia'))

describe('Signup page', () => {
  beforeEach(() => {
    mockPage({ url: '/signup', props: { site } })
  })

  it('sets the tab title', () => {
    render(<Signup />)

    expect(document.title).toBe('Sign Up | The Community Exchange')
  })

  it('uses "Join Our Mailing List" as the page h1 (an h2 on the homepage)', () => {
    render(<Signup />)

    expect(screen.getByRole('heading', { level: 1, name: 'Join Our Mailing List' })).toBeInTheDocument()
  })

  it('loads the signup form right away (it is the whole page)', () => {
    const { container } = render(<Signup />)

    expect(container.querySelector('script[src^="https://eocampaign1.com/form/"]')).not.toBeNull()
  })

  it('offers the contact email as a fallback', () => {
    render(<Signup />)

    expect(screen.getByRole('link', { name: 'hello@example.com' })).toHaveAttribute(
      'href',
      'mailto:hello@example.com'
    )
  })

  it('leaves out the fallback when there is no contact email', () => {
    mockPage({ url: '/signup', props: {} })
    render(<Signup />)

    expect(screen.queryByText(/Trouble with the form/)).not.toBeInTheDocument()
  })
})
