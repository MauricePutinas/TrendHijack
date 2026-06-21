import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadarVisual } from "./radar-visual";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-cyan/30 bg-gradient-to-br from-navy-200 to-navy-300 p-8 shadow-glow md:p-14">
        <div className="grid-bg absolute inset-0 opacity-30" aria-hidden />
        <div className="absolute -right-20 -top-20 hidden opacity-20 md:block">
          <RadarVisual />
        </div>
        <div className="relative max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
            Der nächste Trend kommt bestimmt. <span className="gradient-text">Bist du bereit?</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Starte kostenlos, übersetze deinen ersten Trend in Sekunden und plane gleich deine
            ganze Content-Woche.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/dashboard">
              <Button size="lg">
                Kostenlos starten <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/dashboard/trends/new">
              <Button size="lg" variant="outline">Eigenen Trend eintragen</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
