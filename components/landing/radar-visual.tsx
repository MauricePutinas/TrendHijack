import { cn } from "@/lib/utils";

interface Blip {
  label: string;
  angle: number; // deg
  radius: number; // 0-1
  color: string;
}

const BLIPS: Blip[] = [
  { label: "POV-Format", angle: 35, radius: 0.82, color: "#22d3ee" },
  { label: "Hot Take", angle: 115, radius: 0.55, color: "#ec4899" },
  { label: "Before/After", angle: 200, radius: 0.7, color: "#3b82f6" },
  { label: "Storytime", angle: 280, radius: 0.4, color: "#34d399" },
  { label: "Tool/Woche", angle: 330, radius: 0.62, color: "#fbbf24" },
];

export function RadarVisual({ className }: { className?: string }) {
  const size = 360;
  const c = size / 2;
  return (
    <div className={cn("relative mx-auto aspect-square w-full max-w-[360px]", className)}>
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full">
        <defs>
          <radialGradient id="radar-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0d1322" />
            <stop offset="100%" stopColor="#070b18" />
          </radialGradient>
          <linearGradient id="sweep-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>

        <circle cx={c} cy={c} r={c - 4} fill="url(#radar-bg)" stroke="rgba(34,211,238,0.25)" strokeWidth="1.5" />
        {[0.25, 0.5, 0.75, 1].map((r) => (
          <circle key={r} cx={c} cy={c} r={(c - 8) * r} fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="1" />
        ))}
        {/* cross lines */}
        <line x1={c} y1="8" x2={c} y2={size - 8} stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
        <line x1="8" y1={c} x2={size - 8} y2={c} stroke="rgba(148,163,184,0.12)" strokeWidth="1" />

        {/* rotating sweep */}
        <g className="origin-center animate-radar-sweep" style={{ transformOrigin: "50% 50%" }}>
          <path d={`M ${c} ${c} L ${c} 8 A ${c - 8} ${c - 8} 0 0 1 ${size - 8} ${c} Z`} fill="url(#sweep-grad)" />
          <line x1={c} y1={c} x2={c} y2="8" stroke="#22d3ee" strokeWidth="2" />
        </g>

        {/* blips */}
        {BLIPS.map((b) => {
          const rad = (b.angle * Math.PI) / 180;
          const dist = (c - 16) * b.radius;
          const x = c + dist * Math.cos(rad);
          const y = c + dist * Math.sin(rad);
          return (
            <g key={b.label}>
              <circle cx={x} cy={y} r="6" fill={b.color} opacity="0.25" className="animate-ping-slow" style={{ transformOrigin: `${x}px ${y}px` }} />
              <circle cx={x} cy={y} r="3.5" fill={b.color} />
              <text x={x + 9} y={y + 4} fontSize="10" fill="#cbd5e1" fontWeight="600">
                {b.label}
              </text>
            </g>
          );
        })}
        <circle cx={c} cy={c} r="4" fill="#22d3ee" className="glow-dot" />
      </svg>
    </div>
  );
}
