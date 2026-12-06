import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3"
      aria-label="Explore Algeria — Accueil"
    >
      <span
        className={`relative grid h-11 w-11 place-items-center rounded-full border transition-colors ${
          light
            ? "border-gold/50 bg-forest-800 text-gold"
            : "border-gold/40 bg-forest text-gold"
        }`}
      >
        <Icon name="compass" size={22} />
      </span>
      <span className="leading-none">
        <span
          className={`block font-serif text-lg font-semibold tracking-[0.16em] ${
            light ? "text-beige-light" : "text-forest"
          }`}
        >
          EXPLORE
        </span>
        <span
          className={`mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.4em] ${
            light ? "text-gold-200" : "text-gold-600"
          }`}
        >
          Algeria
        </span>
      </span>
    </Link>
  );
}
