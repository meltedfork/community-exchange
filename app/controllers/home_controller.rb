class HomeController < SiteController
  include EventConcern
  include ParticipateConcern
  include DonateConcern
  include FaqConcern

  def show
    render inertia: "Home", props: {
      events: upcoming_events,
      past_events: past_events,
      participate_items: participate_items,
      donation_categories: donation_categories,
      donation_email: donation_email,
      faq_items: faq_items
    }
  end
end
