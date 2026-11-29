import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FaqSection from '.'

const items = [
  { id: 'cost', question: 'How much do supplies cost?', answer: "It's all FREE!" },
  { id: 'donate-before', question: 'Where can I donate supplies?', answer: 'To make arrangements, email', email: true },
]

describe('FaqSection', () => {
  it('renders nothing when there are no questions', () => {
    const { container } = render(<FaqSection items={[]} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('is the #faqs target the FAQs card jumps to', () => {
    render(<FaqSection items={items} />)

    expect(screen.getByRole('region', { name: 'FAQs' })).toHaveAttribute('id', 'faqs')
  })

  it('shows each question as a collapsed button', () => {
    render(<FaqSection items={items} />)

    for (const item of items) {
      expect(screen.getByRole('button', { name: item.question })).toHaveAttribute('aria-expanded', 'false')
    }
    expect(screen.queryByText("It's all FREE!")).not.toBeInTheDocument()
  })

  it('opens and closes an answer when its question is clicked', async () => {
    const user = userEvent.setup()
    render(<FaqSection items={items} />)
    const question = screen.getByRole('button', { name: 'How much do supplies cost?' })

    await user.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText("It's all FREE!")).toBeInTheDocument()

    await user.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'false')
  })

  it('opens with the keyboard too', async () => {
    const user = userEvent.setup()
    render(<FaqSection items={items} />)

    await user.tab()
    expect(screen.getByRole('button', { name: 'How much do supplies cost?' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByText("It's all FREE!")).toBeInTheDocument()
  })

  it('lets more than one answer stay open', async () => {
    const user = userEvent.setup()
    render(<FaqSection items={items} email="hello@example.com" />)

    await user.click(screen.getByRole('button', { name: 'How much do supplies cost?' }))
    await user.click(screen.getByRole('button', { name: 'Where can I donate supplies?' }))

    expect(screen.getByRole('button', { name: 'How much do supplies cost?' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Where can I donate supplies?' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('adds the email link only to answers that ask for it', async () => {
    const user = userEvent.setup()
    render(<FaqSection items={items} email="hello@example.com" />)

    await user.click(screen.getByRole('button', { name: 'How much do supplies cost?' }))
    expect(screen.queryByRole('link')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Where can I donate supplies?' }))
    expect(screen.getByRole('link', { name: 'hello@example.com' })).toHaveAttribute('href', 'mailto:hello@example.com')
  })

  it('skips the email link when there is no email', async () => {
    const user = userEvent.setup()
    render(<FaqSection items={items} />)

    await user.click(screen.getByRole('button', { name: 'Where can I donate supplies?' }))

    expect(screen.getByText('To make arrangements, email')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
