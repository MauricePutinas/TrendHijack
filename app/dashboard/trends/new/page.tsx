import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { TrendForm } from "@/components/trends/trend-form";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Trend eintragen" };

export default function NewTrendPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/dashboard/trends">
        <Button variant="ghost" size="sm" className="mb-4"><ArrowLeft className="size-4" /> Zurück zu Trends</Button>
      </Link>
      <PageHeader
        title="Trend eintragen"
        description="Trage einen Trend manuell ein. Danach übersetzt du ihn mit einem Klick in Content für deine Nische."
      />
      <TrendForm />
    </div>
  );
}
