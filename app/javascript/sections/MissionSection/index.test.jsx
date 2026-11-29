import { render, screen } from '@testing-library/react'
import MissionSection from '.'

describe('MissionSection', () => {
  it('is the #more-info target the hero button scrolls to', () => {
    render(<MissionSection />)

    const section = screen.getByRole('region', { name: 'Free Art + Craft Supplies for Everyone!' })
    expect(section).toHaveAttribute('id', 'more-info')
  })

  it('has a "Join Us" button that jumps to How To Participate', () => {
    render(<MissionSection />)

    expect(screen.getByRole('link', { name: 'Join Us' })).toHaveAttribute('href', '#participate')
  })

  it('hides the decorative photo from screen readers', () => {
    render(<MissionSection />)

    expect(screen.queryAllByRole('img')).toHaveLength(0)
  })
})
