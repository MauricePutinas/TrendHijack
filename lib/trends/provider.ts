// Provider-Abstraktion fuer Trend-Quellen.
// Im MVP liefern nur "manual" und "demo" Daten. Echte Quellen (TikTok, Instagram,
// X, LinkedIn) sind als Platzhalter vorbereitet und greifen NICHT auf externe APIs zu.

export interface RawTrend {
  title: string;
  description: string;
  origin: string; // TrendOrigin
  exampleText?: string;
  mood: string;
  riskLevel: string;
  audience?: string;
  niche?: string;
  tags?: string[];
  popularity?: number; // 0-100
  velocity?: number; // 0-100
  source: string; // manual | demo | tiktok | instagram | x | linkedin
}

export interface TrendProvider {
  /** Eindeutige ID (z.B. "demo"). */
  id: string;
  /** Anzeigename. */
  label: string;
  /** Im MVP aktiv? Platzhalter sind false. */
  enabled: boolean;
  /** Kurzbeschreibung / Hinweis fuer Admin & Doku. */
  description: string;
  /** Trends abrufen. Platzhalter werfen NotImplemented. */
  fetchTrends(): Promise<RawTrend[]>;
}

export class ProviderNotImplementedError extends Error {
  constructor(providerId: string) {
    super(
      `Trend-Provider "${providerId}" ist im MVP nicht aktiv. ` +
        `Echte API-Anbindung bewusst nicht implementiert (siehe README › "Spätere Trend-APIs anbinden").`
    );
    this.name = "ProviderNotImplementedError";
  }
}
