// linkedinProvider (PLATZHALTER)
// ⚠️ Im MVP NICHT aktiv. Keine echten LinkedIn-API-Aufrufe.
//
// Spätere Anbindung (Skizze):
//  - ENV benötigt: LINKEDIN_API_KEY (OAuth 2.0)
//  - Quelle: Themen-/Hashtag-Trends (eingeschränkter Zugriff)
//  - fetchTrends() würde Antworten in RawTrend[] mappen.

import { ProviderNotImplementedError, type RawTrend, type TrendProvider } from "../provider";

export const linkedinProvider: TrendProvider = {
  id: "linkedin",
  label: "LinkedIn (Platzhalter)",
  enabled: false,
  description:
    "Platzhalter für die spätere LinkedIn-Anbindung. Benötigt LINKEDIN_API_KEY. Im MVP ohne externe Aufrufe.",
  async fetchTrends(): Promise<RawTrend[]> {
    throw new ProviderNotImplementedError("linkedin");
  },
};
