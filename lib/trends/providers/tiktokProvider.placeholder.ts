// tiktokProvider (PLATZHALTER)
// ⚠️ Im MVP NICHT aktiv. Keine echten TikTok-API-Aufrufe.
//
// Spätere Anbindung (Skizze):
//  - ENV benötigt: TIKTOK_API_KEY (bzw. OAuth-Client/Secret)
//  - Endpunkt: TikTok Research/Display API (Trending Sounds/Hashtags)
//  - fetchTrends() würde Roh-Antworten in RawTrend[] mappen.
//  - Rate-Limits, Caching & Einwilligung der Plattform beachten!

import { ProviderNotImplementedError, type RawTrend, type TrendProvider } from "../provider";

export const tiktokProvider: TrendProvider = {
  id: "tiktok",
  label: "TikTok (Platzhalter)",
  enabled: false,
  description:
    "Platzhalter für die spätere TikTok-Anbindung. Benötigt TIKTOK_API_KEY. Im MVP ohne externe Aufrufe.",
  async fetchTrends(): Promise<RawTrend[]> {
    throw new ProviderNotImplementedError("tiktok");
  },
};
