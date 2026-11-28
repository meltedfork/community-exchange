import missionPhoto from '~/images/art_supplies_bkgrd.png'
import './styles.css'
import DecorShapes from '~/components/DecorShapes'

const SHAPES = [
  { type: 'circle', color: 'pink', size: 120, top: '-4%', right: '-2%' },
  { type: 'plus', color: 'green', size: 30, bottom: '14%', right: '8%', rotate: 15 },
  { type: 'squiggle', color: 'blue', size: 110, bottom: '2%', left: '1%', rotate: -10, hideOnPhone: true },
  { type: 'circle', color: 'yellow', size: 22, top: '18%', left: '6%', hideOnPhone: true },
  { type: 'triangle', color: 'orange', size: 54, top: '52%', right: '1%', rotate: 20, hideOnPhone: true },
]

// "Free Art + Craft Supplies for Everyone!": what the exchange is, shown after the hero.
// id="more-info" is where the hero's "Find Out More" button scrolls to.
export default function MissionSection() {
  return (
    <section id="more-info" className="mission-section" aria-labelledby="mission-title">
      <DecorShapes shapes={SHAPES} />
      <div className="mission-row">
        {/* Decorative photo card, same style as the hero collage */}
        <div className="mission-photo" aria-hidden="true">
          <img src={missionPhoto} alt="" />
          <span className="mission-tape" />
        </div>

        <div className="mission-inner">
          <h2 id="mission-title">Free Art + Craft Supplies for Everyone!</h2>
          <p>
            We are a community organization for sharing new and gently-used art and craft supplies to build community, spread
            creativity, and encourage sustainability. All of the supplies are shared through community donations, and everyone
            is welcome to participate, regardless of whether you donate.
          </p>
          <a href="#participate" className="nb-button primary mission-cta">Join Us</a>
        </div>
      </div>
    </section>
  )
}
