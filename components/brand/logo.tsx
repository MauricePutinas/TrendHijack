import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
  withText?: boolean;
}

export function Logo({ className, size = 32, withText = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden>
          <defs>
            <linearGradient id="logo-grad" x1="0" y1="0" x2="48" y2="48">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="55%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="21" stroke="url(#logo-grad)" strokeWidth="2" opacity="0.9" />
          <circle cx="24" cy="24" r="13.5" stroke="#22d3ee" strokeWidth="1.2" opacity="0.4" />
          <circle cx="24" cy="24" r="6" stroke="#22d3ee" strokeWidth="1.2" opacity="0.3" />
          {/* Radar sweep */}
          <path d="M24 24 L24 3 A21 21 0 0 1 41 14 Z" fill="url(#logo-grad)" opacity="0.25" />
          <line x1="24" y1="24" x2="41" y2="14" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />
          {/* Blip */}
          <circle cx="34" cy="17" r="2.6" fill="#ec4899" className="glow-dot" />
        </svg>
      </span>
      {withText && (
        <span className="text-[15px] font-bold leading-none tracking-tight">
          <span className="text-foreground">TrendHijack</span>{" "}
          <span className="gradient-text">Radar</span>
        </span>
      )}
    </span>
  );
}
