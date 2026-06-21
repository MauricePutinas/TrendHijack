import Link from "next/link";
import { ArrowRight, Radar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RadarVisual } from "./radar-visual";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
        <div className="animate-fade-up">
          <Badge variant="default" className="mb-5">
            <Radar className="size-3" /> Trend-Radar für deine Nische
          </Badge>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-5xl md:text-6xl">
            Verwandle <span className="gradient-text">Trends</span> in Content für deine Nische
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Trends sehen alle. Aber kaum jemand weiß, wie er sie für die eigene Nische nutzt.
            TrendHijack Radar übersetzt jeden Trend in fertige Hooks, Skripte, Captions und
            ganze 7-Tage-Kampagnen – für TikTok, Reels, LinkedIn, X, YouTube und Snapchat.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/dashboard">
              <Button size="lg">
                Jetzt Trend übersetzen <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="#demo">
              <Button size="lg" variant="outline">
                <Sparkles className="size-4" /> Demo ansehen
              </Button>
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-cyan" /> 6 Plattformen</span>
            <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-electric" /> 20 Ideen pro Trend</span>
            <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-neon" /> Risk- & Brand-Fit-Check</span>
          </div>
        </div>
        <div className="relative animate-fade-up animate-delay-200">
          <div className="absolute -inset-6 rounded-full bg-cyan/10 blur-3xl" aria-hidden />
          <RadarVisual className="relative" />
        </div>
      </div>
    </section>
  );
}
