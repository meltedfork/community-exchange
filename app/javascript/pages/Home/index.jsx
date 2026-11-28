import { Head } from '@inertiajs/react'
import EventsSection from '~/sections/EventsSection'
import PastEventsSection from '~/sections/PastEventsSection'
import MissionSection from '~/sections/MissionSection'
import ParticipateSection from '~/sections/ParticipateSection'
import DonateSection from '~/sections/DonateSection'
import FaqSection from '~/sections/FaqSection'
import SiteLayout from '~/layouts/SiteLayout'
import heroPhoto from '~/images/art_supplies_bkgrd.png'
import swapTable from '~/images/swap-table.jpg'
import yarnBin from '~/images/yarn-bin.jpg'
import './styles.css'
import heroLogo from '~/images/art_supplies_logo.png'

export default function Home({
  events = [],
  past_events = [],
  participate_items = [],
  donation_categories = [],
  donation_email,
  faq_items = [],
}) {
  return (
    <>
      <Head title="The Community Exchange" />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-sticker">Free art supplies</p>
          <div className="hero-jar">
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
            Supporting Creativity and Connecting our Community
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

      <EventsSection events={events} />
      <PastEventsSection events={past_events} />

      <MissionSection />

      <ParticipateSection items={participate_items} />
      <DonateSection categories={donation_categories} email={donation_email} />
      <FaqSection items={faq_items} email={donation_email} />

    </>
  )
}

Home.layout = (page) => <SiteLayout>{page}</SiteLayout>
