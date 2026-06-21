"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Wand2, Loader2, AlertCircle, Plus, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Field } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";

interface Option {
  id: string;
  label: string;
  meta?: string;
}

interface TranslateStudioProps {
  trends: Option[];
  niches: Option[];
  preselectedTrendId?: string;
  remaining: number | null; // null = unbegrenzt
}

export function TranslateStudio({ trends, niches, preselectedTrendId, remaining }: TranslateStudioProps) {
  const router = useRouter();
  const [trendId, setTrendId] = React.useState(preselectedTrendId ?? trends[0]?.id ?? "");
  const [nicheId, setNicheId] = React.useState(niches[0]?.id ?? "");
  const [alsoCampaign, setAlsoCampaign] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const limitReached = remaining !== null && remaining <= 0;
  const noNiches = niches.length === 0;

  async function onTranslate() {
    if (!trendId || !nicheId) {
      setError("Bitte Trend und Nische auswählen.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trendId, nicheProfileId: nicheId }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Übersetzung fehlgeschlagen.");

      if (alsoCampaign) {
        await fetch("/api/campaigns", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ trendId, nicheProfileId: nicheId }),
        }).catch(() => null);
      }

      router.push(`/dashboard/translate/${data.translationId}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fehler.");
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardContent className="space-y-5 pt-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Trend wählen" htmlFor="trend" required>
            <Select id="trend" value={trendId} onChange={(e) => setTrendId(e.target.value)}>
              {trends.length === 0 && <option value="">Keine Trends vorhanden</option>}
              {trends.map((t) => (
                <option key={t.id} value={t.id}>{t.label}{t.meta ? ` · ${t.meta}` : ""}</option>
              ))}
            </Select>
          </Field>

          <Field label="Nische wählen" htmlFor="niche" required hint={noNiches ? "Lege zuerst ein Nischenprofil an." : undefined}>
            {noNiches ? (
              <Link href="/dashboard/niches">
                <Button variant="outline" className="w-full"><Plus className="size-4" /> Nische anlegen</Button>
              </Link>
            ) : (
              <Select id="niche" value={nicheId} onChange={(e) => setNicheId(e.target.value)}>
                {niches.map((n) => <option key={n.id} value={n.id}>{n.label}</option>)}
              </Select>
            )}
          </Field>
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground/80">
          <input
            type="checkbox"
            checked={alsoCampaign}
            onChange={(e) => setAlsoCampaign(e.target.checked)}
            className="size-4 rounded border-border bg-navy-200 accent-cyan"
          />
          Gleich eine 7-Tage-Kampagne mitgenerieren
        </label>

        {remaining !== null && (
          <Badge variant={limitReached ? "danger" : remaining <= 3 ? "warning" : "muted"}>
            {limitReached ? "Limit erreicht" : `${remaining} Übersetzungen übrig`}
          </Badge>
        )}

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            <AlertCircle className="size-4" /> {error}
            {error.toLowerCase().includes("limit") && (
              <Link href="/dashboard/billing" className="ml-1 underline">Upgraden</Link>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={onTranslate} disabled={loading || limitReached || noNiches || !trendId} size="lg">
            {loading ? <Loader2 className="size-4 animate-spin" /> : <Wand2 className="size-4" />}
            {loading ? "Übersetze Trend …" : "Trend übersetzen"}
          </Button>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Sparkles className="size-3.5 text-cyan" /> 20 Ideen · alle Plattformen · Risk- & Brand-Fit-Check
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
