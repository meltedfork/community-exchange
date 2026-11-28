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
    unsubscribe_url: "https://eocampaign1.com/unsubscribe/dummy?p=5a3c7280-e5c0-11f1-9148-2959b78bdf53&pt=campaign&t=1795884435&s=3daa6423e29876cf3eb668b3ab0fd6781cf1ffedb2858e1de19f4db1afc73df7"
  }.freeze

  private

  def site_info
    SITE_INFO
  end
end
