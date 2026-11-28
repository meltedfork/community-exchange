module DonateConcern
  extend ActiveSupport::Concern

  DONATION_EMAIL = SiteInfoConcern::CONTACT_EMAIL

  # color is a name the React side turns into a tile color
  DONATION_CATEGORIES = [
    {
      id: "sewing",
      title: "Sewing & Fabric",
      color: "pink",
      items: [
        "Fabric",
        "Notions (needles, thread, pins, buttons, zippers, bias tape, ribbon)"
      ]
    },
    {
      id: "yarn",
      title: "Yarn & Fiber",
      color: "yellow",
      items: [
        "Yarn",
        "Needles (knitting, crochet, latch hook)"
      ]
    },
    {
      id: "painting",
      title: "Painting",
      color: "blue",
      items: [
        "Canvases",
        "Paints (oil, acrylic, poster, fingerpainting)",
        "Paintbrushes"
      ]
    },
    {
      id: "paper",
      title: "Paper & Drawing",
      color: "green",
      items: [
        "Paper",
        "Sketchbooks",
        "Journaling and scrapbook paper",
        "Pencils, charcoal, pastels",
        "Markers, crayons, coloring books"
      ]
    },
    {
      id: "crafting",
      title: "Crafting & Tools",
      color: "orange",
      items: [
        "Cutting tools",
        "All types of glue",
        "Stickers",
        "Jewelry-making materials",
        "Craft kits"
      ]
    },
    {
      id: "more",
      title: "Books, Kids & More",
      color: "purple",
      items: [
        "Instructional and pattern books",
        "Small toys",
        "School and office supplies"
      ]
    }
  ].freeze

  private

  def donation_categories
    DONATION_CATEGORIES
  end

  def donation_email
    DONATION_EMAIL
  end
end
