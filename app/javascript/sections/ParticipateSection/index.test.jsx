import { render, screen, within } from '@testing-library/react'
import ParticipateSection from '.'

describe('ParticipateSection', () => {
  it('is the #participate target the "Join Us" button scrolls to', () => {
    render(<ParticipateSection />)

    expect(screen.getByRole('region', { name: 'How To Participate' })).toHaveAttribute('id', 'participate')
  })

  it('has one card link per way to take part', () => {
    render(<ParticipateSection />)
    const section = screen.getByRole('region', { name: 'How To Participate' })

    expect(within(section).getAllByRole('link')).toHaveLength(4)
    expect(within(section).getByRole('link', { name: /^Attend an Exchange/ })).toHaveAttribute('href', '#next-event')
    expect(within(section).getByRole('link', { name: /^Donate Supplies/ })).toHaveAttribute('href', '#donations')
    expect(within(section).getByRole('link', { name: /^FAQs/ })).toHaveAttribute('href', '#faqs')
  })

  it('opens Donate Funds in a new tab and says so to screen readers', () => {
    render(<ParticipateSection />)

    const link = screen.getByRole('link', { name: /^Donate Funds.*\(opens in a new tab\)$/ })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  })

  it('keeps in-page cards in the same tab', () => {
    render(<ParticipateSection />)

    expect(screen.getByRole('link', { name: /^Attend an Exchange/ })).not.toHaveAttribute('target')
  })

  it('gives each card a heading', () => {
    render(<ParticipateSection />)

    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles).toEqual(['Attend an Exchange', 'Donate Supplies', 'Donate Funds', 'FAQs'])
  })
})
