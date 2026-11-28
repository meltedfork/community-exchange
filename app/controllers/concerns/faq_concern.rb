module FaqConcern
  extend ActiveSupport::Concern

  # email: true adds the contact email as a link at the end of the answer
  FAQ_ITEMS = [
    {
      id: "lets-get-crafty",
      question: "What happens at Let's Get Crafty?",
      answer: "It's a free meetup where you can chat with other creatives while working on a craft you bring, or join a beginner session."
    },
    {
      id: "cost",
      question: "How much do art supplies cost at the exchange?",
      answer: "It's all FREE! Come pick out anything you need."
    },
    {
      id: "donate-before",
      question: "Where can I donate supplies before the exchange?",
      answer: "To make arrangements, email",
      email: true
    },
    {
      id: "painted-canvases",
      question: "Do you accept canvases that are already painted on?",
      answer: "Absolutely! Whoever takes it home will turn it into something new."
    },
    {
      id: "leftovers",
      question: "What happens to donations left at the end of the exchange?",
      answer: "We have storage space to keep the supplies between events."
    }
  ].freeze

  private

  def faq_items
    FAQ_ITEMS
  end
end
