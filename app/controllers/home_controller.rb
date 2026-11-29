class HomeController < SiteController
  include EventConcern

  def show
    render inertia: "Home", props: {
      events: upcoming_events,
      past_events: past_events,
      donation_categories: DonationCategory.all,
      donation_email: Rails.configuration.x.site.email,
      faq_items: FaqItem.all
    }
  end
end
