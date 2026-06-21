import { z } from "zod";
import {
  MOOD_IDS,
  RISK_IDS,
  TREND_ORIGINS,
  PLATFORM_IDS,
  CONTENT_STATUS_IDS,
} from "./constants";

const tuple = <T extends string>(arr: readonly T[]) => arr as unknown as [T, ...T[]];

export const trendSchema = z.object({
  title: z.string().min(3, "Mindestens 3 Zeichen").max(160),
  description: z.string().min(5, "Bitte beschreibe den Trend").max(2000),
  origin: z.enum(tuple(TREND_ORIGINS)),
  exampleText: z.string().max(4000).optional().default(""),
  mood: z.enum(tuple(MOOD_IDS)),
  riskLevel: z.enum(tuple(RISK_IDS)),
  audience: z.string().max(400).optional().default(""),
  niche: z.string().max(200).optional().default(""),
});
export type TrendFormValues = z.infer<typeof trendSchema>;

const stringArray = z
  .union([z.array(z.string()), z.string()])
  .transform((v) =>
    Array.isArray(v)
      ? v.filter(Boolean)
      : v
          .split(/[,\n]/)
          .map((s) => s.trim())
          .filter(Boolean)
  );

export const nicheSchema = z.object({
  name: z.string().min(2, "Name benötigt").max(120),
  audience: z.string().min(2, "Zielgruppe benötigt").max(400),
  offer: z.string().max(400).optional().default(""),
  tone: z.string().max(200).optional().default(""),
  noGoTopics: stringArray.optional().default([]),
  platforms: z.array(z.enum(tuple(PLATFORM_IDS))).optional().default([]),
  ctaStyle: z.string().max(300).optional().default(""),
  isBusiness: z.boolean().optional().default(false),
  isLocal: z.boolean().optional().default(false),
});
export type NicheFormValues = z.infer<typeof nicheSchema>;

export const translateSchema = z.object({
  trendId: z.string().min(1, "Trend benötigt"),
  nicheProfileId: z.string().min(1, "Nische benötigt"),
});

export const campaignSchema = z.object({
  trendId: z.string().min(1),
  nicheProfileId: z.string().min(1),
  title: z.string().max(200).optional(),
});

export const calendarItemSchema = z.object({
  title: z.string().min(2).max(200),
  platform: z.string().optional().default(""),
  date: z.string().min(4).refine((v) => !Number.isNaN(new Date(v).getTime()), "Ungültiges Datum"),
  status: z.enum(tuple(CONTENT_STATUS_IDS)).optional().default("idee"),
  hook: z.string().max(500).optional().default(""),
  caption: z.string().max(2000).optional().default(""),
  notes: z.string().max(2000).optional().default(""),
  contentType: z.string().optional().default("custom"),
  refId: z.string().optional(),
  campaignId: z.string().optional(),
});

export const statusUpdateSchema = z.object({
  id: z.string().min(1),
  status: z.string().min(1),
});

export const planUpdateSchema = z.object({
  userId: z.string().min(1),
  plan: z.enum(["free", "starter", "pro", "agency"]),
});

export const demoTrendSchema = trendSchema.extend({
  popularity: z.number().min(0).max(100).optional().default(50),
  velocity: z.number().min(0).max(100).optional().default(50),
  tags: stringArray.optional().default([]),
});

// PATCH-Schema ohne Defaults: nicht gesendete Felder bleiben "undefined"
// (werden also nicht ueberschrieben). Enums & Wertebereiche werden validiert.
export const adminTrendPatchSchema = z.object({
  title: z.string().min(3).max(160).optional(),
  description: z.string().min(5).max(2000).optional(),
  origin: z.enum(tuple(TREND_ORIGINS)).optional(),
  mood: z.enum(tuple(MOOD_IDS)).optional(),
  riskLevel: z.enum(tuple(RISK_IDS)).optional(),
  exampleText: z.string().max(4000).optional(),
  audience: z.string().max(400).optional(),
  popularity: z.number().min(0).max(100).optional(),
  velocity: z.number().min(0).max(100).optional(),
  tags: stringArray.optional(),
});

// Status-Wert (fuer PATCH-Endpunkte) gegen erlaubte Werte pruefen.
export const statusValueSchema = z.enum(tuple(CONTENT_STATUS_IDS));
