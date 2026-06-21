// manualProvider
// Liefert keine externen Daten – der Nutzer trägt Trends selbst ein.
// Dient als Referenz-Implementierung der TrendProvider-Schnittstelle.

import type { RawTrend, TrendProvider } from "../provider";

export const manualProvider: TrendProvider = {
  id: "manual",
  label: "Manuelle Eingabe",
  enabled: true,
  description:
    "Nutzer tragen Trends selbst ein (Formular). Keine externe Quelle, volle Kontrolle.",
  async fetchTrends(): Promise<RawTrend[]> {
    // Manuelle Trends entstehen über das Eingabeformular und werden direkt
    // in der Datenbank gespeichert – dieser Provider liefert daher nichts.
    return [];
  },
};
