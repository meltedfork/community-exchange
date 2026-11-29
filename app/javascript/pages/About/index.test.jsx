import { render, screen } from '@testing-library/react'
import { mockPage } from '~/test/mocks/inertia'
import About from '.'
import { site } from '~/test/fixtures/site'

vi.mock('@inertiajs/react', () => import('~/test/mocks/inertia'))

describe('About page', () => {
  beforeEach(() => {
    mockPage({ url: '/about', props: { site } })
  })

  it('sets the tab title', () => {
    render(<About />)

    expect(document.title).toBe('About Us | The Community Exchange')
  })

  it('has one h1, "How It All Began"', () => {
    render(<About />)

    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent('How It All Began')
  })

  it('tells the story, including the milestones and closing question', () => {
    render(<About />)

    expect(screen.getByText('35 people showed up')).toBeInTheDocument()
    expect(screen.getByText('over 150 creatives')).toBeInTheDocument()
    expect(screen.getByText('What am I going to do with all this stuff?')).toBeInTheDocument()
  })

  it('ends with links back to events and donating on the homepage', () => {
    render(<About />)

    const events = screen.getByRole('link', { name: 'See upcoming events' })
    const donate = screen.getByRole('link', { name: 'How to donate' })
    expect(events).toHaveAttribute('href', '/home#next-event')
    expect(donate).toHaveAttribute('href', '/home#donations')
    expect(events).toHaveAttribute('data-inertia-link')
  })

  it('uses the site layout and is marked as the current page', () => {
    render(About.layout(<About />))

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About Us' })).toHaveAttribute('aria-current', 'page')
  })
})
