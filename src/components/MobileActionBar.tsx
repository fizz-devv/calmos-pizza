import Link from "next/link";
import { Phone, UtensilsCrossed, Navigation } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-crust-border bg-cream/95 px-2 py-2 backdrop-blur-md shadow-[0_-4px_18px_rgba(29,25,22,0.08)] md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
        <a
          href={BUSINESS.phoneHref}
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-tomato py-2.5 text-xs font-semibold text-cream active:bg-tomato-dark"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Appeler</span>
        </a>

        <Link
          href="/carte"
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-wheat py-2.5 text-xs font-semibold text-oven active:bg-crust-border"
        >
          <UtensilsCrossed className="h-4 w-4 text-tomato" aria-hidden="true" />
          <span>La Carte</span>
        </Link>

        <a
          href={BUSINESS.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-basil-soft py-2.5 text-xs font-semibold text-basil active:opacity-90"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          <span>Itinéraire</span>
        </a>
      </div>
    </div>
  );
}
