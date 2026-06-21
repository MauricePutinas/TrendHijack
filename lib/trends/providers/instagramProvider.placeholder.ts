// instagramProvider (PLATZHALTER)
// ⚠️ Im MVP NICHT aktiv. Keine echten Instagram-/Meta-API-Aufrufe.
//
// Spätere Anbindung (Skizze):
//  - ENV benötigt: INSTAGRAM_API_KEY (Meta Graph API Access Token)
//  - Quelle: Reels-Trends / Hashtag-Insights (Business-Account erforderlich)
//  - fetchTrends() würde Antworten in RawTrend[] mappen.

import { ProviderNotImplementedError, type RawTrend, type TrendProvider } from "../provider";

export const instagramProvider: TrendProvider = {
  id: "instagram",
  label: "Instagram (Platzhalter)",
  enabled: false,
  description:
    "Platzhalter für die spätere Instagram-Anbindung. Benötigt INSTAGRAM_API_KEY. Im MVP ohne externe Aufrufe.",
  async fetchTrends(): Promise<RawTrend[]> {
    throw new ProviderNotImplementedError("instagram");
  },
};
