import Link from "next/link";
import { hashString } from "@/lib/utils";

export interface RadarTrend {
  id: string;
  title: string;
  popularity: number; // 0-100 -> Naehe zum Zentrum (hoch = innen/heiss)
  velocity: number; // 0-100
  origin: string;
  riskLevel: string;
}

const RISK_COLOR: Record<string, string> = {
  niedrig: "#34d399",
  mittel: "#fbbf24",
  hoch: "#ef4444",
};

export function TrendRadarBoard({ trends }: { trends: RadarTrend[] }) {
  const size = 420;
  const c = size / 2;
  const maxR = c - 30;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto h-auto w-full max-w-[460px]">
        <defs>
          <radialGradient id="board-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0d1322" />
            <stop offset="100%" stopColor="#070b18" />
          </radialGradient>
          <linearGradient id="board-sweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx={c} cy={c} r={c - 6} fill="url(#board-bg)" stroke="rgba(34,211,238,0.2)" />
        {[0.33, 0.66, 1].map((r) => (
          <circle key={r} cx={c} cy={c} r={maxR * r} fill="none" stroke="rgba(148,163,184,0.12)" />
        ))}
        <line x1={c} y1={c - maxR} x2={c} y2={c + maxR} stroke="rgba(148,163,184,0.1)" />
        <line x1={c - maxR} y1={c} x2={c + maxR} y2={c} stroke="rgba(148,163,184,0.1)" />
        <text x={c} y={c - maxR - 10} textAnchor="middle" fontSize="9" fill="#64748b">heiß / hohe Reichweite</text>

        <g className="origin-center animate-radar-sweep" style={{ transformOrigin: "50% 50%" }}>
          <path d={`M ${c} ${c} L ${c} ${c - maxR} A ${maxR} ${maxR} 0 0 1 ${c + maxR} ${c} Z`} fill="url(#board-sweep)" />
        </g>

        {trends.map((t, i) => {
          // Reichweite -> Distanz (hoch = nah am Zentrum)
          const dist = maxR * (1 - Math.min(100, t.popularity) / 110);
          const angle = (hashString(t.id + t.title) % 360) * (Math.PI / 180);
          const x = c + dist * Math.cos(angle);
          const y = c + dist * Math.sin(angle);
          const color = RISK_COLOR[t.riskLevel] ?? "#22d3ee";
          const r = 4 + (t.velocity / 100) * 4;
          return (
            <g key={t.id}>
              <circle cx={x} cy={y} r={r + 4} fill={color} opacity="0.18" />
              <circle cx={x} cy={y} r={r} fill={color} stroke="#0a0f1f" strokeWidth="1.5">
                <title>{t.title} · {t.origin} · Reichweite {t.popularity}</title>
              </circle>
              {i < 6 && (
                <text x={x + r + 3} y={y + 3} fontSize="8.5" fill="#cbd5e1" fontWeight="500">
                  {t.title.length > 22 ? t.title.slice(0, 21) + "…" : t.title}
                </text>
              )}
            </g>
          );
        })}
        <circle cx={c} cy={c} r="3.5" fill="#22d3ee" className="glow-dot" />
      </svg>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-success" /> niedriges Risiko</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-warning" /> mittel</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-destructive" /> hoch</span>
        <Link href="/dashboard/trends" className="text-cyan hover:underline">Alle Trends →</Link>
      </div>
    </div>
  );
}
