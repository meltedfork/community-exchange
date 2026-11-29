import React, { useEffect, useState } from 'react'

// items: { href, label, ariaLabel?, linkClassName?, itemClassName?, current?, inertia?, external? }
// inertia: true  -> rendered with linkComponent (e.g. Inertia's <Link>) for in-app pages
// external: true -> plain <a> that opens in a new tab
// otherwise      -> plain <a> (full page load, e.g. old ERB pages)
export default function Navbar({
  brand,
  items = [],
  className = '',
  toggleLabel = 'Menu',
  toggleAriaLabel = 'Toggle navigation',
  linkComponent: LinkComponent = 'a',
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const classes = ['nb-navbar', className].filter(Boolean).join(' ')

  return (
    <nav className={classes} aria-label="Primary">
      <div className="nb-navbar-row">
        <div className="nb-navbar-brand">{brand}</div>
        <button
          type="button"
          className="nb-navbar-toggle"
          aria-expanded={open}
          aria-controls="nb-navbar-menu"
          aria-label={toggleAriaLabel}
          onClick={() => setOpen((prev) => !prev)}
        >
          {toggleLabel}
        </button>
      </div>
      <ul id="nb-navbar-menu" className={`nb-navbar-menu${open ? ' is-open' : ''}`}>
        {items.map((item) => {
          const Tag = item.inertia ? LinkComponent : 'a'
          return (
            <li key={item.href} className={item.itemClassName}>
              <Tag
                href={item.href}
                aria-current={item.current ? 'page' : undefined}
                aria-label={item.ariaLabel}
                className={item.linkClassName}
                onClick={() => setOpen(false)}
                {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {item.label}
                {item.external && <span className="nb-visually-hidden"> (opens in a new tab)</span>}
              </Tag>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
