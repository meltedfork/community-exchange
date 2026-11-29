import { useEffect, useRef, useState } from 'react'
import './styles.css'

// EmailOctopus embed. React doesn't run <script> tags written in JSX, so the
// embed script is added when this mounts. The script draws the form right
// where it is placed, inside this container.
//
// lazy: wait until the form is about to scroll into view before loading
// EmailOctopus, so pages that only show it further down stay quick.
export default function EmailSignupForm({ formId, lazy = false }) {
  const containerRef = useRef(null)
  const [ready, setReady] = useState(!lazy)

  useEffect(() => {
    if (ready) return
    const container = containerRef.current
    if (!container || !('IntersectionObserver' in window)) {
      setReady(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReady(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' }
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [ready])

  useEffect(() => {
    const container = containerRef.current
    if (!ready || !container || !formId) return

    const script = document.createElement('script')
    script.async = true
    script.src = `https://eocampaign1.com/form/${formId}.js`
    script.dataset.form = formId
    container.appendChild(script)

    // Clear the form when leaving the page, so it isn't added twice on return
    return () => {
      container.innerHTML = ''
    }
  }, [ready, formId])

  return <div ref={containerRef} className="email-signup-form" />
}
