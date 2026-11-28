# FAQs from config/content/faq_items.yml.
# Read on every call, so edits show up on reload without a restart.
class FaqItem
  FILE = Rails.root.join("config/content/faq_items.yml")

  def self.all
    YAML.load_file(FILE, symbolize_names: true)
  end
end
