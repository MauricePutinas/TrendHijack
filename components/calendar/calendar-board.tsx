"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus, Loader2, CalendarDays } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StatusSelect } from "@/components/status-select";
import { DeleteButton } from "@/components/delete-button";
import { PlatformChip } from "@/components/platform-icon";
import { CONTENT_STATUS, PLATFORMS } from "@/lib/constants";
import { formatDate, toISODate } from "@/lib/utils";

export interface CalendarBoardItem {
  id: string;
  title: string;
  platform: string;
  status: string;
  date: string; // ISO
  hook: string;
}

export function CalendarBoard({ items, today }: { items: CalendarBoardItem[]; today: string }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/calendar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: String(fd.get("title") ?? ""),
          platform: String(fd.get("platform") ?? ""),
          status: String(fd.get("status") ?? "idee"),
          date: new Date(String(fd.get("date"))).toISOString(),
        }),
      });
      if (res.ok) {
        setOpen(false);
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <Button size="sm" onClick={() => setOpen((v) => !v)}>
          <Plus className="size-4" /> Eintrag hinzufügen
        </Button>
      </div>

      {open && (
        <Card className="mb-6 p-4">
          <form onSubmit={add} className="grid gap-3 sm:grid-cols-4">
            <Input name="title" required placeholder="Titel" className="sm:col-span-2" />
            <Select name="platform" defaultValue="instagram">
              {PLATFORMS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            </Select>
            <Input name="date" type="date" defaultValue={today} required />
            <Select name="status" defaultValue="idee" className="sm:col-span-2">
              {CONTENT_STATUS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </Select>
            <Button type="submit" disabled={loading} className="sm:col-span-2">
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />} Speichern
            </Button>
          </form>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {CONTENT_STATUS.map((col) => {
          const colItems = items.filter((i) => i.status === col.id);
          return (
            <div key={col.id} className="rounded-2xl border border-border bg-navy-300/40 p-3">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <span className="size-2 rounded-full" style={{ backgroundColor: col.color }} />
                  {col.label}
                </span>
                <span className="text-xs text-muted-foreground">{colItems.length}</span>
              </div>
              <div className="space-y-2">
                {colItems.length === 0 && (
                  <p className="px-1 py-4 text-center text-xs text-muted-foreground">Keine Einträge</p>
                )}
                {colItems.map((item) => (
                  <Card key={item.id} className="p-3">
                    <p className="mb-1 text-sm font-medium text-foreground line-clamp-2">{item.title}</p>
                    {item.hook && <p className="mb-2 text-xs text-muted-foreground line-clamp-2">{item.hook}</p>}
                    <div className="mb-2 flex items-center gap-2">
                      {item.platform && <PlatformChip platform={item.platform} />}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarDays className="size-3.5" /> {formatDate(item.date)}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 border-t border-border pt-2">
                      <StatusSelect id={item.id} status={item.status} endpoint="/api/calendar" />
                      <DeleteButton endpoint={`/api/calendar/${item.id}`} iconOnly confirmText="Eintrag löschen?" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
