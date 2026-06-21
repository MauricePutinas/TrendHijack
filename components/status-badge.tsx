import { Badge } from "@/components/ui/badge";
import { CONTENT_STATUS, RISK_LEVELS, EFFORT_LEVELS } from "@/lib/constants";

type Variant = React.ComponentProps<typeof Badge>["variant"];

const STATUS_VARIANT: Record<string, Variant> = {
  idee: "muted",
  entwurf: "electric",
  geplant: "warning",
  veroeffentlicht: "success",
  aktiv: "success",
  abgeschlossen: "muted",
};

const RISK_VARIANT: Record<string, Variant> = {
  niedrig: "success",
  mittel: "warning",
  hoch: "danger",
};

export function StatusBadge({ status }: { status: string }) {
  const label = CONTENT_STATUS.find((s) => s.id === status)?.label ?? status;
  return <Badge variant={STATUS_VARIANT[status] ?? "muted"}>{label}</Badge>;
}

export function RiskBadge({ level }: { level: string }) {
  const label = RISK_LEVELS.find((r) => r.id === level)?.label ?? level;
  return <Badge variant={RISK_VARIANT[level] ?? "muted"}>Risiko: {label}</Badge>;
}

export function EffortBadge({ level }: { level: string }) {
  const label = EFFORT_LEVELS.find((r) => r.id === level)?.label ?? level;
  return <Badge variant="outline">Aufwand: {label}</Badge>;
}
