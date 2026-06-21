"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Radar, Wand2, CalendarRange, Calendar, Layers, Download,
  CreditCard, Shield, Menu, X, Plus, type LucideIcon,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface ShellUsage {
  plan: string;
  planName: string;
  used: number;
  limit: number;
  percent: number;
  unlimited: boolean;
}

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Übersicht", icon: LayoutDashboard },
  { href: "/dashboard/trends", label: "Trends & Radar", icon: Radar },
  { href: "/dashboard/translate", label: "Trend übersetzen", icon: Wand2 },
  { href: "/dashboard/campaigns", label: "Kampagnen", icon: CalendarRange },
  { href: "/dashboard/calendar", label: "Content-Kalender", icon: Calendar },
  { href: "/dashboard/niches", label: "Nischen-Profile", icon: Layers },
  { href: "/dashboard/exports", label: "Export", icon: Download },
  { href: "/dashboard/billing", label: "Abo & Nutzung", icon: CreditCard },
  { href: "/dashboard/admin", label: "Admin", icon: Shield },
];

function UsageMeter({ usage }: { usage: ShellUsage }) {
  return (
    <div className="rounded-xl border border-border bg-navy-200/60 p-3">
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-medium text-foreground">{usage.planName}-Plan</span>
        <span className="text-muted-foreground">
          {usage.unlimited ? "∞" : `${usage.used}/${usage.limit}`}
        </span>
      </div>
      {!usage.unlimited && <Progress value={usage.percent} className="h-1.5" />}
      <p className="mt-1.5 text-[11px] text-muted-foreground">
        {usage.unlimited
          ? "Unbegrenzte Übersetzungen"
          : `${Math.max(0, usage.limit - usage.used)} Übersetzungen übrig`}
      </p>
      <Link href="/dashboard/billing">
        <Button variant="outline" size="sm" className="mt-2 w-full">Plan verwalten</Button>
      </Link>
    </div>
  );
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      {NAV.map((item) => {
        const active =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-cyan/10 text-cyan shadow-[inset_0_0_0_1px_rgba(34,211,238,0.25)]"
                : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
            )}
          >
            <item.icon className="size-4 shrink-0" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function DashboardShell({
  usage,
  userName,
  children,
}: {
  usage: ShellUsage;
  userName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-border bg-navy-300/60 backdrop-blur-xl lg:flex">
        <div className="flex h-16 items-center border-b border-border px-5">
          <Link href="/"><Logo /></Link>
        </div>
        <div className="px-3 pt-4">
          <Link href="/dashboard/translate">
            <Button className="w-full"><Plus className="size-4" /> Trend übersetzen</Button>
          </Link>
        </div>
        <NavLinks pathname={pathname} />
        <div className="border-t border-border p-3">
          <UsageMeter usage={usage} />
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-600/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col border-r border-border bg-navy-300">
            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <Logo />
              <button onClick={() => setMobileOpen(false)} aria-label="Schließen">
                <X className="size-5 text-muted-foreground" />
              </button>
            </div>
            <NavLinks pathname={pathname} onNavigate={() => setMobileOpen(false)} />
            <div className="border-t border-border p-3"><UsageMeter usage={usage} /></div>
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-border bg-navy/70 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Menü">
              <Menu className="size-5 text-foreground" />
            </button>
            <div className="lg:hidden"><Logo withText={false} /></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-foreground">{userName}</p>
              <p className="text-xs text-muted-foreground">{usage.planName}-Plan</p>
            </div>
            <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-electric text-sm font-bold text-navy-600">
              {userName.slice(0, 1).toUpperCase()}
            </span>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
