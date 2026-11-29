import './styles.css'

// Decorative paper-cutout shapes scattered around a section.
// The parent section needs `position: relative; isolation: isolate;` so the
// shapes sit above its background but behind its content.
//
// shapes: [{ type, color, size, rotate, top/right/bottom/left, hideOnPhone }]
//   type:  circle | square | triangle | half | plus | squiggle
//   color: yellow | pink | green | blue | orange | purple | teal
//   size:  px; position values are any CSS length, e.g. '8%' or '-20px'
const PATHS = {
  circle: <circle cx="50" cy="50" r="44" />,
  square: <rect x="8" y="8" width="84" height="84" rx="6" />,
  triangle: <polygon points="50,8 94,90 6,90" />,
  half: <path d="M6 70a44 44 0 0 1 88 0z" />,
  plus: <path d="M38 6h24v32h32v24H62v32H38V62H6V38h32z" />,
  squiggle: <path d="M6 60c12-28 24-28 36 0s24 28 36 0 12-20 16-14" fill="none" strokeWidth="14" />,
}

export default function DecorShapes({ shapes = [] }) {
  return (
    <div className="decor-shapes" aria-hidden="true">
      {shapes.map((shape, i) => {
        const { type = 'circle', color = 'yellow', size = 60, rotate = 0, hideOnPhone, ...position } = shape
        return (
          <svg
            key={i}
            className={`decor-shape decor-${color}${hideOnPhone ? ' decor-hide-phone' : ''}`}
            viewBox="0 0 100 100"
            style={{ ...position, width: size, height: size, transform: `rotate(${rotate}deg)` }}
          >
            {PATHS[type]}
          </svg>
        )
      })}
    </div>
  )
}
