import { getCurrentUser } from "@/lib/auth";
import { getUsage } from "@/lib/usage";
import { DashboardShell } from "@/components/dashboard/shell";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  const usage = await getUsage(user.id);

  return (
    <DashboardShell
      userName={user.name ?? "Creator"}
      usage={{
        plan: usage.plan,
        planName: usage.planName,
        used: usage.used,
        limit: usage.limit,
        percent: usage.percent,
        unlimited: usage.unlimited,
      }}
    >
      {children}
    </DashboardShell>
  );
}
