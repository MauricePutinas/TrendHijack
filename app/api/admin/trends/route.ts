import { prisma } from "@/lib/db";
import { demoTrendSchema } from "@/lib/validations";
import { stringify } from "@/lib/json";
import { ok, parseBody, handleError } from "@/lib/api";

// Demo-Trend anlegen (Admin).
export async function POST(req: Request) {
  try {
    const body = await parseBody(req);
    const data = demoTrendSchema.parse(body);
    const trend = await prisma.trend.create({
      data: {
        userId: null,
        title: data.title,
        description: data.description,
        origin: data.origin,
        exampleText: data.exampleText ?? "",
        mood: data.mood,
        riskLevel: data.riskLevel,
        audience: data.audience ?? "",
        niche: data.niche ?? "",
        source: "demo",
        isDemo: true,
        tags: stringify(data.tags ?? []),
        popularity: data.popularity ?? 50,
        velocity: data.velocity ?? 50,
      },
    });
    return ok({ trend });
  } catch (error) {
    return handleError(error);
  }
}
