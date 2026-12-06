"use client";

import Icon from "@/components/ui/Icon";
import { useFavorites, useLanguage } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils";

type FavoriteButtonProps = {
  slug: string;
  variant?: "icon" | "full";
  className?: string;
};

export default function FavoriteButton({
  slug,
  variant = "icon",
  className
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { t } = useLanguage();
  const active = isFavorite(slug);
  const label = active ? t.common.removeFavorite : t.common.addFavorite;

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={() => toggleFavorite(slug)}
        aria-pressed={active}
        aria-label={label}
        title={label}
        className={cn(
          "grid h-10 w-10 place-items-center rounded-full border backdrop-blur transition-all duration-300",
          active
            ? "border-gold bg-gold text-forest-800"
            : "border-white/40 bg-white/20 text-white hover:bg-white/35",
          className
        )}
      >
        <Icon name="heart" size={18} filled={active} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(slug)}
      aria-pressed={active}
      className={cn(
        "btn w-full",
        active
          ? "bg-gold text-forest-800 hover:bg-gold-400"
          : "border border-forest/20 bg-white text-forest hover:border-forest hover:bg-forest hover:text-beige-light",
        className
      )}
    >
      <Icon name="heart" size={18} filled={active} />
      {active ? t.common.inFavorites : t.common.addFavorite}
    </button>
  );
}
