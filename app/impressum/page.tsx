import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";

export const metadata = { title: "Impressum" };

export default function ImpressumPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">Impressum</h1>
        <p className="mb-8 text-sm text-muted-foreground">Platzhalter – bitte mit deinen echten Angaben ersetzen (§ 5 DDG / § 18 MStV).</p>

        <div className="space-y-6 text-sm leading-relaxed text-foreground/85">
          <Section title="Angaben gemäß § 5 DDG">
            [Dein Name / Firmenname]<br />
            [Straße und Hausnummer]<br />
            [PLZ und Ort]<br />
            [Land]
          </Section>
          <Section title="Kontakt">
            Telefon: [Telefonnummer]<br />
            E-Mail: [E-Mail-Adresse]
          </Section>
          <Section title="Umsatzsteuer-ID">
            [USt-IdNr., falls vorhanden]
          </Section>
          <Section title="Verantwortlich für den Inhalt">
            [Name der verantwortlichen Person]
          </Section>
          <Section title="Hinweis">
            TrendHijack Radar ist ein Demo-/MVP-Projekt. Die generierten Inhalte sind Vorschläge.
            Für die Veröffentlichung und die Einhaltung der Regeln der jeweiligen Plattform bist du
            selbst verantwortlich.
          </Section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-semibold text-foreground">{title}</h2>
      <p>{children}</p>
    </section>
  );
}
