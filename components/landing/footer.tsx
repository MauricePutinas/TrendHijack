import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-navy-300/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-3 text-sm text-muted-foreground">
              Verwandle Social-Media-Trends in verwertbare Content-Ideen für deine Nische.
              Lokales MVP – ohne automatische Posts, ohne externe Social-Media-APIs.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h4 className="mb-3 text-sm font-semibold text-foreground">Produkt</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground">Features</a></li>
                <li><a href="#pricing" className="hover:text-foreground">Preise</a></li>
                <li><Link href="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold text-foreground">Tools</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/dashboard/translate" className="hover:text-foreground">Trend-Übersetzer</Link></li>
                <li><Link href="/dashboard/campaigns" className="hover:text-foreground">Kampagnen</Link></li>
                <li><Link href="/dashboard/calendar" className="hover:text-foreground">Kalender</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold text-foreground">Rechtliches</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/datenschutz" className="hover:text-foreground">Datenschutz</Link></li>
                <li><Link href="/impressum" className="hover:text-foreground">Impressum</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 TrendHijack Radar. Demo-/MVP-Projekt.</p>
          <p>Beachte stets die Regeln der jeweiligen Plattform. Es werden keine Inhalte automatisch veröffentlicht.</p>
        </div>
      </div>
    </footer>
  );
}
