Rails.application.routes.draw do
  # For details on the DSL available within this file, see https://guides.rubyonrails.org/routing.html
  root "home#show"

  get "about", to: "about#show"
  get "signup", to: "signup#show"
  get "hello", to: "hello#show"

  # Old URLs (flyers, bookmarks, search results) go to their new pages
  get "home", to: redirect("/")
  get "pages/landing", to: redirect("/")
  get "pages/about", to: redirect("/about")
  get "pages/signup", to: redirect("/signup")
end
