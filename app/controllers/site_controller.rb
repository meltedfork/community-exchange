class SiteController < ApplicationController
  layout "site"

  # Contact details and links from config/site.yml, available on every
  # Inertia page as props.site
  inertia_share do
    { site: Rails.configuration.x.site.to_h }
  end
end
