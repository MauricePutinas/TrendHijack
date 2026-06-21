"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { CONTENT_STATUS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface StatusSelectProps {
  id: string;
  status: string;
  /** Basis-Endpunkt ohne ID, z. B. "/api/campaign-items". */
  endpoint: string;
  className?: string;
}

export function StatusSelect({ id, status, endpoint, className }: StatusSelectProps) {
  const router = useRouter();
  const [value, setValue] = React.useState(status);
  const [pending, setPending] = React.useState(false);

  async function onChange(next: string) {
    const prev = value;
    setValue(next);
    setPending(true);
    try {
      const res = await fetch(`${endpoint}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) throw new Error();
      router.refresh();
    } catch {
      setValue(prev);
    } finally {
      setPending(false);
    }
  }

  const color = CONTENT_STATUS.find((s) => s.id === value)?.color ?? "#94a3b8";

  return (
    <span className={cn("relative inline-flex items-center", className)}>
      <span className="pointer-events-none absolute left-2.5 size-2 rounded-full" style={{ backgroundColor: color }} />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={pending}
        className="h-8 appearance-none rounded-lg border border-border bg-navy-200/60 pl-6 pr-7 text-xs font-medium text-foreground transition-colors focus:border-cyan/50 focus:outline-none [&>option]:bg-navy-100"
      >
        {CONTENT_STATUS.map((s) => (
          <option key={s.id} value={s.id}>{s.label}</option>
        ))}
      </select>
      {pending && <Loader2 className="absolute right-2 size-3 animate-spin text-muted-foreground" />}
    </span>
  );
}
