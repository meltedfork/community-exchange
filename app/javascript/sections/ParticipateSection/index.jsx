import { Card, VisuallyHidden } from '~/components/nb'
import './styles.css'
import DecorShapes from '~/components/DecorShapes'

// Line icons drawn the same way as the event and footer icons:
// 24x24, currentColor stroke, rounded ends.
const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.25,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const ICONS = {
  location: (
    <svg {...iconProps}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
  heart: (
    <svg {...iconProps}>
      <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />
    </svg>
  ),
  dollar: (
    <svg {...iconProps}>
      <path d="M12 3v18" />
      <path d="M16.5 7.5c-.8-1.3-2.5-2-4.5-2-2.6 0-4.5 1.3-4.5 3.2 0 4.5 9 2.3 9 6.6 0 1.9-1.9 3.2-4.5 3.2-2.1 0-3.9-.8-4.7-2.2" />
    </svg>
  ),
  question: (
    <svg {...iconProps}>
      <path d="M9 9a3 3 0 1 1 4.2 2.8c-.8.4-1.2 1.1-1.2 2v.7" />
      <circle cx="12" cy="18" r="0.6" fill="currentColor" />
    </svg>
  ),
}

const SHAPES = [
  { type: 'triangle', color: 'yellow', size: 90, top: '4%', left: '2%', rotate: -12 },
  { type: 'circle', color: 'pink', size: 34, top: '12%', right: '7%', hideOnPhone: true },
]

// The cards are navigation (page sections and the PayPal pool), so they live
// with the component rather than coming from the server.
const ITEMS = [
  {
    id: 'attend',
    icon: ICONS.location,
    title: 'Attend an Exchange',
    text: 'Find new-to-you supplies!',
    href: '#next-event',
  },
  {
    id: 'donate-supplies',
    icon: ICONS.heart,
    title: 'Donate Supplies',
    text: "Donate items you don't use",
    href: '#donations',
  },
  {
    id: 'donate-funds',
    icon: ICONS.dollar,
    title: 'Donate Funds',
    text: 'Financially support The Community Exchange',
    href: 'https://www.paypal.com/pool/9g3mvR5vom',
    external: true,
  },
  {
    id: 'faqs',
    icon: ICONS.question,
    title: 'FAQs',
    text: 'I have a question...',
    href: '#faqs',
  },
]

export default function ParticipateSection() {
  return (
    <section id="participate" className="participate-section" aria-labelledby="participate-title">
      <DecorShapes shapes={SHAPES} />
      <div className="participate-inner">
        <h2 id="participate-title">How To Participate</h2>
        <ul className="participate-grid">
          {ITEMS.map((item) => (
            <li className="participate-item" key={item.id}>
              <Card className="participate-card">
                <a
                  href={item.href}
                  className="participate-link"
                  {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className="participate-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.external && <VisuallyHidden>(opens in a new tab)</VisuallyHidden>}
                </a>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
