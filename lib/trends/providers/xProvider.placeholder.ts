// xProvider (PLATZHALTER)
// ⚠️ Im MVP NICHT aktiv. Keine echten X-/Twitter-API-Aufrufe.
//
// Spätere Anbindung (Skizze):
//  - ENV benötigt: X_API_BEARER_TOKEN
//  - Quelle: Trends-API / gefilterter Stream (Trending Topics)
//  - fetchTrends() würde Antworten in RawTrend[] mappen.

import { ProviderNotImplementedError, type RawTrend, type TrendProvider } from "../provider";

export const xProvider: TrendProvider = {
  id: "x",
  label: "X / Twitter (Platzhalter)",
  enabled: false,
  description:
    "Platzhalter für die spätere X-/Twitter-Anbindung. Benötigt X_API_BEARER_TOKEN. Im MVP ohne externe Aufrufe.",
  async fetchTrends(): Promise<RawTrend[]> {
    throw new ProviderNotImplementedError("x");
  },
};
