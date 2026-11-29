import { render, screen } from '@testing-library/react'
import CalendarTile from '.'

describe('CalendarTile', () => {
  it('shows month, day and weekday', () => {
    render(<CalendarTile startsAt="2026-12-05T14:00:00-06:00" />)

    expect(screen.getByText('December')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('Saturday')).toBeInTheDocument()
  })

  it('uses the Chicago date, not UTC', () => {
    // 3am UTC on Dec 6 is still 9pm on Saturday Dec 5 in Chicago
    render(<CalendarTile startsAt="2026-12-06T03:00:00Z" />)

    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('Saturday')).toBeInTheDocument()
  })

  it('is a <time> element with the exact date for screen readers and search engines', () => {
    const { container } = render(<CalendarTile startsAt="2026-12-05T14:00:00-06:00" />)
    const time = container.querySelector('time')

    expect(time).toHaveAttribute('datetime', '2026-12-05T14:00:00-06:00')
  })

  it('renders nothing for a missing or bad date instead of crashing', () => {
    const { container, rerender } = render(<CalendarTile startsAt="not a date" />)
    expect(container).toBeEmptyDOMElement()

    rerender(<CalendarTile startsAt={undefined} />)
    expect(container).toBeEmptyDOMElement()
  })
})
