import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Problem } from "@/components/landing/problem";
import { DemoExample } from "@/components/landing/demo-example";
import { Features } from "@/components/landing/features";
import { Faq } from "@/components/landing/faq";
import { CtaSection } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";
import { PricingCards } from "@/components/pricing-cards";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <DemoExample />
        <Features />

        <section id="pricing" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Faire Preise für jede Phase
            </h2>
            <p className="mt-4 text-muted-foreground">
              Starte kostenlos. Upgrade, wenn du mehr Trend-Übersetzungen brauchst.
            </p>
          </div>
          <PricingCards mode="landing" />
        </section>

        <Faq />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
