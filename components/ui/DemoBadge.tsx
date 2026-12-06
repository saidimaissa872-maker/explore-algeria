import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export default function DemoBadge({
  label,
  className,
  tone = "gold"
}: {
  label: string;
  className?: string;
  tone?: "gold" | "forest" | "light";
}) {
  const tones = {
    gold: "bg-gold/15 text-gold-700 ring-1 ring-gold/30",
    forest: "bg-forest/10 text-forest ring-1 ring-forest/20",
    light: "bg-white/15 text-beige-light ring-1 ring-white/25 backdrop-blur"
  };
  return (
    <span className={cn("badge", tones[tone], className)}>
      <Icon name="info" size={13} />
      {label}
    </span>
  );
}
