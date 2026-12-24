export function GitaZLogo({ className = '' }) {
  return (
    <span className={`gitaz-logo ${className}`.trim()} aria-label="GitaZ">
      <svg
        viewBox="0 0 98 36"
        width="82"
        height="30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
        className="gitaz-logo-svg"
      >
        {/* Gita wordmark */}
        <text
          x="1"
          y="26.5"
          fill="currentColor"
          style={{
            fontFamily: "var(--font-serif, 'Cormorant Garamond', Georgia, serif)",
            fontSize: '30px',
            fontWeight: 600,
            letterSpacing: '0.02em',
          }}
        >
          Gita
        </text>

        {/* Overlapping stylized Z in dynamic chapter accent */}
        <path
          d="M55 9.5H83.5L58.5 29.5H86"
          stroke="var(--accent)"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="gitaz-logo-z"
        />
        <circle cx="88.5" cy="29.5" r="2.2" fill="var(--accent)" className="gitaz-logo-dot" />
      </svg>
    </span>
  );
}
