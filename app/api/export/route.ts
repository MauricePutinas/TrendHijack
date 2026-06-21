import { prisma } from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";
import { buildReportData } from "@/lib/export/assemble";
import { trendReportToMarkdown, agencyReportToMarkdown } from "@/lib/export/markdown";
import { reportToJson, ideasToJson } from "@/lib/export/json";
import { campaignToCsv, calendarToCsv } from "@/lib/export/csv";
import { slugify, toISODate } from "@/lib/utils";
import { fail } from "@/lib/api";

const MIME: Record<string, string> = {
  md: "text/markdown; charset=utf-8",
  csv: "text/csv; charset=utf-8",
  json: "application/json; charset=utf-8",
};

function fileResponse(content: string, filename: string, ext: string) {
  return new Response(content, {
    headers: {
      "Content-Type": MIME[ext] ?? "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const kind = url.searchParams.get("kind"); // translation | campaign | calendar
  const id = url.searchParams.get("id");
  const format = url.searchParams.get("format") ?? "markdown"; // markdown|json|csv|agency|ideas-json
  const client = url.searchParams.get("client") ?? "Kunde";

  try {
    const userId = await getCurrentUserId();

    if (kind === "translation" && id) {
      const translation = await prisma.trendTranslation.findUnique({
        where: { id },
        include: { trend: true, ideas: true },
      });
      if (!translation) return fail("Übersetzung nicht gefunden.", 404);
      const data = buildReportData(translation.trend, translation, translation.ideas);
      const base = slugify(`${data.trend.title}-${data.nicheName}`);

      if (format === "json") {
        await log(userId, "json", "report", id, `${base}.json`);
        return fileResponse(stamp(reportToJson(data)), `trend-report-${base}.json`, "json");
      }
      if (format === "ideas-json") {
        await log(userId, "json", "ideas", id, `${base}-ideen.json`);
        return fileResponse(ideasToJson(data), `content-ideen-${base}.json`, "json");
      }
      if (format === "agency") {
        const md = agencyReportToMarkdown({
          ...data,
          client,
          recommendation: data.summary,
        });
        await log(userId, "agency", "report", id, `agentur-${base}.md`);
        return fileResponse(md, `agentur-report-${base}.md`, "md");
      }
      // default: markdown report
      await log(userId, "markdown", "report", id, `${base}.md`);
      return fileResponse(trendReportToMarkdown(data), `trend-report-${base}.md`, "md");
    }

    if (kind === "campaign" && id) {
      const campaign = await prisma.campaign.findUnique({ where: { id }, include: { items: true } });
      if (!campaign) return fail("Kampagne nicht gefunden.", 404);
      const csv = campaignToCsv(
        campaign.title,
        campaign.items.map((i) => ({
          day: i.day, type: i.type, platform: i.platform, hook: i.hook,
          content: i.content, caption: i.caption, cta: i.cta, status: i.status,
        }))
      );
      const base = slugify(campaign.title);
      await log(userId, "csv", "campaign", id, `${base}.csv`);
      return fileResponse(csv, `kampagne-${base}.csv`, "csv");
    }

    if (kind === "calendar") {
      const items = await prisma.calendarItem.findMany({ where: { userId }, orderBy: { date: "asc" } });
      const csv = calendarToCsv(
        items.map((i) => ({
          date: toISODate(i.date), title: i.title, platform: i.platform,
          status: i.status, hook: i.hook, caption: i.caption, notes: i.notes,
        }))
      );
      await log(userId, "csv", "report", null, "content-kalender.csv");
      return fileResponse(csv, "content-kalender.csv", "csv");
    }

    return fail("Unbekannter Export-Typ.", 400);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Export fehlgeschlagen.", 500);
  }
}

function stamp(json: string): string {
  return json.replace('"exportedAt": null', `"exportedAt": "${new Date().toISOString()}"`);
}

async function log(
  userId: string,
  type: string,
  entity: string,
  entityId: string | null,
  filename: string
) {
  try {
    await prisma.exportLog.create({ data: { userId, type, entity, entityId, filename } });
  } catch {
    /* Logging darf den Download nie blockieren. */
  }
}
