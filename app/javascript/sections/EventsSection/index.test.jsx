import { render, screen, within } from '@testing-library/react'
import EventsSection from '.'
import { event } from '~/test/fixtures/events'

const secondEvent = { ...event, id: '2026-12-19-yarn', title: 'Yarn Night', starts_at: '2026-12-19T18:00:00-06:00', ends_at: '2026-12-19T20:00:00-06:00' }

describe('EventsSection', () => {
  it('is the #next-event target other links jump to', () => {
    render(<EventsSection events={[event]} />)

    expect(screen.getByRole('region', { name: 'Upcoming Free Events' })).toHaveAttribute('id', 'next-event')
  })

  it('shows a card for each event, in order', () => {
    render(<EventsSection events={[event, secondEvent]} />)

    const names = screen.getAllByRole('article').map((card) => within(card).getByRole('heading', { level: 3 }).textContent)
    expect(names).toEqual(['Free Art Supplies', 'Yarn Night'])
  })

  it('marks only the first event as "Next up"', () => {
    render(<EventsSection events={[event, secondEvent]} />)

    expect(within(screen.getByRole('article', { name: 'Free Art Supplies' })).getByText('Next up')).toBeInTheDocument()
    expect(within(screen.getByRole('article', { name: 'Yarn Night' })).queryByText('Next up')).not.toBeInTheDocument()
  })

  it('points people to Instagram when nothing is scheduled', () => {
    render(<EventsSection events={[]} />)

    expect(screen.getByText(/No exchanges scheduled yet/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute('target', '_blank')
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })
})
