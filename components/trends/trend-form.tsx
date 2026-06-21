"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Field } from "@/components/ui/field";
import { TREND_ORIGINS, MOODS, RISK_LEVELS } from "@/lib/constants";

export function TrendForm() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    const payload = {
      title: String(fd.get("title") ?? ""),
      description: String(fd.get("description") ?? ""),
      origin: String(fd.get("origin") ?? ""),
      exampleText: String(fd.get("exampleText") ?? ""),
      mood: String(fd.get("mood") ?? ""),
      riskLevel: String(fd.get("riskLevel") ?? ""),
      audience: String(fd.get("audience") ?? ""),
      niche: String(fd.get("niche") ?? ""),
    };
    try {
      const res = await fetch("/api/trends", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Speichern fehlgeschlagen.");
      router.push(`/dashboard/trends/${data.trend.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fehler.");
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={onSubmit} className="space-y-5">
          <Field label="Trend-Name" htmlFor="title" required hint="Kurz & einprägsam.">
            <Input id="title" name="title" required placeholder="z. B. POV: Du hast X jahrelang falsch gemacht" />
          </Field>

          <Field label="Trend-Beschreibung" htmlFor="description" required>
            <Textarea id="description" name="description" required rows={3} placeholder="Worum geht es bei dem Trend? Warum funktioniert er?" />
          </Field>

          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Ursprung" htmlFor="origin" required>
              <Select id="origin" name="origin" defaultValue="TikTok">
                {TREND_ORIGINS.map((o) => <option key={o} value={o}>{o}</option>)}
              </Select>
            </Field>
            <Field label="Stimmung" htmlFor="mood" required>
              <Select id="mood" name="mood" defaultValue="informativ">
                {MOODS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </Select>
            </Field>
            <Field label="Risiko" htmlFor="riskLevel" required>
              <Select id="riskLevel" name="riskLevel" defaultValue="niedrig">
                {RISK_LEVELS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
              </Select>
            </Field>
          </div>

          <Field label="Beispieltext oder Link (als Text)" htmlFor="exampleText" hint="Kein Upload – einfach reinkopieren.">
            <Textarea id="exampleText" name="exampleText" rows={2} placeholder="Beispiel-Hook, Caption oder Link als reiner Text …" />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Zielgruppe" htmlFor="audience">
              <Input id="audience" name="audience" placeholder="z. B. Gründer:innen, 25–40" />
            </Field>
            <Field label="Eigene Nische" htmlFor="niche">
              <Input id="niche" name="niche" placeholder="z. B. Webdesign, Fitness …" />
            </Field>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              <AlertCircle className="size-4" /> {error}
            </div>
          )}

          <div className="flex items-center gap-3">
            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
              {loading ? "Speichere …" : "Trend speichern"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => router.back()}>Abbrechen</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
