"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarRange, Loader2, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Field } from "@/components/ui/field";

interface Option { id: string; label: string }

export function CampaignCreate({ trends, niches }: { trends: Option[]; niches: Option[] }) {
  const router = useRouter();
  const [trendId, setTrendId] = React.useState(trends[0]?.id ?? "");
  const [nicheId, setNicheId] = React.useState(niches[0]?.id ?? "");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  if (niches.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
          <p className="text-sm text-muted-foreground">Lege zuerst ein Nischenprofil an, um Kampagnen zu erstellen.</p>
          <Link href="/dashboard/niches"><Button variant="outline"><Plus className="size-4" /> Nische anlegen</Button></Link>
        </CardContent>
      </Card>
    );
  }

  async function create() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trendId, nicheProfileId: nicheId }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Fehlgeschlagen.");
      router.push(`/dashboard/campaigns/${data.campaignId}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fehler.");
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Trend" required>
            <Select value={trendId} onChange={(e) => setTrendId(e.target.value)}>
              {trends.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </Select>
          </Field>
          <Field label="Nische" required>
            <Select value={nicheId} onChange={(e) => setNicheId(e.target.value)}>
              {niches.map((n) => <option key={n.id} value={n.id}>{n.label}</option>)}
            </Select>
          </Field>
        </div>
        {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
        <Button className="mt-4" onClick={create} disabled={loading || !trendId}>
          {loading ? <Loader2 className="size-4 animate-spin" /> : <CalendarRange className="size-4" />}
          7-Tage-Kampagne erstellen
        </Button>
      </CardContent>
    </Card>
  );
}
