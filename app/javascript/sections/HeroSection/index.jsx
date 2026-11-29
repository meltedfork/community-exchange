import heroLogo from '~/images/art_supplies_logo.png'
import heroPhoto from '~/images/art_supplies_bkgrd.png'
import swapTable from '~/images/swap-table.jpg'
import yarnBin from '~/images/yarn-bin.jpg'
import DecorShapes from '~/components/DecorShapes'
import './styles.css'

// Faded background shapes (components/DecorShapes), same style as every
// section. Positions are relative to the whole hero: the logo column is the
// left half, the photo collage the right half.
const SHAPES = [
  // behind the logo
  { type: 'circle', color: 'blue', size: 220, top: '16%', left: '-4%' },
  { type: 'half', color: 'yellow', size: 130, bottom: '1rem', left: '17%', rotate: -8, hideOnPhone: true },
  // behind the photo collage
  { type: 'square', color: 'green', size: 110, top: '18%', left: '55%', rotate: 12, hideOnPhone: true },
  { type: 'circle', color: 'yellow', size: 120, top: '38%', right: '1%', hideOnPhone: true },
  { type: 'square', color: 'teal', size: 100, top: '22%', left: '47%', rotate: -18, hideOnPhone: true },
  { type: 'squiggle', color: 'pink', size: 140, top: '61%', right: '6%', rotate: -18, hideOnPhone: true },
  { type: 'triangle', color: 'yellow', size: 130, top: '70%', left: '54%', rotate: -6, hideOnPhone: true },
]

// Top of the homepage. The <h1> is the logo image; its alt text is the page heading.
export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <DecorShapes shapes={SHAPES} />
      <div className="hero-copy">
        <p className="hero-sticker">Free art supplies</p>
        <div className="hero-logo-wrap">
          <h1 id="hero-title" className="hero-title">
            <img
              src={heroLogo}
              alt="The Community Exchange"
              className="hero-logo"
              width="646"
              height="584"
            />
          </h1>
        </div>
        <p className="hero-tagline">
          Supporting <span className="hero-mark hero-mark-yellow">Creativity</span> and Connecting our{' '}
          <span className="hero-mark hero-mark-pink">Community</span>
        </p>
        <a href="#more-info" className="nb-button primary hero-cta">
          Find Out More
        </a>
      </div>

      <div className="hero-collage" aria-hidden="true">
        <div className="hero-photo hero-photo-1">
          <img src={heroPhoto} alt="" />
          <span className="hero-tape" />
        </div>
        <div className="hero-photo hero-photo-2">
          <img src={swapTable} alt="" />
          <span className="hero-tape" />
        </div>
        <div className="hero-photo hero-photo-3">
          <img src={yarnBin} alt="" />
          <span className="hero-tape" />
        </div>
      </div>
    </section>
  )
}
