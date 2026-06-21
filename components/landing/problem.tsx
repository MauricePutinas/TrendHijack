import { Eye, Lightbulb, Rocket } from "lucide-react";
import { Card } from "@/components/ui/card";

const STEPS = [
  {
    icon: Eye,
    title: "Jeder sieht denselben Trend",
    text: "Ein Format geht viral – und tausende Creator springen drauf. Generisch, austauschbar, ohne Bezug zur eigenen Nische.",
    accent: "text-cyan",
  },
  {
    icon: Lightbulb,
    title: "Die Übersetzung fehlt",
    text: "Die eigentliche Arbeit: den Trend auf dein Thema, deine Zielgruppe und dein Angebot zu übertragen. Genau hier scheitern die meisten.",
    accent: "text-electric",
  },
  {
    icon: Rocket,
    title: "Radar macht es nutzbar",
    text: "Trend rein, Nische wählen – raus kommen Hooks, Skripte, Captions, Plattform-Versionen und eine fertige Kampagne. In Sekunden.",
    accent: "text-neon-pink",
  },
];

export function Problem() {
  return (
    <section id="problem" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Das Problem ist nicht der Trend. <span className="gradient-text">Es ist die Übersetzung.</span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          Reichweite entsteht nicht durch das Kopieren von Trends, sondern durch die clevere
          Anpassung an die eigene Nische.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Card key={s.title} className="p-6 card-hover">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-navy-200">
                <s.icon className={`size-5 ${s.accent}`} />
              </span>
              <span className="text-xs font-mono text-muted-foreground">0{i + 1}</span>
            </div>
            <h3 className="mb-2 font-semibold text-foreground">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
