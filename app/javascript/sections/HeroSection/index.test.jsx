import { render, screen } from '@testing-library/react'
import HeroSection from '.'

describe('HeroSection', () => {
  it('uses the logo as the h1, named by its alt text', () => {
    render(<HeroSection />)

    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1).toHaveAccessibleName('The Community Exchange')
    expect(screen.getByRole('region', { name: 'The Community Exchange' })).toBeInTheDocument()
  })

  it('has a "Find Out More" button that jumps to the mission section', () => {
    render(<HeroSection />)

    expect(screen.getByRole('link', { name: 'Find Out More' })).toHaveAttribute('href', '#more-info')
  })

  it('hides the photo collage from screen readers, leaving only the logo image', () => {
    render(<HeroSection />)

    expect(screen.getAllByRole('img')).toHaveLength(1)
  })
})
