# What To Donate tiles from config/content/donation_categories.yml.
# Read on every call, so edits show up on reload without a restart.
class DonationCategory
  FILE = Rails.root.join("config/content/donation_categories.yml")

  def self.all
    YAML.load_file(FILE, symbolize_names: true)
  end
end
