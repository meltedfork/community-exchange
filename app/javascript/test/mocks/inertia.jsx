// Stand-in for @inertiajs/react in tests. Use it in a test file with:
//   vi.mock('@inertiajs/react', () => import('~/test/mocks/inertia'))
// then set the current page with mockPage({ url, props }).

let page = { url: '/', props: {} }

export function mockPage(next = {}) {
  page = { url: '/', props: {}, ...next }
}

export const usePage = () => page

// Renders a normal link, marked so tests can tell in-site Inertia links apart
export function Link({ href, children, ...props }) {
  return (
    <a href={href} data-inertia-link="" {...props}>
      {children}
    </a>
  )
}

// router.on(...) returns an unsubscribe function, like the real one.
// emitRouterEvent('navigate') fires the registered handlers.
const handlers = {}

export const router = {
  on(event, handler) {
    ;(handlers[event] ||= new Set()).add(handler)
    return () => handlers[event].delete(handler)
  },
}

export function emitRouterEvent(event, detail = {}) {
  handlers[event]?.forEach((handler) => handler({ detail }))
}

// Sets the tab title like the real <Head title> does, so tests can check it
export function Head({ title }) {
  if (title) document.title = title
  return null
}
