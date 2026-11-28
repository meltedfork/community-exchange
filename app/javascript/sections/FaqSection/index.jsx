import { Accordion } from 'radix-ui'
import './styles.css'
import DecorShapes from '~/components/DecorShapes'

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

const SHAPES = [
  { type: 'triangle', color: 'pink', size: 120, bottom: '4%', right: '3%', rotate: -15, hideOnPhone: true },
  { type: 'plus', color: 'orange', size: 36, top: '8%', left: '5%', rotate: 12 },
]

export default function FaqSection({ items = [], email }) {
  if (items.length === 0) return null

  return (
    <section id="faqs" className="faq-section" aria-labelledby="faq-title">
      <DecorShapes shapes={SHAPES} />
      <div className="faq-inner">
        <h2 id="faq-title">FAQs</h2>

        {/* type="multiple" lets several answers stay open; use "single" for one at a time */}
        <Accordion.Root type="multiple" className="faq-list">
          {items.map((item) => (
            <Accordion.Item key={item.id} value={item.id} className="faq-item">
              <Accordion.Header className="faq-question">
                <Accordion.Trigger className="faq-trigger">
                  <span>{item.question}</span>
                  <PlusIcon />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="faq-answer">
                <p>
                  {item.answer}
                  {item.email && email && (
                    <>
                      {' '}
                      <a href={`mailto:${email}`}>{email}</a>.
                    </>
                  )}
                </p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
