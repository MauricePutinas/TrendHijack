import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { parseStringArray } from "@/lib/json";
import { PageHeader } from "@/components/dashboard/page-header";
import { NicheManager, type NicheData } from "@/components/niches/niche-manager";

export const dynamic = "force-dynamic";
export const metadata = { title: "Nischen-Profile" };

export default async function NichesPage() {
  const user = await getCurrentUser();
  const niches = await prisma.nicheProfile.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "asc" },
  });

  const data: NicheData[] = niches.map((n) => ({
    id: n.id,
    name: n.name,
    audience: n.audience,
    offer: n.offer,
    tone: n.tone,
    noGoTopics: parseStringArray(n.noGoTopics),
    platforms: parseStringArray(n.platforms),
    ctaStyle: n.ctaStyle,
    isBusiness: n.isBusiness,
    isLocal: n.isLocal,
  }));

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Nischen-Profile"
        description="Speichere Zielgruppe, Angebot, Tonalität, No-Gos und Plattformen. Jede Trend-Übersetzung wird darauf zugeschnitten."
      />
      <NicheManager niches={data} />
    </div>
  );
}
