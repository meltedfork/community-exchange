import { Head } from '@inertiajs/react'
import HeroSection from '~/sections/HeroSection'
import EventsSection from '~/sections/EventsSection'
import PastEventsSection from '~/sections/PastEventsSection'
import MissionSection from '~/sections/MissionSection'
import ParticipateSection from '~/sections/ParticipateSection'
import DonateSection from '~/sections/DonateSection'
import FaqSection from '~/sections/FaqSection'
import SignupSection from '~/sections/SignupSection'
import SiteLayout from '~/layouts/SiteLayout'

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
      <HeroSection />

      <MissionSection />
      <ParticipateSection items={participate_items} />

      <EventsSection events={events} />
      <SignupSection />
      <PastEventsSection events={past_events} />

      <DonateSection categories={donation_categories} email={donation_email} />
      <FaqSection items={faq_items} email={donation_email} />
    </>
  )
}

Home.layout = (page) => <SiteLayout>{page}</SiteLayout>
