import heroLogo from '~/images/art_supplies_logo.png'
import heroPhoto from '~/images/art_supplies_bkgrd.png'
import swapTable from '~/images/swap-table.jpg'
import yarnBin from '~/images/yarn-bin.jpg'
import DecorShapes from '~/components/DecorShapes'
import './styles.css'

// Faded shapes behind the logo, where the jar used to be
const SHAPES = [
  { type: 'circle', color: 'blue', size: 220, top: '16%', left: '-8%' },
  { type: 'half', color: 'yellow', size: 130, bottom: '-1.5rem', left: '38%', rotate: -8, hideOnPhone: true },
]

// Top of the homepage. The <h1> is the logo image; its alt text is the page heading.
export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <DecorShapes shapes={SHAPES} />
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
        <div className="hero-block hero-block-yellow" />
        <div className="hero-block hero-block-blue" />
        <div className="hero-block hero-block-green" />
        <div className="hero-block hero-block-pink" />
        <div className="hero-block hero-block-triangle" />
      </div>
    </section>
  )
}
