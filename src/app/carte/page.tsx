import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { MenuBrowser } from "@/components/MenuBrowser";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "La Carte — 31 Pizzas artisanales Ø 33 cm & Boissons",
  description:
    "Consultez la carte complète de Calmos Pizza à Saint-Germain-d'Esteuil : 31 pizzas artisanales Ø 33 cm à pâte fine maison (Base Tomate, Base Crème, Spéciales, Divines), suppléments et boissons.",
  alternates: {
    canonical: "/carte",
  },
};

export default function CartePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
      <header className="flex flex-col justify-between gap-5 border-b border-crust-border pb-7 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-basil">
            Format unique Ø 33 cm · Pâte fine faite maison
          </p>
          <h1 className="font-display text-4xl font-semibold text-oven sm:text-5xl">
            La Carte
          </h1>
          <p className="max-w-2xl text-sm text-ash sm:text-base">
            31 recettes artisanales et 7 boissons. Filtrez par gamme ou
            recherchez un ingrédient en un instant.
          </p>
        </div>

        <a
          href={BUSINESS.phoneHref}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-tomato px-5 py-3 text-sm font-semibold text-cream shadow-xs transition-colors hover:bg-tomato-dark"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Commander · {BUSINESS.phoneDisplay}</span>
        </a>
      </header>

      <MenuBrowser />
    </div>
  );
}
