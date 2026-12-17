import type { Metadata } from "next";
import Link from "next/link";
import {
  Truck,
  Phone,
  ExternalLink,
  Star,
  Store,
  CreditCard,
  Check,
  Award,
  ArrowRight,
} from "lucide-react";
import { BUSINESS, ONSITE_SERVICES, PAYMENT_METHODS } from "@/data/business";

export const metadata: Metadata = {
  title: "Livraison & Services",
  description:
    "Livraison locale autour de Saint-Germain-d'Esteuil dès 20 € (offerte dès 60 €), commande Uber Eats, terrasse, parking gratuit, accès PMR, Wi-Fi et moyens de paiement chez Calmos Pizza.",
  alternates: {
    canonical: "/livraison-services",
  },
};

export default function LivraisonServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 space-y-12">
      <header className="space-y-2 border-b border-crust-border pb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-basil">
          Sur place · À emporter · Livraison locale
        </p>
        <h1 className="font-display text-4xl font-semibold text-oven sm:text-5xl">
          Livraison &amp; Services
        </h1>
        <p className="max-w-2xl text-sm text-ash sm:text-base">
          Toutes les modalités pratiques pour profiter de nos pizzas artisanales
          à {BUSINESS.locality} ({BUSINESS.city}) ou directement chez vous.
        </p>
      </header>

      {/* Bloc 1 — Livraison locale & Uber Eats */}
      <section
        aria-labelledby="livraison-title"
        className="grid gap-6 lg:grid-cols-12"
      >
        <div className="rounded-3xl border border-crust-border bg-cream p-6 sm:p-8 lg:col-span-7 space-y-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-tomato/10 text-tomato">
              <Truck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="livraison-title"
                className="font-display text-2xl font-semibold text-oven sm:text-3xl"
              >
                Livraison locale directe
              </h2>
              <p className="text-xs text-ash">
                Autour de Saint-Germain-d&apos;Esteuil
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-crust-border bg-flour p-4">
              <p className="text-xs font-medium text-ash">Frais de livraison</p>
              <p className="mt-1 font-display text-2xl font-bold text-oven">
                {BUSINESS.delivery.fee}
              </p>
            </div>
            <div className="rounded-2xl border border-crust-border bg-flour p-4">
              <p className="text-xs font-medium text-ash">Commande minimum</p>
              <p className="mt-1 font-display text-2xl font-bold text-oven">
                {BUSINESS.delivery.minOrder}
              </p>
            </div>
            <div className="rounded-2xl border border-basil/25 bg-basil-soft p-4">
              <p className="text-xs font-semibold text-basil">
                Livraison offerte
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-basil">
                Dès {BUSINESS.delivery.freeFrom}
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-ash">
            Pour connaître les communes desservies autour de
            Saint-Germain-d&apos;Esteuil et commander en direct aux tarifs de la
            carte, appelez la pizzeria au{" "}
            <a
              href={BUSINESS.phoneHref}
              className="font-semibold text-oven underline underline-offset-2"
            >
              {BUSINESS.phoneDisplay}
            </a>
            .
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-tomato px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-tomato-dark"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Appeler · {BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              href="/carte"
              className="inline-flex items-center gap-2 rounded-full border border-crust-border bg-flour px-5 py-3 text-sm font-semibold text-oven transition-colors hover:bg-wheat"
            >
              <span>Voir la carte</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside className="flex flex-col justify-between gap-6 rounded-3xl border border-crust-border bg-wheat/70 p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-oven border border-crust-border">
              <Star
                className="h-3.5 w-3.5 fill-honey text-honey"
                aria-hidden="true"
              />
              <span>
                {BUSINESS.ratings.uberEatsScore} / 5 ({BUSINESS.ratings.uberEatsCount}{" "}
                notes sur Uber Eats)
              </span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-oven">
              Également disponible sur Uber Eats
            </h3>
            <p className="text-sm leading-relaxed text-ash">
              Calmos Pizza est aussi référencée sur Uber Eats si vous préférez
              commander en ligne via la plateforme.
            </p>
          </div>

          <div className="space-y-4">
            <a
              href={BUSINESS.uberEatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-oven px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-oven/90"
            >
              <span>Ouvrir la page Uber Eats</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-2.5 rounded-2xl border border-honey/35 bg-cream px-4 py-3 text-xs text-oven">
              <Award
                className="h-4 w-4 shrink-0 text-honey"
                aria-hidden="true"
              />
              <span>
                <strong>Fidélité en direct :</strong> {BUSINESS.loyalty}.
              </span>
            </div>
          </div>
        </aside>
      </section>

      {/* Bloc 2 — Sur place, À emporter & Moyens de paiement */}
      <section
        aria-labelledby="sur-place-title"
        className="grid gap-6 md:grid-cols-12"
      >
        <div className="rounded-3xl border border-crust-border bg-cream p-6 sm:p-8 md:col-span-7 space-y-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-basil-soft text-basil">
              <Store className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2
              id="sur-place-title"
              className="font-display text-2xl font-semibold text-oven"
            >
              Sur place &amp; à emporter
            </h2>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {ONSITE_SERVICES.map((service) => (
              <li
                key={service.title}
                className="rounded-2xl border border-crust-border bg-flour p-4"
              >
                <h3 className="font-semibold text-oven">{service.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-ash">
                  {service.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-crust-border bg-cream p-6 sm:p-8 md:col-span-5 space-y-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-wheat text-oven">
              <CreditCard className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl font-semibold text-oven">
              Moyens de paiement
            </h2>
          </div>

          <ul className="space-y-3">
            {PAYMENT_METHODS.map((method) => (
              <li
                key={method}
                className="flex items-start gap-3 rounded-2xl border border-crust-border bg-flour px-4 py-3 text-sm font-medium text-oven"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-basil"
                  aria-hidden="true"
                />
                <span>{method}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
