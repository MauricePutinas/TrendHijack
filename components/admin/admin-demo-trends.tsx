"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus, Loader2, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Field } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import { TREND_ORIGINS, MOODS, RISK_LEVELS } from "@/lib/constants";

export interface AdminTrend {
  id: string;
  title: string;
  origin: string;
  mood: string;
  riskLevel: string;
  popularity: number;
}

export function AdminDemoTrends({ trends }: { trends: AdminTrend[] }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [busy, setBusy] = React.useState<string | null>(null);

  async function create(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      title: String(fd.get("title") ?? ""),
      description: String(fd.get("description") ?? ""),
      origin: String(fd.get("origin") ?? "TikTok"),
      mood: String(fd.get("mood") ?? "informativ"),
      riskLevel: String(fd.get("riskLevel") ?? "niedrig"),
      popularity: Number(fd.get("popularity") ?? 50),
    };
    const res = await fetch("/api/admin/trends", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setOpen(false);
      router.refresh();
    }
    setLoading(false);
  }

  async function remove(id: string) {
    if (!confirm("Demo-Trend löschen?")) return;
    setBusy(id);
    await fetch(`/api/admin/trends/${id}`, { method: "DELETE" });
    router.refresh();
    setBusy(null);
  }

  return (
    <div>
      <div className="mb-3 flex justify-end">
        <Button size="sm" onClick={() => setOpen((v) => !v)}><Plus className="size-4" /> Demo-Trend</Button>
      </div>
      {open && (
        <Card className="mb-4">
          <CardContent className="pt-5">
            <form onSubmit={create} className="space-y-3">
              <Field label="Titel" required><Input name="title" required placeholder="Trend-Name" /></Field>
              <Field label="Beschreibung" required><Textarea name="description" required rows={2} /></Field>
              <div className="grid gap-3 sm:grid-cols-4">
                <Field label="Ursprung"><Select name="origin" defaultValue="TikTok">{TREND_ORIGINS.map((o) => <option key={o} value={o}>{o}</option>)}</Select></Field>
                <Field label="Stimmung"><Select name="mood" defaultValue="informativ">{MOODS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}</Select></Field>
                <Field label="Risiko"><Select name="riskLevel" defaultValue="niedrig">{RISK_LEVELS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}</Select></Field>
                <Field label="Reichweite"><Input name="popularity" type="number" min={0} max={100} defaultValue={60} /></Field>
              </div>
              <Button type="submit" disabled={loading}>{loading ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />} Anlegen</Button>
            </form>
          </CardContent>
        </Card>
      )}
      <Card>
        <CardContent className="space-y-2 pt-5">
          {trends.map((t) => (
            <div key={t.id} className="flex items-center justify-between rounded-lg border border-border bg-navy-200/40 px-3 py-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{t.title}</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <Badge variant="muted">{t.origin}</Badge>
                  <Badge variant="muted">Reichweite {t.popularity}</Badge>
                </div>
              </div>
              <button onClick={() => remove(t.id)} disabled={busy === t.id} className="rounded-lg border border-destructive/30 p-2 text-destructive hover:bg-destructive/10">
                {busy === t.id ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
              </button>
            </div>
          ))}
          {trends.length === 0 && <p className="text-sm text-muted-foreground">Keine Demo-Trends.</p>}
        </CardContent>
      </Card>
    </div>
  );
}
