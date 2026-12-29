const W = 1000;
const H = 640;

// Risk colors of the CiviX map: critical, high, medium and low.
const RISK = { critical: "#ff4d4d", high: "#ff8a3d", medium: "#ffc247", low: "#2fd4a3" };

// Reports on the map: position in %, and how tall their risk column stands.
const reports: { x: number; y: number; height: number; risk: keyof typeof RISK }[] = [
  { x: 14, y: 40, height: 120, risk: "medium" },
  { x: 24, y: 66, height: 210, risk: "high" },
  { x: 32, y: 28, height: 90, risk: "low" },
  { x: 41, y: 74, height: 130, risk: "medium" },
  { x: 47, y: 38, height: 260, risk: "critical" },
  { x: 60, y: 70, height: 100, risk: "low" },
  { x: 65, y: 30, height: 180, risk: "high" },
  { x: 76, y: 62, height: 270, risk: "critical" },
  { x: 86, y: 40, height: 110, risk: "low" },
];

const streets = [
  ...Array.from({ length: 24 }, (_, i) => `M${i * 46 - 30} 0L${i * 46 + (i < 11 ? 24 : -36)} ${H}`),
  ...Array.from({ length: 15 }, (_, i) => `M0 ${i * 46 + 8}L${W * 0.46} ${i * 46 - 12}L${W} ${i * 46 + 26}`),
].join("");

// A city lying on the floor, seen from a drone: its streets, and a column of light on each report, as tall as its risk.
// Decorative. It turns with the scroll (see .city in globals.css).
export const CityPlane = () => (
  <div aria-hidden className="city">
    <div className="city-plane">
      <svg viewBox={`0 0 ${W} ${H}`} className="city-map" focusable="false">
        <path d={streets} fill="none" stroke="#5f86b8" strokeWidth="1.8" />
        <path d="M-20 520C240 470 300 250 520 270S800 140 1020 60" fill="none" stroke="#2389ad" strokeWidth="16" />
        <path d="M120 -10L560 330L700 660M0 210L1000 360" fill="none" stroke="#c6f53c" strokeOpacity="0.8" strokeWidth="4" />
      </svg>
      {reports.map((report, i) => (
        <span
          key={i}
          className="city-report"
          style={
            {
              left: `${report.x}%`,
              top: `${report.y}%`,
              color: RISK[report.risk],
              "--height": `${report.height}px`,
              "--wait": `${i * 0.09}s`,
              "--beat": `${(i * 0.7) % 2.8}s`,
            } as React.CSSProperties
          }
        >
          <span className="city-ring" />
          <span className="city-column" />
        </span>
      ))}
    </div>
  </div>
);
