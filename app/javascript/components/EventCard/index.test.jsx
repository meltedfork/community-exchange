import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EventCard from '.'
import { downloadIcs } from '~/lib/eventTime'

// Keep the real time formatting, but don't actually download a file
vi.mock('~/lib/eventTime', async (importOriginal) => ({
  ...(await importOriginal()),
  downloadIcs: vi.fn(),
}))

const event = {
  id: '2026-12-05-supplies',
  title: 'Free Art Supplies',
  description: 'Get ready for a crafty winter.',
  starts_at: '2026-12-05T14:00:00-06:00',
  ends_at: '2026-12-05T16:00:00-06:00',
  free: true,
  room: 'Lobby Community Space',
  venue: 'Oak Park Main Library',
  address: '834 Lake Street, Oak Park IL 60301',
  map_url: 'https://maps.app.goo.gl/qHZe9i2pKYMZ8giE6',
}

describe('EventCard', () => {
  it('is an article named by its title heading', () => {
    render(<EventCard event={event} />)

    expect(screen.getByRole('article', { name: 'Free Art Supplies' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Free Art Supplies' })).toBeInTheDocument()
  })

  it('shows the description, time and place', () => {
    render(<EventCard event={event} />)
    const card = screen.getByRole('article')

    expect(screen.getByText('Get ready for a crafty winter.')).toBeInTheDocument()
    // Screen readers also hear "Time:" and "Location:" before these
    expect(card).toHaveTextContent('Time: 2pm to 4pm')
    expect(card).toHaveTextContent('Location: Lobby Community Space')
    expect(screen.getByText('Oak Park Main Library, 834 Lake Street, Oak Park IL 60301')).toBeInTheDocument()
  })

  it('shows the FREE sticker only for free events', () => {
    const { rerender } = render(<EventCard event={event} />)
    expect(screen.getByText('Free')).toBeInTheDocument()

    rerender(<EventCard event={{ ...event, free: false }} />)
    expect(screen.queryByText('Free')).not.toBeInTheDocument()
  })

  it('links to directions in a new tab, and says so to screen readers', () => {
    render(<EventCard event={event} />)
    const link = screen.getByRole('link', {
      name: 'Get directions to Oak Park Main Library (opens in a new tab)',
    })

    expect(link).toHaveAttribute('href', event.map_url)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  })

  it('hides the directions link when there is no map url', () => {
    render(<EventCard event={{ ...event, map_url: undefined }} />)

    expect(screen.queryByRole('link', { name: /get directions/i })).not.toBeInTheDocument()
  })

  it('shows "Next up" only on the featured card', () => {
    const { rerender } = render(<EventCard event={event} />)
    expect(screen.queryByText('Next up')).not.toBeInTheDocument()

    rerender(<EventCard event={event} featured />)
    expect(screen.getByText('Next up')).toBeInTheDocument()
  })

  it('downloads a calendar file for this event', async () => {
    render(<EventCard event={event} />)

    await userEvent.click(screen.getByRole('button', { name: 'Add to calendar' }))

    expect(downloadIcs).toHaveBeenCalledWith(event)
  })

  it('leaves out the description paragraph when there is none', () => {
    const { container } = render(<EventCard event={{ ...event, description: undefined }} />)

    expect(container.querySelector('.event-desc')).toBeNull()
  })

  it('still shows the event when its dates are bad, minus the calendar page and time', () => {
    const { container } = render(<EventCard event={{ ...event, starts_at: 'oops', ends_at: 'oops' }} />)
    const card = screen.getByRole('article', { name: 'Free Art Supplies' })

    expect(container.querySelector('time')).toBeNull()
    expect(card).not.toHaveTextContent('Time:')
    expect(card).toHaveTextContent('Location: Lobby Community Space')
  })
})
