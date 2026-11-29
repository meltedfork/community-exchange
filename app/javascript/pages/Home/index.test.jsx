import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { mockPage } from '~/test/mocks/inertia'
import Home from '.'
import { site } from '~/test/fixtures/site'
import { event, pastEvents } from '~/test/fixtures/events'

vi.mock('@inertiajs/react', () => import('~/test/mocks/inertia'))

// Fake page data, same shape HomeController sends
const props = {
  events: [event],
  past_events: pastEvents,
  donation_categories: [
    { id: 'yarn', title: 'Yarn & Fiber', color: 'yellow', items: ['Yarn', 'Knitting needles'] },
  ],
  donation_email: site.email,
  faq_items: [
    { id: 'cost', question: 'How much do supplies cost?', answer: "It's all FREE!" },
    { id: 'donate-before', question: 'Where can I donate supplies?', answer: 'To make arrangements, email', email: true },
  ],
}

function renderHome(overrides = {}) {
  mockPage({ url: '/home', props: { site } })
  return render(<Home {...props} {...overrides} />)
}

describe('Home page', () => {
  it('sets the tab title', () => {
    renderHome()

    expect(document.title).toBe('The Community Exchange')
  })

  it('has exactly one h1: the logo, named by its alt text', () => {
    renderHome()

    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveAccessibleName('The Community Exchange')
  })

  it('shows every section heading', () => {
    renderHome()

    for (const name of [
      'Free Art + Craft Supplies for Everyone!',
      'How To Participate',
      'Upcoming Free Events',
      'Join Our Mailing List',
      'Past Events',
      'How To Donate',
      'What To Donate',
      'FAQs',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
  })

  it('has a target for every on-page link (#more-info, #next-event, ...)', () => {
    const { container } = renderHome()
    const anchors = [...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href'))

    expect(anchors.length).toBeGreaterThan(0)
    for (const href of new Set(anchors)) {
      expect(container.querySelector(href), `nothing on the page has id ${href}`).not.toBeNull()
    }
  })

  it('shows upcoming and past events from props', () => {
    renderHome()

    expect(screen.getByRole('article', { name: 'Free Art Supplies' })).toBeInTheDocument()
    expect(screen.getByRole('article', { name: 'Summer Swap' })).toBeInTheDocument()
  })

  it('points people to Instagram when nothing is scheduled', () => {
    renderHome({ events: [] })
    const events = screen.getByRole('region', { name: 'Upcoming Free Events' })

    expect(within(events).getByText(/No exchanges scheduled yet/)).toBeInTheDocument()
    expect(within(events).getByRole('link', { name: 'Instagram' })).toBeInTheDocument()
  })

  it('lists every past event, newest first', () => {
    renderHome()
    const past = screen.getByRole('region', { name: 'Past Events' })
    const titles = within(past)
      .getAllByRole('article')
      .map((card) => within(card).getByRole('heading', { level: 3 }).textContent)

    expect(titles).toEqual(['Summer Swap', 'Zine Making Meetup', 'Spring Cleaning Swap'])
  })

  it('hides Past Events when there are none', () => {
    renderHome({ past_events: [] })

    expect(screen.queryByRole('heading', { name: 'Past Events' })).not.toBeInTheDocument()
  })

  it('shows donation categories and their items', () => {
    renderHome()
    const tile = screen.getByRole('heading', { name: 'Yarn & Fiber' }).closest('li')

    expect(within(tile).getByText('Yarn')).toBeInTheDocument()
    expect(within(tile).getByText('Knitting needles')).toBeInTheDocument()
  })

  it('opens an FAQ answer when its question is clicked', async () => {
    const user = userEvent.setup()
    renderHome()
    const question = screen.getByRole('button', { name: 'How much do supplies cost?' })

    expect(question).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText("It's all FREE!")).not.toBeInTheDocument()

    await user.click(question)

    expect(question).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText("It's all FREE!")).toBeInTheDocument()
  })

  it('adds the contact email to FAQ answers that ask for it', async () => {
    const user = userEvent.setup()
    renderHome()

    await user.click(screen.getByRole('button', { name: 'Where can I donate supplies?' }))

    // The email also appears elsewhere on the page, so look inside this answer only
    const answer = screen.getByRole('region', { name: 'Where can I donate supplies?' })
    expect(within(answer).getByRole('link', { name: 'hello@example.com' })).toHaveAttribute(
      'href',
      'mailto:hello@example.com'
    )
  })

  it('uses the site layout (navbar, main, footer)', () => {
    mockPage({ url: '/home', props: { site } })
    render(Home.layout(<Home {...props} />))

    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
