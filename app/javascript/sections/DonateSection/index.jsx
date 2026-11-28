import './styles.css'
import DecorShapes from '~/components/DecorShapes'

const SHAPES = [
  { type: 'circle', color: 'yellow', size: 140, top: '-30px', left: '-30px' },
  { type: 'squiggle', color: 'pink', size: 120, top: '3%', right: '4%', rotate: -6, hideOnPhone: true },
  { type: 'square', color: 'green', size: 34, bottom: '4%', right: '5%', rotate: 18, hideOnPhone: true },
  { type: 'plus', color: 'orange', size: 24, top: '30%', left: '3%', rotate: 8, hideOnPhone: true },
  { type: 'triangle', color: 'purple', size: 80, bottom: '-10px', left: '40%', rotate: 12, hideOnPhone: true },
]

export default function DonateSection({ categories = [], email }) {
  return (
    <section id="donations" className="donate-section" aria-labelledby="donate-title">
      <DecorShapes shapes={SHAPES} />
      <div className="donate-inner">
        <h2 id="donate-title">How To Donate</h2>

        <div className="donate-how">
          <p>
            Bring your donations to our <a href="#next-event">next event</a>, or email us to set up a
            different time.
          </p>
          {email && (
            <a href={`mailto:${email}`} className="nb-button primary donate-email">
              Email {email}
            </a>
          )}
        </div>

        <h2 id="donate-what-title" className="donate-what-title">What To Donate</h2>
        <p className="donate-intro">We accept new or gently-used art and craft supplies in these categories:</p>

        <ul className="donate-grid" aria-labelledby="donate-what-title">
          {categories.map((category) => (
            <li key={category.id} className={`donate-card donate-card-${category.color}`}>
              <h3 className="donate-card-title">{category.title}</h3>
              <ul className="donate-items">
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
