import { Music2, Instagram, Linkedin, Twitter, Youtube, Ghost, type LucideIcon } from "lucide-react";
import { getPlatform } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  tiktok: Music2,
  instagram: Instagram,
  linkedin: Linkedin,
  twitter: Twitter,
  youtube: Youtube,
  snapchat: Ghost,
};

export function PlatformIcon({
  platform,
  className,
  withColor = false,
}: {
  platform: string;
  className?: string;
  withColor?: boolean;
}) {
  const Icon = ICONS[platform] ?? Music2;
  const meta = getPlatform(platform);
  return (
    <Icon
      className={cn("size-4", className)}
      style={withColor ? { color: meta.color } : undefined}
    />
  );
}

export function PlatformChip({ platform, className }: { platform: string; className?: string }) {
  const meta = getPlatform(platform);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        className
      )}
      style={{
        borderColor: `${meta.color}40`,
        backgroundColor: `${meta.color}14`,
        color: meta.color,
      }}
    >
      <PlatformIcon platform={platform} className="size-3" />
      {meta.label}
    </span>
  );
}
