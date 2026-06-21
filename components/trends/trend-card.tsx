"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Wand2, Trash2, Loader2, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlatformChip } from "@/components/platform-icon";
import { RiskBadge } from "@/components/status-badge";
import { MOODS } from "@/lib/constants";
import { mapOriginToPlatform } from "@/lib/origin";

export interface TrendCardData {
  id: string;
  title: string;
  description: string;
  origin: string;
  mood: string;
  riskLevel: string;
  popularity: number;
  velocity: number;
  isDemo: boolean;
}

export function TrendCard({ trend }: { trend: TrendCardData }) {
  const router = useRouter();
  const [deleting, setDeleting] = React.useState(false);
  const mood = MOODS.find((m) => m.id === trend.mood);
  const platform = mapOriginToPlatform(trend.origin);

  async function onDelete() {
    if (!confirm("Diesen Trend wirklich löschen?")) return;
    setDeleting(true);
    const res = await fetch(`/api/trends/${trend.id}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) {
      router.refresh();
    } else {
      alert(data.error ?? "Löschen fehlgeschlagen.");
      setDeleting(false);
    }
  }

  return (
    <Card className="flex flex-col p-5 card-hover">
      <div className="mb-2 flex items-start justify-between gap-2">
        {platform ? <PlatformChip platform={platform} /> : <Badge variant="muted">{trend.origin}</Badge>}
        {trend.isDemo && <Badge variant="electric">Demo</Badge>}
      </div>
      <Link href={`/dashboard/trends/${trend.id}`} className="group">
        <h3 className="font-semibold text-foreground transition-colors group-hover:text-cyan">{trend.title}</h3>
      </Link>
      <p className="mt-1.5 flex-1 text-sm text-muted-foreground line-clamp-2">{trend.description}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {mood && <Badge variant="muted">{mood.label}</Badge>}
        <RiskBadge level={trend.riskLevel} />
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <TrendingUp className="size-3 text-cyan" /> {trend.popularity}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <Link href={`/dashboard/translate?trend=${trend.id}`} className="flex-1">
          <Button size="sm" className="w-full"><Wand2 className="size-4" /> Übersetzen</Button>
        </Link>
        {!trend.isDemo && (
          <Button size="sm" variant="ghost" onClick={onDelete} disabled={deleting} aria-label="Löschen">
            {deleting ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
          </Button>
        )}
      </div>
    </Card>
  );
}
