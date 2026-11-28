# Contact details and links used across the whole site (footer, donate, FAQs).
# SiteController shares these with every Inertia page as the `site` prop.
module SiteInfoConcern
  extend ActiveSupport::Concern

  CONTACT_EMAIL = "info@communityexchange.art"

  SITE_INFO = {
    name: "The Community Exchange",
    email: CONTACT_EMAIL,
    facebook_url: "https://www.facebook.com/communityartsupplyexchange",
    instagram_url: "https://www.instagram.com/artsupplyexchange/",
    unsubscribe_url: "https://art.us21.list-manage.com/unsubscribe?u=8e8bfbe077cafe39e62a14d2c&id=c608b4cd7a&t=1"
  }.freeze

  private

  def site_info
    SITE_INFO
  end
end
