"use client";

import * as React from "react";
import { Info } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { PlatformIcon } from "@/components/platform-icon";
import { getPlatform } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { PlatformContent } from "@/lib/types";

export function PlatformContentTabs({ content }: { content: PlatformContent[] }) {
  const [active, setActive] = React.useState(0);
  const current = content[active];
  if (!current) return null;

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {content.map((p, i) => {
          const meta = getPlatform(p.platform);
          const isActive = i === active;
          return (
            <button
              key={p.platform}
              onClick={() => setActive(i)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-medium transition-all",
                isActive
                  ? "border-cyan/50 bg-cyan/10 text-cyan"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
              style={isActive ? undefined : { borderColor: "rgba(148,163,184,0.12)" }}
            >
              <PlatformIcon platform={p.platform} className="size-3.5" withColor={!isActive} />
              {meta.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        <Block title="Hook" value={current.hook} />
        <div>
          <Header title={current.platform === "twitter" ? "Thread" : "Skript / Post"} copy={current.body} />
          <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-border bg-navy-300/60 p-4 text-sm leading-relaxed text-foreground/85">
            {current.body}
          </pre>
        </div>
        <Block title="Caption" value={current.caption} />
        <div>
          <Header title="Hashtags" copy={current.hashtags.join(" ")} />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {current.hashtags.map((h) => (
              <span key={h} className="rounded-md bg-cyan/10 px-2 py-0.5 text-xs text-cyan">{h}</span>
            ))}
          </div>
        </div>
        <Block title="CTA" value={current.cta} />
        <p className="flex items-start gap-2 rounded-xl border border-electric/20 bg-electric/5 p-3 text-xs text-foreground/75">
          <Info className="mt-0.5 size-4 shrink-0 text-electric" /> {current.notes}
        </p>
      </div>
    </div>
  );
}

function Header({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
      <CopyButton text={copy} />
    </div>
  );
}

function Block({ title, value }: { title: string; value: string }) {
  return (
    <div>
      <Header title={title} copy={value} />
      <p className="mt-2 rounded-xl border border-border bg-navy-300/40 p-3 text-sm text-foreground/85">{value}</p>
    </div>
  );
}
