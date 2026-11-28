import { render } from '@testing-library/react'
import DecorShapes from '.'

describe('DecorShapes', () => {
  it('is hidden from screen readers', () => {
    const { container } = render(<DecorShapes shapes={[{ type: 'circle' }]} />)

    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
  })

  it('draws one svg per shape', () => {
    const { container } = render(
      <DecorShapes shapes={[{ type: 'circle' }, { type: 'triangle' }, { type: 'plus' }]} />
    )

    expect(container.querySelectorAll('svg')).toHaveLength(3)
  })

  it('applies color, size, rotation and position', () => {
    const { container } = render(
      <DecorShapes shapes={[{ type: 'square', color: 'pink', size: 70, rotate: 15, top: '8%', right: '2%' }]} />
    )
    const svg = container.querySelector('svg')

    expect(svg).toHaveClass('decor-shape', 'decor-pink')
    expect(svg.style.width).toBe('70px')
    expect(svg.style.height).toBe('70px')
    expect(svg.style.transform).toBe('rotate(15deg)')
    expect(svg.style.top).toBe('8%')
    expect(svg.style.right).toBe('2%')
  })

  it('marks shapes that should hide on phones', () => {
    const { container } = render(
      <DecorShapes shapes={[{ type: 'circle', hideOnPhone: true }, { type: 'circle' }]} />
    )
    const [first, second] = container.querySelectorAll('svg')

    expect(first).toHaveClass('decor-hide-phone')
    expect(second).not.toHaveClass('decor-hide-phone')
  })

  it('renders nothing extra when there are no shapes', () => {
    const { container } = render(<DecorShapes />)

    expect(container.querySelectorAll('svg')).toHaveLength(0)
  })

  it('does not crash on an unknown shape type', () => {
    const { container } = render(<DecorShapes shapes={[{ type: 'blob' }]} />)

    expect(container.querySelectorAll('svg')).toHaveLength(1)
    expect(container.querySelector('svg')).toBeEmptyDOMElement()
  })
})
