"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus, Loader2, Pencil, Layers, Building2, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import { DeleteButton } from "@/components/delete-button";
import { PlatformChip } from "@/components/platform-icon";
import { PLATFORMS } from "@/lib/constants";

export interface NicheData {
  id: string;
  name: string;
  audience: string;
  offer: string;
  tone: string;
  noGoTopics: string[];
  platforms: string[];
  ctaStyle: string;
  isBusiness: boolean;
  isLocal: boolean;
}

const PRESETS = [
  "KI-Automatisierung", "Webdesign", "Fitness", "Handwerk",
  "Immobilien", "Coaching", "Beauty", "Restaurant",
];

const empty: Omit<NicheData, "id"> = {
  name: "", audience: "", offer: "", tone: "", noGoTopics: [], platforms: [], ctaStyle: "",
  isBusiness: false, isLocal: false,
};

export function NicheManager({ niches }: { niches: NicheData[] }) {
  const router = useRouter();
  const [editing, setEditing] = React.useState<NicheData | null>(null);
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [platforms, setPlatforms] = React.useState<string[]>([]);

  function startCreate() {
    setEditing(null);
    setPlatforms([]);
    setOpen(true);
    setError(null);
  }
  function startEdit(n: NicheData) {
    setEditing(n);
    setPlatforms(n.platforms);
    setOpen(true);
    setError(null);
  }

  function togglePlatform(id: string) {
    setPlatforms((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      audience: String(fd.get("audience") ?? ""),
      offer: String(fd.get("offer") ?? ""),
      tone: String(fd.get("tone") ?? ""),
      noGoTopics: String(fd.get("noGoTopics") ?? ""),
      platforms,
      ctaStyle: String(fd.get("ctaStyle") ?? ""),
      isBusiness: fd.get("isBusiness") === "on",
      isLocal: fd.get("isLocal") === "on",
    };
    try {
      const res = await fetch(editing ? `/api/niches/${editing.id}` : "/api/niches", {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Speichern fehlgeschlagen.");
      setOpen(false);
      setEditing(null);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fehler.");
    } finally {
      setLoading(false);
    }
  }

  const cur = editing ?? { ...empty, id: "" };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Deine Profile ({niches.length})</h2>
        <Button size="sm" onClick={startCreate}><Plus className="size-4" /> Nische anlegen</Button>
      </div>

      {open && (
        <Card className="mb-6">
          <CardContent className="pt-6">
            {/* key erzwingt Remount, damit defaultValue beim Wechsel anlegen/bearbeiten frisch ist */}
            <form key={editing?.id ?? "new"} onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name der Nische" required>
                  <Input name="name" required defaultValue={cur.name} placeholder="z. B. Webdesign" list="niche-presets" />
                  <datalist id="niche-presets">
                    {PRESETS.map((p) => <option key={p} value={p} />)}
                  </datalist>
                </Field>
                <Field label="Tonalität">
                  <Input name="tone" defaultValue={cur.tone} placeholder="z. B. professionell, nahbar" />
                </Field>
              </div>
              <Field label="Zielgruppe" required>
                <Input name="audience" required defaultValue={cur.audience} placeholder="Wen willst du erreichen?" />
              </Field>
              <Field label="Angebot">
                <Input name="offer" defaultValue={cur.offer} placeholder="Was bietest du an?" />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="No-Go-Themen" hint="Mit Komma trennen.">
                  <Input name="noGoTopics" defaultValue={cur.noGoTopics.join(", ")} placeholder="Politik, Religion" />
                </Field>
                <Field label="CTA-Stil">
                  <Input name="ctaStyle" defaultValue={cur.ctaStyle} placeholder='z. B. "Schreib INFO für Details"' />
                </Field>
              </div>
              <Field label="Bevorzugte Plattformen">
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => togglePlatform(p.id)}
                      className={`rounded-xl border px-3 py-1.5 text-sm transition-colors ${
                        platforms.includes(p.id)
                          ? "border-cyan/50 bg-cyan/10 text-cyan"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </Field>
              <div className="flex flex-wrap gap-6">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground/80">
                  <input type="checkbox" name="isBusiness" defaultChecked={cur.isBusiness} className="size-4 accent-cyan" /> B2B-Profil
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground/80">
                  <input type="checkbox" name="isLocal" defaultChecked={cur.isLocal} className="size-4 accent-cyan" /> Lokale Firma
                </label>
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <div className="flex gap-2">
                <Button type="submit" disabled={loading}>
                  {loading ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
                  {editing ? "Änderungen speichern" : "Nische anlegen"}
                </Button>
                <Button type="button" variant="ghost" onClick={() => { setOpen(false); setEditing(null); }}>Abbrechen</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {niches.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 p-10 text-center">
          <Layers className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Noch keine Nischenprofile. Lege dein erstes an, um Trends zu übersetzen.</p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {niches.map((n) => (
            <Card key={n.id} className="p-5">
              <div className="mb-2 flex items-start justify-between gap-2">
                <h3 className="font-semibold text-foreground">{n.name}</h3>
                <div className="flex items-center gap-1">
                  <Button size="sm" variant="ghost" onClick={() => startEdit(n)} aria-label="Bearbeiten"><Pencil className="size-4" /></Button>
                  <DeleteButton endpoint={`/api/niches/${n.id}`} iconOnly confirmText={`Nische „${n.name}“ löschen?`} />
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{n.audience}</p>
              {n.offer && <p className="mt-2 text-sm text-foreground/80"><span className="text-muted-foreground">Angebot:</span> {n.offer}</p>}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {n.platforms.map((p) => <PlatformChip key={p} platform={p} />)}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {n.isBusiness && <Badge variant="electric"><Building2 className="size-3" /> B2B</Badge>}
                {n.isLocal && <Badge variant="neon"><MapPin className="size-3" /> Lokal</Badge>}
                {n.noGoTopics.length > 0 && <Badge variant="danger">No-Go: {n.noGoTopics.join(", ")}</Badge>}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
