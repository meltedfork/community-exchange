import { render, screen, within } from '@testing-library/react'
import PastEventsSection from '.'
import { pastEvents } from '~/test/fixtures/events'

const titlesIn = (cards) => cards.map((card) => within(card).getByRole('heading', { level: 3 }).textContent)

describe('PastEventsSection', () => {
  it('renders nothing when there are no past events', () => {
    const { container } = render(<PastEventsSection events={[]} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('is a section named "Past Events"', () => {
    render(<PastEventsSection events={pastEvents} />)

    expect(screen.getByRole('region', { name: 'Past Events' })).toBeInTheDocument()
  })

  it('lists every past event in the order given (newest first from the server)', () => {
    render(<PastEventsSection events={pastEvents} />)

    expect(titlesIn(screen.getAllByRole('article'))).toEqual(['Summer Swap', 'Zine Making Meetup', 'Spring Cleaning Swap'])
  })

  it('names each card by its title', () => {
    render(<PastEventsSection events={pastEvents} />)

    expect(screen.getByRole('article', { name: 'Zine Making Meetup' })).toBeInTheDocument()
  })

  it('shows the time and venue, keeping minutes when not on the hour', () => {
    render(<PastEventsSection events={pastEvents} />)
    const card = screen.getByRole('article', { name: 'Zine Making Meetup' })

    expect(within(card).getByText('1:30pm to 3pm')).toBeInTheDocument()
    expect(within(card).getByText('Foobar Library')).toBeInTheDocument()
  })

  it('still shows an event that has no description', () => {
    render(<PastEventsSection events={pastEvents} />)
    const card = screen.getByRole('article', { name: 'Spring Cleaning Swap' })

    expect(within(card).getByText('10am to 12pm')).toBeInTheDocument()
    expect(within(card).getByText('Foobar Community Center')).toBeInTheDocument()
  })
})
