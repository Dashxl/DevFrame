const RAYS = 9;
const n = (value: number) => value.toFixed(2);

// Antoja's own motif: an open firework, with teardrop rays and a dot between each pair. Decorative.
export const Burst = ({ rays, dots, className }: { rays: string; dots: string; className?: string }) => (
  <svg viewBox="-60 -60 120 120" aria-hidden focusable="false" className={className}>
    {Array.from({ length: RAYS }, (_, i) => {
      const a = (2 * Math.PI * i) / RAYS - Math.PI / 2;
      const b = a + Math.PI / RAYS;
      const [c, s] = [Math.cos(a), Math.sin(a)];
      const d =
        `M${n(c * 8 - s * 2.4)} ${n(s * 8 + c * 2.4)}` +
        `L${n(c * 50 - s * 7.5)} ${n(s * 50 + c * 7.5)}` +
        `A7.5 7.5 0 0 0 ${n(c * 50 + s * 7.5)} ${n(s * 50 - c * 7.5)}` +
        `L${n(c * 8 + s * 2.4)} ${n(s * 8 - c * 2.4)}Z`;
      return (
        <g key={i}>
          <path d={d} fill={rays} />
          <circle cx={n(Math.cos(b) * 43)} cy={n(Math.sin(b) * 43)} r="5" fill={dots} />
        </g>
      );
    })}
  </svg>
);
