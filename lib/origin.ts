import type { PlatformId } from "./constants";

// Trend-Ursprung (TrendOrigin) -> Plattform-ID (oder null fuer neutrale Quellen).
const ORIGIN_TO_PLATFORM: Record<string, PlatformId> = {
  TikTok: "tiktok",
  Instagram: "instagram",
  X: "twitter",
  LinkedIn: "linkedin",
  YouTube: "youtube",
  Snapchat: "snapchat",
};

export function mapOriginToPlatform(origin: string): PlatformId | null {
  return ORIGIN_TO_PLATFORM[origin] ?? null;
}
