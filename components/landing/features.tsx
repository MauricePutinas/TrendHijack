import {
  Wand2, ListChecks, ShieldCheck, CalendarRange, Download, Layers, Radar, Building2,
} from "lucide-react";
import { Card } from "@/components/ui/card";

const FEATURES = [
  { icon: Wand2, title: "Trend-Übersetzer", text: "Aus einem Trend + deiner Nische werden Hooks, Skripte, Captions & Hashtags – für jede Plattform passend adaptiert.", color: "#22d3ee" },
  { icon: ListChecks, title: "20 Content-Ideen", text: "Pro Trend 20 konkrete Ideen mit Plattform-Empfehlung, Aufwand und Viral-Potenzial.", color: "#3b82f6" },
  { icon: ShieldCheck, title: "Risk & Brand-Fit-Check", text: "Regelbasierter Check: zu kontrovers? Zu privat? B2B-tauglich? Inklusive Markenfit-Score und sicherer Alternative.", color: "#34d399" },
  { icon: CalendarRange, title: "7-Tage-Kampagnen", text: "Von Teaser bis Angebot: eine komplette Wochenkampagne mit Plattform, Hook, Content und CTA pro Tag.", color: "#ec4899" },
  { icon: Layers, title: "Nischen-Profile", text: "Speichere Zielgruppe, Angebot, Tonalität, No-Gos & Plattformen – jede Übersetzung wird darauf zugeschnitten.", color: "#a855f7" },
  { icon: Radar, title: "Trend-Radar", text: "Demo-Trendbibliothek mit bewährten Formaten plus eigene Trends – visuell im Radar dargestellt.", color: "#fbbf24" },
  { icon: Download, title: "Export überall hin", text: "Trend-Report als Markdown, Kampagne als CSV, Ideen als JSON – plus Copy-Buttons für jeden Text.", color: "#22d3ee" },
  { icon: Building2, title: "Agentur-Modus", text: "Strukturierter Export pro Kunde: Nische, Trend, Empfehlung, Risiken & Content-Vorschläge.", color: "#3b82f6" },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Alles, um aus Trends <span className="gradient-text">echten Content</span> zu machen
        </h2>
        <p className="mt-4 text-muted-foreground">
          Kein leeres Trend-Dashboard – sondern ein Werkzeug, das dir die Arbeit abnimmt.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <Card key={f.title} className="p-5 card-hover">
            <span
              className="mb-4 flex size-10 items-center justify-center rounded-xl border border-border"
              style={{ backgroundColor: `${f.color}14` }}
            >
              <f.icon className="size-5" style={{ color: f.color }} />
            </span>
            <h3 className="mb-1.5 font-semibold text-foreground">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
