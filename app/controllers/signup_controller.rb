class SignupController < SiteController
  def show
    render inertia: "Signup"
  end
end
