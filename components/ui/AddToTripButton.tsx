"use client";

import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useLanguage, usePlanner } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils";

export default function AddToTripButton({
  slug,
  className
}: {
  slug: string;
  className?: string;
}) {
  const { addToActiveTrip, activeTrip } = usePlanner();
  const { t, lang } = useLanguage();

  const added = Boolean(
    activeTrip?.steps.some((step) => step.destinationSlug === slug)
  );

  if (added) {
    return (
      <Link
        href="/planner"
        className={cn("btn bg-gold text-forest-800 hover:bg-gold-400", className)}
      >
        <Icon name="check" size={18} />
        {t.common.addedToTrip}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() =>
        addToActiveTrip(slug, lang === "fr" ? "Mon voyage" : "My trip")
      }
      className={cn(
        "btn border border-forest/20 bg-white text-forest hover:border-forest hover:bg-forest hover:text-beige-light",
        className
      )}
    >
      <Icon name="plus" size={18} />
      {t.common.addToTrip}
    </button>
  );
}
