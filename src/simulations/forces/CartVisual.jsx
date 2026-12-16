
function CartVisual({ position, mass, trackLength }) {
  const pixelPosition = 50 + (position / trackLength) * 500

  return (
    <div className="cart-visual">
      <svg
        viewBox="0 0 600 220"
        role="img"
        aria-label={`Cart at ${position.toFixed(2)} meters`}
      >
        <defs>
          <pattern
            id="cart-grid"
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M25 0 H0 V25"
              fill="none"
              stroke="var(--border)"
            />
          </pattern>
        </defs>

        {/* Background grid */}
        <rect
          width="600"
          height="180"
          fill="url(#cart-grid)"
        />

        {/* Track */}
        <line
          x1="20"
          y1="160"
          x2="580"
          y2="160"
          stroke="var(--muted)"
          strokeWidth="2"
        />

        {/* Distance markers */}
        {[0, 1, 2, 3, 4, 5].map((marker) => (
          <g key={marker}>
            <line
              x1={50 + marker * 100}
              y1="160"
              x2={50 + marker * 100}
              y2="170"
              stroke="var(--muted)"
            />

            <text
              x={50 + marker * 100}
              y="188"
              textAnchor="middle"
              fill="var(--muted)"
              fontSize="12"
            >
              {Number((marker * trackLength / 5).toFixed(1))}
            </text>
          </g>
        ))}

        {/* Moving cart */}
        <g transform={`translate(${pixelPosition}, 0)`}>
          <rect
            x="-30"
            y="110"
            width="60"
            height="40"
            rx="6"
            fill="var(--surface)"
            stroke="var(--accent)"
            strokeWidth="2"
          />

          <circle
            cx="-18"
            cy="154"
            r="6"
            fill="var(--muted)"
          />

          <circle
            cx="18"
            cy="154"
            r="6"
            fill="var(--muted)"
          />

          <text
            x="0"
            y="135"
            textAnchor="middle"
            fill="var(--text)"
            fontSize="14"
          >
            {mass} kg
          </text>
        </g>

        <text
          x="300"
          y="210"
          textAnchor="middle"
          fill="var(--muted)"
          fontSize="12"
        >
          Position (m)
        </text>
      </svg>
    </div>
  )
}

export default CartVisual
