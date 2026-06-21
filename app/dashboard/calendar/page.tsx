import { Download } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { toISODate } from "@/lib/utils";
import { PageHeader } from "@/components/dashboard/page-header";
import { CalendarBoard } from "@/components/calendar/calendar-board";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";
export const metadata = { title: "Content-Kalender" };

export default async function CalendarPage() {
  const user = await getCurrentUser();
  const items = await prisma.calendarItem.findMany({
    where: { userId: user.id },
    orderBy: { date: "asc" },
  });

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Content-Kalender"
        description="Plane Ideen und Kampagnen-Posts. Ändere den Status per Klick und exportiere alles als CSV."
      >
        <a href="/api/export?kind=calendar&format=csv" target="_blank" rel="noreferrer">
          <Button variant="outline"><Download className="size-4" /> CSV-Export</Button>
        </a>
      </PageHeader>

      <CalendarBoard
        today={toISODate(new Date())}
        items={items.map((i) => ({
          id: i.id,
          title: i.title,
          platform: i.platform,
          status: i.status,
          date: i.date.toISOString(),
          hook: i.hook,
        }))}
      />
    </div>
  );
}
