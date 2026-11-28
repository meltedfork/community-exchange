import EventCard from '~/components/EventCard'
import './styles.css'
import DecorShapes from '~/components/DecorShapes'

const SHAPES = [
  { type: 'square', color: 'yellow', size: 70, top: '3%', left: '3%', rotate: 12 },
  { type: 'squiggle', color: 'pink', size: 130, top: '4%', right: '3%', rotate: 8, hideOnPhone: true },
  { type: 'circle', color: 'green', size: 26, bottom: '10%', left: '2%' },
  { type: 'circle', color: 'blue', size: 140, bottom: '-40px', right: '-30px', hideOnPhone: true },
  { type: 'triangle', color: 'purple', size: 20, top: '30%', left: '1%', rotate: -18, hideOnPhone: true },
]

export default function EventsSection({ events = [] }) {
  return (
    <section id="next-event" className="events-section" aria-labelledby="events-title">
      <DecorShapes shapes={SHAPES} />
      <div className="events-inner">
        <h2 id="events-title">Upcoming Free Events</h2>

        {events.length === 0 ? (
          <p className="events-empty">
            No exchanges scheduled yet. Follow us on{' '}
            <a href="https://www.instagram.com/artsupplyexchange/" target="_blank" rel="noreferrer">
              Instagram
            </a>{' '}
            for the next date.
          </p>
        ) : (
          <ul className="events-list">
            {events.map((event, i) => (
              <li key={event.id}>
                <EventCard event={event} tilt={i % 2 ? 2 : -2} featured={i === 0} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
