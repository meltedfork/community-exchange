import { act, render } from '@testing-library/react'
import EmailSignupForm from '.'

const FORM_ID = 'test-form-id'
const scriptIn = (container) => container.querySelector('script')

describe('EmailSignupForm', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('adds the EmailOctopus script right away when not lazy', () => {
    const { container } = render(<EmailSignupForm formId={FORM_ID} />)
    const script = scriptIn(container)

    expect(script).toHaveAttribute('src', `https://eocampaign1.com/form/${FORM_ID}.js`)
    expect(script).toHaveAttribute('data-form', FORM_ID)
  })

  it('clears the form when it unmounts, so it is not added twice on return', () => {
    const { container, unmount } = render(<EmailSignupForm formId={FORM_ID} />)
    const box = container.firstChild
    expect(scriptIn(box)).not.toBeNull()

    unmount()

    expect(box.innerHTML).toBe('')
  })

  it('when lazy, waits until the form is near the screen', () => {
    let onIntersect
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback) {
          onIntersect = callback
        }
        observe() {}
        disconnect() {}
      }
    )

    const { container } = render(<EmailSignupForm formId={FORM_ID} lazy />)
    expect(scriptIn(container)).toBeNull()

    act(() => onIntersect([{ isIntersecting: true }]))

    expect(scriptIn(container)).not.toBeNull()
  })

  it('when lazy in a browser without IntersectionObserver, loads right away', () => {
    // jsdom has no IntersectionObserver, like some older browsers
    delete window.IntersectionObserver

    const { container } = render(<EmailSignupForm formId={FORM_ID} lazy />)

    expect(scriptIn(container)).not.toBeNull()
  })

  it('adds no script without a form id', () => {
    const { container } = render(<EmailSignupForm />)

    expect(scriptIn(container)).toBeNull()
  })
})
