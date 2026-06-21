import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";

export const metadata = { title: "Datenschutz" };

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">Datenschutzerklärung</h1>
        <p className="mb-8 text-sm text-muted-foreground">Platzhalter – bitte vor Veröffentlichung rechtlich prüfen lassen.</p>

        <div className="space-y-6 text-sm leading-relaxed text-foreground/85">
          <Section title="1. Verantwortlicher">
            Verantwortlich für die Datenverarbeitung ist der Betreiber dieser Anwendung
            (siehe <a href="/impressum" className="text-cyan hover:underline">Impressum</a>).
            Dieses MVP wird primär lokal betrieben.
          </Section>

          <Section title="2. Welche Daten verarbeitet werden">
            TrendHijack Radar speichert nur die Daten, die du selbst eingibst: Trends, Nischenprofile,
            generierte Content-Ideen, Kampagnen und Kalendereinträge. Diese werden in einer lokalen
            SQLite-Datenbank gespeichert. Es findet <strong>keine</strong> Anbindung an externe
            Social-Media-APIs statt und es werden <strong>keine</strong> Inhalte automatisch veröffentlicht.
          </Section>

          <Section title="3. Keine externen Trackingdienste">
            In diesem MVP sind keine Analyse- oder Tracking-Dienste von Drittanbietern eingebunden.
            Es werden keine personenbezogenen Daten an Dritte verkauft.
          </Section>

          <Section title="4. Zahlungsabwicklung (Lemon Squeezy)">
            Sofern die Bezahlung aktiviert wird, erfolgt die Abwicklung über den Dienstleister
            Lemon Squeezy. Dabei gelten dessen Datenschutzbestimmungen. Im Demo-/MVP-Modus ist die
            Bezahlung nur vorbereitet und nicht aktiv.
          </Section>

          <Section title="5. Deine Rechte">
            Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung
            deiner Daten. Da die Daten lokal gespeichert werden, kannst du sie jederzeit selbst löschen.
          </Section>

          <Section title="6. Plattformregeln">
            Die App erstellt Vorschläge. Für die Veröffentlichung und die Einhaltung der jeweiligen
            Plattform-Richtlinien (z. B. Urheberrecht, Werbekennzeichnung) bist du selbst verantwortlich.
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
