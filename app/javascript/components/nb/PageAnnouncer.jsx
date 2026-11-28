import React, { useEffect, useRef, useState } from 'react'
import { router } from '@inertiajs/react'

export default function PageAnnouncer() {
  const [message, setMessage] = useState('')
  const firstLoad = useRef(true)

  useEffect(() => {
    const removeListener = router.on('navigate', () => {
      // Inertia also fires this on the first load; only announce real page changes
      if (firstLoad.current) {
        firstLoad.current = false
        return
      }

      const title = document.title || 'Page updated'
      setMessage(title)

      const main = document.getElementById('main')
      if (main) {
        main.focus()
      }
    })

    return () => removeListener?.()
  }, [])

  return (
    <div className="nb-visually-hidden" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  )
}
