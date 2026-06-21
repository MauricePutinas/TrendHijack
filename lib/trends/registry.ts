// Zentrale Registry aller Trend-Provider.
// Neue Quellen hier registrieren – die App nutzt nur "enabled" Provider.

import type { TrendProvider } from "./provider";
import { manualProvider } from "./providers/manualProvider";
import { demoProvider } from "./providers/demoProvider";
import { tiktokProvider } from "./providers/tiktokProvider.placeholder";
import { instagramProvider } from "./providers/instagramProvider.placeholder";
import { xProvider } from "./providers/xProvider.placeholder";
import { linkedinProvider } from "./providers/linkedinProvider.placeholder";

export const TREND_PROVIDERS: TrendProvider[] = [
  manualProvider,
  demoProvider,
  tiktokProvider,
  instagramProvider,
  xProvider,
  linkedinProvider,
];

export function getProvider(id: string): TrendProvider | undefined {
  return TREND_PROVIDERS.find((p) => p.id === id);
}

export function getEnabledProviders(): TrendProvider[] {
  return TREND_PROVIDERS.filter((p) => p.enabled);
}

export { manualProvider, demoProvider };
