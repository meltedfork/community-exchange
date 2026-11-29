import { render, screen, within } from '@testing-library/react'
import DonateSection from '.'

const categories = [
  { id: 'yarn', title: 'Yarn & Fiber', color: 'yellow', items: ['Yarn', 'Knitting needles'] },
  { id: 'paper', title: 'Paper', color: 'pink', items: ['Cardstock'] },
]

describe('DonateSection', () => {
  it('is the #donations target the "Donate Supplies" card jumps to', () => {
    render(<DonateSection categories={categories} email="hello@example.com" />)

    expect(screen.getByRole('region', { name: 'How To Donate' })).toHaveAttribute('id', 'donations')
  })

  it('links to the next event for drop-offs', () => {
    render(<DonateSection categories={categories} />)

    expect(screen.getByRole('link', { name: 'next event' })).toHaveAttribute('href', '#next-event')
  })

  it('shows an email button when there is an email', () => {
    render(<DonateSection categories={categories} email="hello@example.com" />)

    expect(screen.getByRole('link', { name: 'Email hello@example.com' })).toHaveAttribute('href', 'mailto:hello@example.com')
  })

  it('leaves out the email button when there is no email', () => {
    render(<DonateSection categories={categories} />)

    expect(screen.queryByRole('link', { name: /^Email/ })).not.toBeInTheDocument()
  })

  it('lists each category with its items, under "What To Donate"', () => {
    render(<DonateSection categories={categories} />)
    const list = screen.getByRole('list', { name: 'What To Donate' })
    const yarn = within(list).getByRole('heading', { level: 3, name: 'Yarn & Fiber' }).closest('li')

    expect(within(list).getAllByRole('heading', { level: 3 })).toHaveLength(2)
    expect(within(yarn).getByText('Yarn')).toBeInTheDocument()
    expect(within(yarn).getByText('Knitting needles')).toBeInTheDocument()
    expect(within(yarn).queryByText('Cardstock')).not.toBeInTheDocument()
  })
})
