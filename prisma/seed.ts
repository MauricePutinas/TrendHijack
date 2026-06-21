// Seed-Daten fuer TrendHijack Radar.
// Erzeugt: Demo-Nutzer, 5 Nischenprofile, 10 Demo-Trends, 3 Kampagnen,
// Übersetzungen (je 20 Content-Ideen) und Kalendereinträge.

import { PrismaClient } from "@prisma/client";
import { DEMO_TRENDS } from "../lib/demo-trends";
import { translateTrend } from "../lib/generators/trendTranslator";
import { generateCampaign, campaignTitle } from "../lib/generators/campaignGenerator";
import type { NicheInput, TrendInput } from "../lib/types";

const prisma = new PrismaClient();

const DEMO_USER_EMAIL = "demo@trendhijack.app";

function stringify(v: unknown) {
  return JSON.stringify(v);
}
function addDays(d: Date, days: number) {
  const n = new Date(d);
  n.setDate(n.getDate() + days);
  return n;
}

interface NicheSeed extends NicheInput {
  slug: string;
}

const NICHES: NicheSeed[] = [
  {
    name: "KI-Automatisierung",
    slug: "ki-automatisierung",
    audience: "Selbstständige & kleine Teams, die Prozesse automatisieren wollen",
    offer: "Done-for-you Automatisierungen & KI-Workflows",
    tone: "klar, kompetent, leicht frech",
    noGoTopics: ["Politik", "Religion"],
    platforms: ["linkedin", "tiktok", "instagram"],
    ctaStyle: "Kommentier „AUTO“ und ich schick dir die Vorlage.",
    isBusiness: true,
    isLocal: false,
  },
  {
    name: "Webdesign",
    slug: "webdesign",
    audience: "Lokale Firmen & Gründer, die eine bessere Website brauchen",
    offer: "Conversion-starke Websites in 14 Tagen",
    tone: "professionell, nahbar, visuell",
    noGoTopics: ["Billig-Versprechen"],
    platforms: ["instagram", "linkedin", "youtube"],
    ctaStyle: "Schreib „SITE“ für ein kostenloses Mini-Audit.",
    isBusiness: true,
    isLocal: true,
  },
  {
    name: "Fitness",
    slug: "fitness",
    audience: "Berufstätige 25–45, die ohne Stundenplan fit werden wollen",
    offer: "Online-Coaching & einfache Trainingspläne",
    tone: "motivierend, ehrlich, locker",
    noGoTopics: ["Crash-Diäten", "Body-Shaming"],
    platforms: ["tiktok", "instagram", "youtube"],
    ctaStyle: "Sichere dir den Plan – Link in der Bio.",
    isBusiness: false,
    isLocal: false,
  },
  {
    name: "Immobilien",
    slug: "immobilien",
    audience: "Eigentümer & Käufer in der Region, 30–60",
    offer: "Maklerservice mit ehrlicher Beratung",
    tone: "seriös, vertrauensvoll, regional",
    noGoTopics: ["Spekulation", "Politik"],
    platforms: ["instagram", "linkedin"],
    ctaStyle: "Vereinbare dein kostenloses Wertgespräch.",
    isBusiness: true,
    isLocal: true,
  },
  {
    name: "Restaurant",
    slug: "restaurant",
    audience: "Gäste & Foodies in der Stadt, die Neues entdecken wollen",
    offer: "Saisonale Küche & Events vor Ort",
    tone: "warm, einladend, genussvoll",
    noGoTopics: ["Politik", "Religion"],
    platforms: ["instagram", "tiktok", "snapchat"],
    ctaStyle: "Reserviere deinen Tisch fürs Wochenende.",
    isBusiness: false,
    isLocal: true,
  },
];

function rawToTrendInput(raw: (typeof DEMO_TRENDS)[number]): TrendInput {
  return {
    title: raw.title,
    description: raw.description,
    origin: raw.origin,
    exampleText: raw.exampleText,
    mood: raw.mood,
    riskLevel: raw.riskLevel,
    audience: raw.audience,
    niche: raw.niche,
  };
}

async function clear() {
  // In Abhaengigkeits-Reihenfolge loeschen.
  await prisma.contentIdea.deleteMany();
  await prisma.trendTranslation.deleteMany();
  await prisma.campaignItem.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.calendarItem.deleteMany();
  await prisma.exportLog.deleteMany();
  await prisma.trend.deleteMany();
  await prisma.nicheProfile.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.user.deleteMany();
}

async function main() {
  console.log("🌱  Seeding TrendHijack Radar …");
  await clear();

  // 1) Nutzer + Subscriptions
  const demo = await prisma.user.create({
    data: {
      email: DEMO_USER_EMAIL,
      name: "Demo Creator",
      role: "admin",
      subscription: {
        create: {
          plan: "pro",
          status: "active",
          translationsUsed: 7,
          translationsLimit: 200,
          periodResetAt: addDays(new Date(), 23),
        },
      },
    },
  });

  await prisma.user.create({
    data: {
      email: "max@beispiel.de",
      name: "Max Mustermann",
      role: "user",
      subscription: {
        create: { plan: "starter", status: "active", translationsUsed: 12, translationsLimit: 30 },
      },
    },
  });

  await prisma.user.create({
    data: {
      email: "agentur@beispiel.de",
      name: "Studio Nord (Agency)",
      role: "user",
      subscription: {
        create: { plan: "agency", status: "active", translationsUsed: 134, translationsLimit: -1 },
      },
    },
  });

  // 2) Nischenprofile
  const niches = [];
  for (const n of NICHES) {
    const created = await prisma.nicheProfile.create({
      data: {
        userId: demo.id,
        name: n.name,
        slug: n.slug,
        audience: n.audience,
        offer: n.offer,
        tone: n.tone,
        noGoTopics: stringify(n.noGoTopics),
        platforms: stringify(n.platforms),
        ctaStyle: n.ctaStyle,
        isBusiness: !!n.isBusiness,
        isLocal: !!n.isLocal,
      },
    });
    niches.push({ record: created, input: n });
  }

  // 3) Demo-Trends (10)
  const trends = [];
  for (const raw of DEMO_TRENDS) {
    const created = await prisma.trend.create({
      data: {
        userId: null,
        title: raw.title,
        description: raw.description,
        origin: raw.origin,
        exampleText: raw.exampleText ?? "",
        mood: raw.mood,
        riskLevel: raw.riskLevel,
        audience: raw.audience ?? "",
        niche: raw.niche ?? "",
        source: "demo",
        isDemo: true,
        tags: stringify(raw.tags ?? []),
        popularity: raw.popularity ?? 50,
        velocity: raw.velocity ?? 50,
      },
    });
    trends.push({ record: created, raw });
  }

  // 4) Zwei manuell eingetragene Trends (Demo-Nutzer)
  await prisma.trend.create({
    data: {
      userId: demo.id,
      title: "„Stille Walks“ statt Hustle-Content",
      description:
        "Gegenbewegung zum Dauer-Hustle: ruhige, ehrliche Inhalte ohne Reizüberflutung. Funktioniert als Kontrast-Positionierung.",
      origin: "Diskussion",
      exampleText: "Immer mehr Creator posten bewusst ruhige, ungeschnittene Inhalte.",
      mood: "emotional",
      riskLevel: "niedrig",
      audience: "Überforderte Online-Nutzer",
      niche: "KI-Automatisierung",
      source: "manual",
      isDemo: false,
      tags: stringify(["slowcontent", "antihustle"]),
      popularity: 54,
      velocity: 62,
    },
  });

  // 5) Übersetzungen (je 20 Ideen) fuer 3 Kombinationen
  const combos = [
    { trend: trends[0], niche: niches[0] }, // POV x KI
    { trend: trends[4], niche: niches[2] }, // Hot Take x Fitness
    { trend: trends[9], niche: niches[3] }, // Case Study x Immobilien
  ];

  for (const combo of combos) {
    const trendInput = rawToTrendInput(combo.trend.raw);
    const result = translateTrend(trendInput, combo.niche.input);
    await prisma.trendTranslation.create({
      data: {
        userId: demo.id,
        trendId: combo.trend.record.id,
        nicheProfileId: combo.niche.record.id,
        nicheName: combo.niche.input.name,
        brandFitScore: result.brandFit.score,
        riskLevel: result.risk.riskLevel,
        warnings: stringify(result.risk.warnings),
        safeAlternative: result.risk.safeAlternative,
        summary: result.summary,
        platformContent: stringify(result.platformContent),
        ideas: {
          create: result.ideas.map((idea) => ({
            trendId: combo.trend.record.id,
            title: idea.title,
            platform: idea.platform,
            hook: idea.hook,
            description: idea.description,
            caption: idea.caption,
            hashtags: stringify(idea.hashtags),
            format: idea.format,
            effort: idea.effort,
            viralPotential: idea.viralPotential,
            brandFitScore: idea.brandFitScore,
            riskNote: idea.riskNote,
          })),
        },
      },
    });
  }

  // 6) 3 Beispielkampagnen
  for (const combo of combos) {
    const trendInput = rawToTrendInput(combo.trend.raw);
    const days = generateCampaign(trendInput, combo.niche.input);
    await prisma.campaign.create({
      data: {
        userId: demo.id,
        trendId: combo.trend.record.id,
        nicheProfileId: combo.niche.record.id,
        title: campaignTitle(trendInput, combo.niche.input),
        nicheName: combo.niche.input.name,
        goal: `Trend „${combo.trend.record.title}“ über 7 Tage in der Nische „${combo.niche.input.name}“ ausspielen.`,
        status: combo === combos[0] ? "aktiv" : "entwurf",
        items: {
          create: days.map((d) => ({
            day: d.day,
            platform: d.platform,
            type: d.type,
            hook: d.hook,
            content: d.content,
            caption: d.caption,
            cta: d.cta,
            status: d.day <= 2 ? "geplant" : "idee",
          })),
        },
      },
    });
  }

  // 7) Kalendereinträge
  const today = new Date();
  const calItems = [
    { title: "Teaser: KI-Automatisierung", platform: "instagram", offset: 0, status: "geplant" },
    { title: "Hot Take Reel: Fitness", platform: "tiktok", offset: 1, status: "entwurf" },
    { title: "LinkedIn-Post: Immobilien Case Study", platform: "linkedin", offset: 2, status: "idee" },
    { title: "Story-Umfrage: Webdesign", platform: "instagram", offset: 3, status: "idee" },
    { title: "YouTube Short: Tool der Woche", platform: "youtube", offset: 5, status: "geplant" },
    { title: "Snapchat Storytime: Restaurant", platform: "snapchat", offset: -1, status: "veroeffentlicht" },
  ];
  for (const c of calItems) {
    await prisma.calendarItem.create({
      data: {
        userId: demo.id,
        title: c.title,
        platform: c.platform,
        contentType: "custom",
        status: c.status,
        date: addDays(today, c.offset),
        hook: "Automatisch geplanter Eintrag aus dem Seed.",
        caption: "",
        notes: "",
      },
    });
  }

  // 8) Beispiel-Export-Log
  await prisma.exportLog.create({
    data: {
      userId: demo.id,
      type: "markdown",
      entity: "report",
      filename: "trend-report-pov-ki-automatisierung.md",
    },
  });

  const counts = {
    users: await prisma.user.count(),
    niches: await prisma.nicheProfile.count(),
    trends: await prisma.trend.count(),
    translations: await prisma.trendTranslation.count(),
    ideas: await prisma.contentIdea.count(),
    campaigns: await prisma.campaign.count(),
    calendar: await prisma.calendarItem.count(),
  };
  console.log("✅  Seed fertig:", counts);
}

main()
  .catch((e) => {
    console.error("❌  Seed-Fehler:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
