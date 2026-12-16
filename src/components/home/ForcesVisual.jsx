
function ForcesVisual() {
  return (
    <div className="hero-visual">
      <span className="eyebrow">
        NEWTON'S SECOND LAW
      </span>

      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label="Free-body diagram of a block on a frictionless surface"
      >
        <defs>
          <pattern
            id="force-grid"
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 25 0 L 0 0 0 25"
              fill="none"
              stroke="var(--border)"
            />
          </pattern>
        </defs>

        {/* Background grid */}
        <rect
          width="400"
          height="300"
          fill="url(#force-grid)"
        />

        {/* Surface */}
        <line
          x1="25"
          y1="210"
          x2="375"
          y2="210"
          stroke="var(--muted)"
          strokeWidth="1.5"
        />

        {/* Object */}
        <rect
          x="120"
          y="130"
          width="100"
          height="80"
          rx="6"
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="2"
        />

        <text
          x="170"
          y="176"
          textAnchor="middle"
          fill="var(--text)"
          fontSize="18"
        >
          5 kg
        </text>

        {/* Applied force */}
        <path
          d="M220 170 H330
             M320 162 L330 170 L320 178"
          stroke="var(--accent)"
          strokeWidth="3"
          fill="none"
        />

        <text
          x="275"
          y="150"
          textAnchor="middle"
          fill="var(--accent)"
          fontSize="16"
        >
          20 N
        </text>

        {/* Normal force */}
        <path
          d="M170 130 V50
             M162 60 L170 50 L178 60"
          stroke="var(--muted)"
          strokeWidth="2"
          fill="none"
        />

        <text
          x="170"
          y="35"
          textAnchor="middle"
          fill="var(--muted)"
        >
          Normal force
        </text>

        {/* Gravitational force */}
        <path
          d="M170 210 V290
             M162 280 L170 290 L178 280"
          stroke="var(--muted)"
          strokeWidth="2"
          fill="none"
        />

        <text
          x="185"
          y="270"
          fill="var(--muted)"
        >
          Weight
        </text>

      </svg>

      <div className="visual-equation">
        <h2>ΣF = ma</h2>
        <p>ΣF = 20 N = 5 kg × 4 m/s²</p>
        </div>
    </div>
  )
}

export default ForcesVisual
