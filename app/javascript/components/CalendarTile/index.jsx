import { EVENT_TIME_ZONE, parseDate } from '~/lib/eventTime'
import './styles.css'

const fmt = (date, options) =>
  new Intl.DateTimeFormat('en-US', { timeZone: EVENT_TIME_ZONE, ...options }).format(date)

// Renders nothing for a missing or bad date, so one bad event can't crash the page
export default function CalendarTile({ startsAt, tilt = -2 }) {
  const date = parseDate(startsAt)
  if (!date) return null

  const month = fmt(date, { month: 'long' })
  const day = fmt(date, { day: 'numeric' })
  const weekday = fmt(date, { weekday: 'long' })

  return (
    <time
      className="calendar-tile"
      dateTime={startsAt}
      style={{ '--tilt': `${tilt}deg` }}
    >
      <span className="calendar-tile-binding" aria-hidden="true" />
      <span className="calendar-tile-month">{month}</span>
      <span className="calendar-tile-day">{day}</span>
      <span className="calendar-tile-weekday">{weekday}</span>
    </time>
  )
}
