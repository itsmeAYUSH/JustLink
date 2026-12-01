/* Drawing units: the letters are set at 100, and these are Montserrat ExtraBold's sizes. */
const WIDTH = 375.5;
/** The baseline, which is also the bottom of the drawing. */
const HEIGHT = 82;

/**
 * "justlink", as wide as its column, with every letter standing on the bottom edge. A
 * font's "j" hangs below that line, so this one is drawn by hand: its tail turns left
 * along it, like the logo's. The letters are a window onto the three colours, which
 * slide past behind them. Decorative, so screen readers skip it.
 */
export function BigName() {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true" className="name-rise block h-auto w-full select-none">
      <defs>
        <linearGradient id="name-paint" gradientUnits="userSpaceOnUse" x1="0" x2={WIDTH} spreadMethod="repeat">
          <stop offset="0" style={{ stopColor: "var(--color-primary)" }} />
          <stop offset="0.33" style={{ stopColor: "var(--color-secondary)" }} />
          <stop offset="0.66" style={{ stopColor: "var(--color-accent)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-primary)" }} />
        </linearGradient>
        <mask id="name-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
          {/* The j: its dot, then the stem and tail as one thick line. */}
          <ellipse cx="22" cy="11.2" rx="12.5" ry="10.2" fill="#fff" />
          <path d="M22 27V57.5A14 14 0 0 1 8 71.5H0" fill="none" stroke="#fff" strokeWidth="21" />
          <text x="34.7" y={HEIGHT} fill="#fff" fontSize="100" fontWeight="800" letterSpacing="-5" textLength="333.5">
            ustlink
          </text>
        </mask>
      </defs>
      <g mask="url(#name-mask)">
        {/* Twice as wide as the drawing, so it can slide a full turn and start over. */}
        <rect width={WIDTH * 2} height={HEIGHT} fill="url(#name-paint)" className="name-colours" />
      </g>
    </svg>
  );
}
