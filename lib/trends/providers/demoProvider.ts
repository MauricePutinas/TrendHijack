// demoProvider
// Liefert die interne Demo-Trendbibliothek (10 Trends). Voll funktionsfähig,
// ohne externe API.

import { DEMO_TRENDS } from "@/lib/demo-trends";
import type { RawTrend, TrendProvider } from "../provider";

export const demoProvider: TrendProvider = {
  id: "demo",
  label: "Demo-Trendbibliothek",
  enabled: true,
  description:
    "Kuratierte, format-orientierte Demo-Trends. Funktionieren in jeder Nische und sind ideal zum Testen des Übersetzers.",
  async fetchTrends(): Promise<RawTrend[]> {
    return DEMO_TRENDS.map((t) => ({ ...t }));
  },
};
