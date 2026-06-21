"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { FileText, FileJson, Braces, Building2, CalendarRange, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ExportBar({ translationId }: { translationId: string }) {
  const router = useRouter();
  const [client, setClient] = React.useState("");
  const [creatingCampaign, setCreatingCampaign] = React.useState(false);

  function dl(format: string, extra = "") {
    window.open(`/api/export?kind=translation&id=${translationId}&format=${format}${extra}`, "_blank");
  }

  async function createCampaign() {
    setCreatingCampaign(true);
    try {
      // Trend/Nische der Übersetzung serverseitig auflösen.
      const res = await fetch(`/api/translate/${translationId}/campaign`, { method: "POST" });
      const data = await res.json();
      if (res.ok && data.ok) {
        router.push(`/dashboard/campaigns/${data.campaignId}`);
        router.refresh();
      } else {
        alert(data.error ?? "Konnte Kampagne nicht erstellen.");
        setCreatingCampaign(false);
      }
    } catch {
      setCreatingCampaign(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => dl("markdown")}>
          <FileText className="size-4" /> Report (.md)
        </Button>
        <Button variant="outline" size="sm" onClick={() => dl("json")}>
          <FileJson className="size-4" /> Report (.json)
        </Button>
        <Button variant="outline" size="sm" onClick={() => dl("ideas-json")}>
          <Braces className="size-4" /> Ideen (.json)
        </Button>
        <Button size="sm" onClick={createCampaign} disabled={creatingCampaign}>
          {creatingCampaign ? <Loader2 className="size-4 animate-spin" /> : <CalendarRange className="size-4" />}
          7-Tage-Kampagne
        </Button>
      </div>

      <div className="flex flex-wrap items-end gap-2 rounded-xl border border-border bg-navy-200/40 p-3">
        <div className="flex-1 min-w-[180px]">
          <p className="mb-1 text-xs font-medium text-muted-foreground">Agentur-Export (Kundenname)</p>
          <Input
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="z. B. Bäckerei Müller"
            className="h-9"
          />
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => dl("agency", `&client=${encodeURIComponent(client || "Kunde")}`)}
        >
          <Building2 className="size-4" /> Agentur-Report (.md)
        </Button>
      </div>
    </div>
  );
}
