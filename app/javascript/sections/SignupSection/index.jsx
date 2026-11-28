import { usePage } from '@inertiajs/react'
import EmailSignupForm from '~/components/EmailSignupForm'
import photoTop from '~/images/swap-table.jpg'
import photoBottom from '~/images/yarn-bin.jpg'
import './styles.css'
import DecorShapes from '~/components/DecorShapes'

const EMAIL_OCTOPUS_FORM_ID = 'a446ca38-e697-11f1-b8a7-3dff3b71ec8d'

const SHAPES = [
  { type: 'plus', color: 'pink', size: 36, top: '5%', left: '0%', rotate: -10 },
  { type: 'circle', color: 'yellow', size: 110, bottom: '2%', left: '4%', hideOnPhone: true },
  { type: 'square', color: 'green', size: 22, top: '46%', left: '-1%', rotate: 25, hideOnPhone: true },
  { type: 'half', color: 'blue', size: 70, top: '2%', right: '2%', rotate: 200, hideOnPhone: true },
]

// Mailing list signup. On the homepage it's an h2 section the navbar links to
// (#signup); the /signup page renders it with headingLevel={1}.
export default function SignupSection({ headingLevel = 2, lazy = true }) {
  const { site = {} } = usePage().props
  const Heading = `h${headingLevel}`

  return (
    <section id="signup" className="signup-section" aria-labelledby="signup-title">
      <DecorShapes shapes={SHAPES} />
      <div className="signup-content">
        <p className="signup-sticker">Stay in the loop</p>
        <Heading id="signup-title" className="signup-title">Join Our Mailing List</Heading>
        <p className="signup-intro">Get our next exchange dates and crafty news in your inbox.</p>

        <div className="signup-card">
          <EmailSignupForm formId={EMAIL_OCTOPUS_FORM_ID} lazy={lazy} />
      </div>

      {site.email && (
        <p className="signup-help">
          Trouble with the form? Email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
      </div>

      {/* Decorative photo cards, same style as the hero collage */}
      <div className="signup-photos" aria-hidden="true">
        <div className="signup-photo signup-photo-1">
          <img src={photoTop} alt="" />
          <span className="signup-tape" />
        </div>
        <div className="signup-photo signup-photo-2">
          <img src={photoBottom} alt="" />
          <span className="signup-tape" />
        </div>
      </div>
    </section>
  )
}
