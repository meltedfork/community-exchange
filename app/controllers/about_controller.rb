class AboutController < SiteController
  def show
    render inertia: "About"
  end
end
