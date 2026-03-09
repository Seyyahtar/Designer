import { useState } from "react";
import { AppIcon } from "./components/AppIcon";

const SIZES = [
  { label: "1024px", value: 1024, desc: "App Store / Play Store" },
  { label: "512px",  value: 512,  desc: "Standard" },
  { label: "180px",  value: 180,  desc: "iOS Home Screen" },
  { label: "76px",   value: 76,   desc: "iPad" },
  { label: "48px",   value: 48,   desc: "Android MDPI" },
  { label: "32px",   value: 32,   desc: "Favicon" },
];

const RAW_SVG = `<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="512" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#162952"/>
      <stop offset="100%" stop-color="#090F1E"/>
    </linearGradient>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="6" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="iconShadow" x="-8%" y="-4%" width="116%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="18" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
    <filter id="shelfGlow" x="-5%" y="-120%" width="110%" height="340%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="iconClip">
      <rect width="512" height="512" rx="114"/>
    </clipPath>
    <radialGradient id="topHighlight" cx="50%" cy="0%" r="70%">
      <stop offset="0%" stop-color="white" stop-opacity="1"/>
      <stop offset="100%" stop-color="white" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bottomFade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0FB8A8" stop-opacity="0"/>
      <stop offset="100%" stop-color="#0FB8A8" stop-opacity="1"/>
    </linearGradient>
  </defs>
  <!-- Drop shadow -->
  <g filter="url(#iconShadow)">
    <rect width="512" height="512" rx="114" fill="url(#bgGrad)"/>
  </g>
  <g clip-path="url(#iconClip)">
    <!-- Background -->
    <rect width="512" height="512" fill="url(#bgGrad)"/>
    <rect x="0" y="0" width="512" height="180" fill="url(#topHighlight)" opacity="0.04"/>
    <!-- Rack supports -->
    <rect x="72"  y="92" width="14" height="320" rx="7" fill="#1C3666"/>
    <rect x="426" y="92" width="14" height="320" rx="7" fill="#1C3666"/>
    <!-- Shelves -->
    <rect x="72" y="192" width="368" height="10" rx="5" fill="#0FB8A8" opacity="0.8" filter="url(#shelfGlow)"/>
    <rect x="72" y="292" width="368" height="10" rx="5" fill="#0FB8A8" opacity="0.8" filter="url(#shelfGlow)"/>
    <rect x="72" y="392" width="368" height="10" rx="5" fill="#0FB8A8" opacity="0.8" filter="url(#shelfGlow)"/>
    <!-- Row 1: Box 1 - Square -->
    <rect x="96"  y="102" width="100" height="80" rx="10" fill="white" opacity="0.88"/>
    <rect x="121" y="117" width="50"  height="50" rx="5"  fill="#14C2B0" opacity="0.9"/>
    <!-- Row 1: Box 2 - Circle -->
    <rect x="206" y="102" width="100" height="80" rx="10" fill="#14C2B0" opacity="0.85"/>
    <circle cx="256" cy="142" r="27" fill="white" opacity="0.92"/>
    <!-- Row 1: Box 3 - Triangle -->
    <rect x="316" y="102" width="100" height="80" rx="10" fill="white" opacity="0.88"/>
    <polygon points="366,114 340,172 392,172" fill="#14C2B0" opacity="0.9"/>
    <!-- Row 2: Box 1 -->
    <rect x="96"  y="212" width="100" height="70" rx="10" fill="white" opacity="0.60"/>
    <line x1="106" y1="247" x2="186" y2="247" stroke="#CBD5E1" stroke-width="1.5" opacity="0.55"/>
    <!-- Row 2: Box 2 (center accent) -->
    <rect x="206" y="212" width="100" height="70" rx="10" fill="#0DB8A8" filter="url(#glow)"/>
    <!-- Row 2: Box 3 -->
    <rect x="316" y="212" width="100" height="70" rx="10" fill="white" opacity="0.60"/>
    <line x1="326" y1="247" x2="406" y2="247" stroke="#CBD5E1" stroke-width="1.5" opacity="0.55"/>
    <!-- Row 3: Box 1 -->
    <rect x="96"  y="312" width="100" height="70" rx="10" fill="#14C2B0" opacity="0.72"/>
    <!-- Row 3: Box 2 -->
    <rect x="206" y="312" width="100" height="70" rx="10" fill="white" opacity="0.55"/>
    <line x1="216" y1="347" x2="296" y2="347" stroke="#CBD5E1" stroke-width="1.5" opacity="0.50"/>
    <!-- Row 3: Box 3 -->
    <rect x="316" y="312" width="100" height="70" rx="10" fill="#14C2B0" opacity="0.72"/>
    <!-- Bottom glow -->
    <rect x="0" y="360" width="512" height="152" fill="url(#bottomFade)" opacity="0.22"/>
  </g>
</svg>`;

function downloadSVG() {
  const blob = new Blob([RAW_SVG], { type: "image/svg+xml;charset=utf-8" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = "medstock-icon.svg";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [activeSize, setActiveSize]   = useState(512);
  const [showGrid,   setShowGrid]     = useState(false);
  const [showCode,   setShowCode]     = useState(false);
  const [copied,     setCopied]       = useState(false);

  function copySVG() {
    navigator.clipboard.writeText(RAW_SVG).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div
      style={{ background: "linear-gradient(135deg, #1a1f2e 0%, #0d1117 100%)" }}
      className="min-h-screen w-full flex flex-col items-center justify-center p-8 gap-10"
    >
      {/* Header */}
      <div className="text-center">
        <p className="text-[#14C2B0] tracking-[0.25em] uppercase text-sm mb-2 font-mono">App Icon</p>
        <h1 className="text-white text-4xl tracking-tight mb-1">MedStock</h1>
        <p className="text-slate-400 text-sm">Medical Inventory Management</p>
      </div>

      {/* Main icon preview */}
      <div className="flex items-center justify-center relative">
        {showGrid && (
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(20,194,176,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(20,194,176,0.5) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        )}
        <div
          style={{
            filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.7)) drop-shadow(0 4px 12px rgba(14,184,164,0.15))",
          }}
        >
          <AppIcon size={activeSize > 512 ? 512 : activeSize} />
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-2">
          {/* Grid toggle */}
          <button
            onClick={() => setShowGrid((v) => !v)}
            className="text-xs font-mono px-3 py-1.5 rounded-lg border transition-all"
            style={{
              borderColor: showGrid ? "#14C2B0" : "#334155",
              color:       showGrid ? "#14C2B0" : "#64748B",
              background:  showGrid ? "rgba(20,194,176,0.08)" : "transparent",
            }}
          >
            {showGrid ? "Hide Grid" : "Show Grid"}
          </button>

          {/* SVG Code toggle */}
          <button
            onClick={() => setShowCode((v) => !v)}
            className="text-xs font-mono px-3 py-1.5 rounded-lg border transition-all"
            style={{
              borderColor: showCode ? "#14C2B0" : "#334155",
              color:       showCode ? "#14C2B0" : "#64748B",
              background:  showCode ? "rgba(20,194,176,0.08)" : "transparent",
            }}
          >
            {showCode ? "Hide SVG" : "View SVG"}
          </button>
        </div>

        {/* Size selector pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {SIZES.map((s) => (
            <button
              key={s.value}
              onClick={() => setActiveSize(s.value)}
              className="group flex flex-col items-center px-4 py-2 rounded-xl border transition-all duration-200"
              style={{
                borderColor: activeSize === s.value ? "#14C2B0" : "#1e2d45",
                background:
                  activeSize === s.value
                    ? "rgba(20,194,176,0.12)"
                    : "rgba(255,255,255,0.03)",
              }}
            >
              <span
                className="text-sm font-mono transition-colors"
                style={{ color: activeSize === s.value ? "#14C2B0" : "#94a3b8" }}
              >
                {s.label}
              </span>
              <span className="text-xs" style={{ color: "#475569" }}>
                {s.desc}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* SVG Export buttons */}
      <div className="flex gap-3">
        <button
          onClick={downloadSVG}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border transition-all duration-200 text-sm font-mono"
          style={{
            background:  "rgba(20,194,176,0.15)",
            borderColor: "#14C2B0",
            color:       "#14C2B0",
          }}
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M7.5 10.5L3.5 6.5H6V1.5H9V6.5H11.5L7.5 10.5Z" fill="#14C2B0"/>
            <rect x="2" y="12" width="11" height="1.5" rx="0.75" fill="#14C2B0"/>
          </svg>
          SVG İndir
        </button>
        <button
          onClick={copySVG}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border transition-all duration-200 text-sm font-mono"
          style={{
            background:  copied ? "rgba(20,194,176,0.15)" : "rgba(255,255,255,0.03)",
            borderColor: copied ? "#14C2B0" : "#334155",
            color:       copied ? "#14C2B0" : "#64748B",
          }}
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M3 10V3C3 2.44772 3.44772 2 4 2H11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          {copied ? "Kopyalandı ✓" : "SVG Kopyala"}
        </button>
      </div>

      {/* SVG Code Panel */}
      {showCode && (
        <div className="w-full max-w-2xl">
          <pre
            className="text-xs font-mono p-4 rounded-2xl overflow-x-auto overflow-y-auto border"
            style={{
              background:   "rgba(0,0,0,0.4)",
              borderColor:  "#1e2d45",
              color:        "#94a3b8",
              maxHeight:    "300px",
              whiteSpace:   "pre",
            }}
          >
            {RAW_SVG}
          </pre>
        </div>
      )}

      {/* Size comparison */}
      <div className="w-full max-w-2xl">
        <p className="text-slate-500 text-xs uppercase tracking-widest text-center mb-5 font-mono">
          Size Preview
        </p>
        <div className="flex flex-wrap items-end justify-center gap-6">
          {[180, 120, 76, 48, 32, 20].map((sz) => (
            <div key={sz} className="flex flex-col items-center gap-2">
              <AppIcon size={sz} />
              <span className="text-slate-600 text-xs font-mono">{sz}px</span>
            </div>
          ))}
        </div>
      </div>

      {/* Color palette */}
      <div className="flex flex-col items-center gap-3">
        <p className="text-slate-500 text-xs uppercase tracking-widest font-mono">Color Palette</p>
        <div className="flex gap-3">
          {[
            { color: "#0D1B3E", label: "Navy" },
            { color: "#162952", label: "Navy Mid" },
            { color: "#14C2B0", label: "Teal" },
            { color: "#0FB8A8", label: "Teal Dark" },
            { color: "#FFFFFF", label: "White" },
          ].map(({ color, label }) => (
            <div key={color} className="flex flex-col items-center gap-1.5">
              <div
                className="w-10 h-10 rounded-lg border border-white/10"
                style={{ background: color }}
              />
              <span className="text-slate-600 text-xs font-mono">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Design notes */}
      <div
        className="max-w-md text-center rounded-2xl p-5 border"
        style={{ background: "rgba(255,255,255,0.02)", borderColor: "#1e2d45" }}
      >
        <p className="text-slate-400 text-xs leading-relaxed">
          Flat vector · Navy gradient · Teal raf çizgileri · Üst raf: kare / küre / üçgen ·
          Orta vurgu kutusu teal · 20px–1024px arası net görünüm
        </p>
      </div>
    </div>
  );
}
