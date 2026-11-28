import './styles.css'

// "Free Art + Craft Supplies for Everyone!": what the exchange is, shown after the events.
// id="more-info" is where the hero's "Find Out More" button scrolls to.
export default function MissionSection() {
  return (
    <section id="more-info" className="mission-section" aria-labelledby="mission-title">
      <div className="mission-inner">
        <h2 id="mission-title">Free Art + Craft Supplies for Everyone!</h2>
        <p>
          We are a community organization for sharing new and gently-used art and craft supplies to build community, spread
          creativity, and encourage sustainability. All of the supplies are shared through community donations, and everyone
          is welcome to participate, regardless of whether you donate.
        </p>
        <a href="#participate" className="nb-button primary mission-cta">Join Us</a>
      </div>
    </section>
  )
}
