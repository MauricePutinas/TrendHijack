import { type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
  color?: string;
}

export function StatCard({ label, value, hint, icon: Icon, color = "#22d3ee" }: StatCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{value}</p>
          {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
        </div>
        <span
          className="flex size-10 items-center justify-center rounded-xl border border-border"
          style={{ backgroundColor: `${color}14` }}
        >
          <Icon className="size-5" style={{ color }} />
        </span>
      </div>
    </Card>
  );
}
