class SiteController < ApplicationController
  include SiteInfoConcern

  layout "site"

  # Available on every Inertia page as props.site
  inertia_share do
    { site: site_info }
  end
end
