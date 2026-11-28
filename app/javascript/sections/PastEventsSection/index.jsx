import CalendarTile from '~/components/CalendarTile'
import { formatTimeRange } from '~/lib/eventTime'
import './styles.css'
import DecorShapes from '~/components/DecorShapes'

const SHAPES = [
  { type: 'half', color: 'purple', size: 120, top: '2rem', right: '2%', rotate: 180, hideOnPhone: true },
  { type: 'triangle', color: 'green', size: 32, bottom: '6%', left: '3%', rotate: 20 },
  { type: 'circle', color: 'orange', size: 20, top: '5rem', left: '8%', hideOnPhone: true },
  { type: 'squiggle', color: 'yellow', size: 90, bottom: '4%', right: '6%', rotate: -12, hideOnPhone: true },
]

export default function PastEventsSection({ events = [] }) {
  if (events.length === 0) return null

  return (
    <section className="past-events-section" aria-labelledby="past-events-title">
      <DecorShapes shapes={SHAPES} />
      <div className="past-events-inner">
        <h2 id="past-events-title">Past Events</h2>
        <p className="past-events-intro">A look back at recent exchanges and crafty meetups.</p>

        <ul className="past-events-grid">
          {events.map((event, i) => (
            <li key={event.id}>
              <article className="past-event-card" aria-labelledby={`past-${event.id}-title`}>
                <CalendarTile startsAt={event.starts_at} tilt={i % 2 ? 2 : -2} />
                <div className="past-event-body">
                  <h3 id={`past-${event.id}-title`}>{event.title}</h3>
                  {event.description && <p className="past-event-desc">{event.description}</p>}
                  <p className="past-event-meta">
                    {formatTimeRange(event.starts_at, event.ends_at)}
                    <span>{event.venue}</span>
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
