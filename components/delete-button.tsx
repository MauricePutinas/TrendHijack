"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DeleteButtonProps {
  endpoint: string; // voller Pfad inkl. ID
  redirectTo?: string;
  label?: string;
  confirmText?: string;
  iconOnly?: boolean;
  variant?: React.ComponentProps<typeof Button>["variant"];
  size?: React.ComponentProps<typeof Button>["size"];
}

export function DeleteButton({
  endpoint,
  redirectTo,
  label = "Löschen",
  confirmText = "Wirklich löschen?",
  iconOnly = false,
  variant = "ghost",
  size = "sm",
}: DeleteButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  async function onClick() {
    if (!confirm(confirmText)) return;
    setLoading(true);
    try {
      const res = await fetch(endpoint, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) throw new Error(data.error ?? "Fehlgeschlagen.");
      if (redirectTo) {
        router.push(redirectTo);
      }
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Löschen fehlgeschlagen.");
      setLoading(false);
    }
  }

  return (
    <Button variant={variant} size={size} onClick={onClick} disabled={loading} aria-label={label}>
      {loading ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
      {!iconOnly && label}
    </Button>
  );
}
