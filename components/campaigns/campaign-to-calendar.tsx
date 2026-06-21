"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { CalendarPlus, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DayItem {
  day: number;
  title: string;
  platform: string;
  hook: string;
  caption: string;
}

export function CampaignToCalendar({ items }: { items: DayItem[] }) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function addAll() {
    setLoading(true);
    setError(null);
    const base = new Date();
    let failed = 0;
    try {
      for (const item of items) {
        const d = new Date(base);
        d.setDate(d.getDate() + (item.day - 1));
        try {
          const res = await fetch("/api/calendar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: item.title,
              platform: item.platform,
              contentType: "campaign",
              hook: item.hook,
              caption: item.caption,
              status: "geplant",
              date: d.toISOString(),
            }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || data.ok === false) failed++;
        } catch {
          failed++;
        }
      }
      router.refresh();
      if (failed > 0) {
        setError(`${items.length - failed}/${items.length} Einträge übernommen.`);
      } else {
        setDone(true);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <Button variant="outline" size="sm" onClick={addAll} disabled={loading || done}>
        {loading ? <Loader2 className="size-4 animate-spin" /> : done ? <Check className="size-4 text-success" /> : <CalendarPlus className="size-4" />}
        {done ? "Im Kalender" : "In Kalender übernehmen"}
      </Button>
      {error && <span className="text-xs text-warning">{error}</span>}
    </span>
  );
}
