export function AppIcon({ size = 512 }: { size?: number }) {
  /*
   * Layout grid (viewBox 512×512)
   * ─────────────────────────────────────────────────────────
   * Left  support : x=72,  w=14  → inner right edge = 86
   * Right support : x=426, w=14  → inner left  edge = 426
   * Uniform gap g = 10 px  (support↔box, shelf↔box, box↔box)
   *
   * Box left  = 86  + 10 = 96
   * Box right = 426 - 10 = 416
   * Available  = 320 px → 3 boxes × 100 + 2 gaps × 10 = 320 ✓
   *
   * Box x positions: 96 | 206 | 316
   *
   * Vertical (supports y=92…412, height=320):
   *   Row1 boxes  : y=102, h=80   bottom=182
   *   shelf 1     : y=192, h=10   bottom=202
   *   Row2 boxes  : y=212, h=70   bottom=282
   *   shelf 2     : y=292, h=10   bottom=302
   *   Row3 boxes  : y=312, h=70   bottom=382
   *   shelf 3     : y=392, h=10   bottom=402
   *   bottom gap  : 402…412 = 10 ✓
   *
   * All gaps (vertical & horizontal) = 10 px
   * ─────────────────────────────────────────────────────────
   */

  // Box x centres (used for shapes)
  const cx1 = 146; // 96+50
  const cx2 = 256; // 206+50
  const cx3 = 366; // 316+50

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Background gradient */}
        <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="512" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#162952" />
          <stop offset="100%" stopColor="#090F1E" />
        </linearGradient>

        {/* Teal glow on center "S" box */}
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Overall icon drop-shadow */}
        <filter id="iconShadow" x="-8%" y="-4%" width="116%" height="120%">
          <feDropShadow dx="0" dy="6" stdDeviation="18" floodColor="#000000" floodOpacity="0.35" />
        </filter>

        {/* Shelf glow */}
        <filter id="shelfGlow" x="-5%" y="-120%" width="110%" height="340%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Rounded-square clip */}
        <clipPath id="iconClip">
          <rect width="512" height="512" rx="114" />
        </clipPath>

        {/* Top highlight */}
        <radialGradient id="topHighlight" cx="50%" cy="0%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>

        {/* Bottom ambient */}
        <linearGradient id="bottomFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0FB8A8" stopOpacity="0" />
          <stop offset="100%" stopColor="#0FB8A8" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Drop shadow layer */}
      <g filter="url(#iconShadow)">
        <rect width="512" height="512" rx="114" fill="url(#bgGrad)" />
      </g>

      {/* Clipped icon body */}
      <g clipPath="url(#iconClip)">
        {/* Background */}
        <rect width="512" height="512" fill="url(#bgGrad)" />

        {/* Subtle top highlight */}
        <rect x="0" y="0" width="512" height="180" fill="url(#topHighlight)" opacity="0.04" />

        {/* ═══════════════════════════════════════
            RACK STRUCTURE
            Left  support: x=72, w=14, y=92…412
            Right support: x=426, w=14, y=92…412
            Shelves span full rack: x=72, w=368
            ─────────────────────────────────── */}
        <rect x="72"  y="92" width="14" height="320" rx="7" fill="#1C3666" />
        <rect x="426" y="92" width="14" height="320" rx="7" fill="#1C3666" />

        {/* Shelf 1 — y=192 */}
        <rect x="72" y="192" width="368" height="10" rx="5" fill="#0FB8A8" opacity="0.8" filter="url(#shelfGlow)" />
        {/* Shelf 2 — y=292 */}
        <rect x="72" y="292" width="368" height="10" rx="5" fill="#0FB8A8" opacity="0.8" filter="url(#shelfGlow)" />
        {/* Shelf 3 — y=392 */}
        <rect x="72" y="392" width="368" height="10" rx="5" fill="#0FB8A8" opacity="0.8" filter="url(#shelfGlow)" />

        {/* ═══════════════════════════════════════
            ROW 1 — SHAPES  (y=102, h=80)
            Box width=100, gap=10, same on all sides
            ─────────────────────────────────── */}

        {/* BOX 1-1: white bg + teal filled SQUARE inside */}
        <rect x="96" y="102" width="100" height="80" rx="10" fill="white" opacity="0.88" />
        {/* inner square: 50×50, centered at (146,142) */}
        <rect x="121" y="117" width="50" height="50" rx="5" fill="#14C2B0" opacity="0.9" />

        {/* BOX 1-2: teal bg + white filled CIRCLE inside */}
        <rect x="206" y="102" width="100" height="80" rx="10" fill="#14C2B0" opacity="0.85" />
        {/* inner circle r=27, centered at (256,142) */}
        <circle cx="256" cy="142" r="27" fill="white" opacity="0.92" />

        {/* BOX 1-3: white bg + teal filled TRIANGLE inside */}
        <rect x="316" y="102" width="100" height="80" rx="10" fill="white" opacity="0.88" />
        {/* equilateral triangle, centered at (366,142)
            apex=(366,114), base-left=(341,172), base-right=(391,172) */}
        <polygon
          points={`${cx3},114 ${cx3 - 26},172 ${cx3 + 26},172`}
          fill="#14C2B0"
          opacity="0.9"
        />

        {/* ═══════════════════════════════════════
            ROW 2 — BOXES  (y=212, h=70, w=100)
            ─────────────────────────────────── */}

        {/* Box 2-1: muted white */}
        <rect x="96"  y="212" width="100" height="70" rx="10" fill="white" opacity="0.60" />
        {/* Subtle mid line */}
        <line x1="106" y1="247" x2="186" y2="247" stroke="#CBD5E1" strokeWidth="1.5" opacity="0.55" />

        {/* Box 2-2: CENTER — teal, "S" letter */}
        <rect x="206" y="212" width="100" height="70" rx="10" fill="#0DB8A8" filter="url(#glow)" />

        {/* Box 2-3: muted white */}
        <rect x="316" y="212" width="100" height="70" rx="10" fill="white" opacity="0.60" />
        {/* Subtle mid line */}
        <line x1="326" y1="247" x2="406" y2="247" stroke="#CBD5E1" strokeWidth="1.5" opacity="0.55" />

        {/* ═══════════════════════════════════════
            ROW 3 — BOXES  (y=312, h=70, w=100)
            Same size as Row 2 boxes
            ─────────────────────────────────── */}

        {/* Box 3-1: teal */}
        <rect x="96"  y="312" width="100" height="70" rx="10" fill="#14C2B0" opacity="0.72" />
        {/* Box 3-2: muted white */}
        <rect x="206" y="312" width="100" height="70" rx="10" fill="white"   opacity="0.55" />
        {/* Subtle mid line */}
        <line x1="216" y1="347" x2="296" y2="347" stroke="#CBD5E1" strokeWidth="1.5" opacity="0.50" />
        {/* Box 3-3: teal */}
        <rect x="316" y="312" width="100" height="70" rx="10" fill="#14C2B0" opacity="0.72" />

        {/* Ambient bottom glow */}
        <rect x="0" y="360" width="512" height="152" fill="url(#bottomFade)" opacity="0.22" />
      </g>
    </svg>
  );
}