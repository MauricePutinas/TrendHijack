"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Braucht TrendHijack Radar Zugriff auf meine Social-Media-Konten?",
    a: "Nein. Im MVP gibt es bewusst keine Anbindung an echte Plattform-APIs und es wird nichts automatisch gepostet. Du trägst Trends manuell ein oder nutzt die Demo-Trendbibliothek. Eine saubere Provider-Struktur für spätere echte Trendquellen ist bereits vorbereitet.",
  },
  {
    q: "Wie funktioniert die Übersetzung technisch?",
    a: "Die Engine ist regelbasiert: Sie kombiniert bewährte Content-Formate mit deinem Nischen-Profil (Zielgruppe, Angebot, Tonalität, Plattformen) und erzeugt daraus Hooks, Skripte, Captions, Hashtags und Kampagnen – deterministisch und nachvollziehbar.",
  },
  {
    q: "Für wen ist das Tool gedacht?",
    a: "Für Creator, Selbstständige, kleine Firmen und Agenturen, die regelmäßig Content produzieren und Trends gezielt für ihre Nische nutzen wollen – statt sie nur zu kopieren.",
  },
  {
    q: "Was bedeutet der Markenfit-Score?",
    a: "Ein Wert von 0–100, der zeigt, wie gut ein Trend zu deiner Marke passt – basierend auf Stimmung, Plattform, Zielgruppe, Themen-Relevanz und Risiko. Dazu gibt es einen Risiko-Check mit Warnhinweisen und einer sicheren Alternative.",
  },
  {
    q: "Kann ich die Ergebnisse exportieren?",
    a: "Ja: Trend-Reports als Markdown, Kampagnenpläne als CSV und Content-Ideen als JSON. Für Agenturen gibt es zusätzlich einen strukturierten Kunden-Export. Außerdem hat jeder Text einen Copy-Button.",
  },
  {
    q: "Muss ich Plattformregeln selbst beachten?",
    a: "Ja. TrendHijack Radar liefert Vorschläge und Vorlagen. Die Einhaltung der Richtlinien der jeweiligen Plattform (z. B. Urheberrecht, Werbekennzeichnung) liegt in deiner Verantwortung.",
  },
];

export function Faq() {
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-20">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Häufige Fragen</h2>
      </div>
      <div className="space-y-3">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="rounded-xl border border-border bg-card/60 backdrop-blur-md">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-foreground">{item.q}</span>
                <ChevronDown className={cn("size-5 shrink-0 text-cyan transition-transform", isOpen && "rotate-180")} />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
