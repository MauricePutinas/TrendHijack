"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { RotateCcw, Trash2, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PLAN_LIST } from "@/lib/plans";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  used: number;
  limit: number;
  unlimited: boolean;
  isDemo: boolean;
}

export function AdminUsers({ users }: { users: AdminUser[] }) {
  const router = useRouter();
  const [busy, setBusy] = React.useState<string | null>(null);

  async function setPlan(userId: string, plan: string) {
    setBusy(userId);
    try {
      const res = await fetch("/api/admin/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, plan }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) throw new Error(data.error ?? "Plan-Update fehlgeschlagen.");
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Fehler.");
    } finally {
      setBusy(null);
    }
  }

  async function resetUsage(userId: string) {
    setBusy(userId);
    try {
      const res = await fetch("/api/admin/usage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) throw new Error(data.error ?? "Reset fehlgeschlagen.");
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Fehler.");
    } finally {
      setBusy(null);
    }
  }

  async function remove(userId: string) {
    if (!confirm("Diesen Nutzer löschen?")) return;
    setBusy(userId);
    const res = await fetch(`/api/admin/users/${userId}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) alert(data.error ?? "Löschen fehlgeschlagen.");
    router.refresh();
    setBusy(null);
  }

  return (
    <Card>
      <CardContent className="space-y-3 pt-6">
        {users.map((u) => {
          const pct = u.unlimited ? 0 : Math.min(100, Math.round((u.used / Math.max(1, u.limit)) * 100));
          return (
            <div key={u.id} className="flex flex-col gap-3 rounded-xl border border-border bg-navy-200/40 p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-medium text-foreground">{u.name}</p>
                  {u.role === "admin" && <Badge variant="neon">Admin</Badge>}
                  {u.isDemo && <Badge variant="default">Demo</Badge>}
                </div>
                <p className="truncate text-xs text-muted-foreground">{u.email}</p>
                <div className="mt-2 max-w-xs">
                  <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                    <span>Nutzung</span>
                    <span>{u.unlimited ? "∞" : `${u.used}/${u.limit}`}</span>
                  </div>
                  {!u.unlimited && <Progress value={pct} className="h-1.5" />}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={u.plan}
                  onChange={(e) => setPlan(u.id, e.target.value)}
                  disabled={busy === u.id}
                  className="h-9 rounded-lg border border-border bg-navy-200/60 px-2 text-xs text-foreground [&>option]:bg-navy-100"
                >
                  {PLAN_LIST.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
                <button
                  onClick={() => resetUsage(u.id)}
                  disabled={busy === u.id}
                  className="inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="size-3.5" /> Reset
                </button>
                {!u.isDemo && (
                  <button
                    onClick={() => remove(u.id)}
                    disabled={busy === u.id}
                    className="inline-flex items-center gap-1 rounded-lg border border-destructive/30 px-2 py-1.5 text-xs text-destructive hover:bg-destructive/10"
                  >
                    {busy === u.id ? <Loader2 className="size-3.5 animate-spin" /> : <Trash2 className="size-3.5" />}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
