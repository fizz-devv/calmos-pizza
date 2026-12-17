import type { Metadata } from "next";
import { MapPin, Phone, Mail, Navigation, ExternalLink } from "lucide-react";
import { OpeningHoursCard } from "@/components/OpeningHoursCard";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Horaires & Accès",
  description:
    "Horaires d'ouverture et accès à Calmos Pizza : 1 Route d'Artiguillon, 33340 Saint-Germain-d'Esteuil (Médoc). Itinéraire Google Maps, téléphone 09 50 24 26 16 et contact.",
  alternates: {
    canonical: "/infos-acces",
  },
};

export default function InfosAccesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 space-y-10">
      <header className="space-y-2 border-b border-crust-border pb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-basil">
          {BUSINESS.locality} · {BUSINESS.region}
        </p>
        <h1 className="font-display text-4xl font-semibold text-oven sm:text-5xl">
          Horaires &amp; Accès
        </h1>
        <p className="max-w-2xl text-sm text-ash sm:text-base">
          Retrouvez nos horaires de la semaine, notre adresse exacte à
          Saint-Germain-d&apos;Esteuil et l&apos;itinéraire Google Maps.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Bloc 1 — Horaires complets + indicateur du jour actuel */}
        <div className="lg:col-span-6">
          <OpeningHoursCard />
        </div>

        {/* Bloc 2 — Coordonnées, accès Google Maps & réseaux */}
        <section
          aria-labelledby="acces-title"
          className="rounded-3xl border border-crust-border bg-cream p-6 sm:p-8 lg:col-span-6 space-y-6"
        >
          <div className="flex items-center gap-3 border-b border-crust-border pb-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-tomato/10 text-tomato">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="acces-title"
                className="font-display text-2xl font-semibold text-oven"
              >
                Venir chez Calmos Pizza
              </h2>
              <p className="text-xs text-ash">
                Parking gratuit devant la pizzeria · Accès PMR
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-crust-border bg-flour p-5 space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-basil">
              Adresse
            </p>
            <p className="font-display text-xl font-semibold text-oven">
              {BUSINESS.name}
            </p>
            <p className="text-sm text-oven">{BUSINESS.streetAddress}</p>
            <p className="text-sm text-ash">
              {BUSINESS.postalCode} {BUSINESS.city} ({BUSINESS.region})
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-basil px-5 py-3.5 text-sm font-semibold text-cream transition-opacity hover:opacity-95"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>Itinéraire Google Maps</span>
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-tomato px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-tomato-dark"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>

          <div className="space-y-3 border-t border-crust-border pt-5 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-ash">
                <Mail className="h-4 w-4 text-oven" aria-hidden="true" />
                E-mail
              </span>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="font-semibold text-oven hover:text-tomato transition-colors"
              >
                {BUSINESS.email}
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-ash">Réseaux sociaux</span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-crust-border bg-flour px-3.5 py-1.5 text-xs font-semibold text-oven hover:bg-wheat"
                >
                  <span>Instagram ({BUSINESS.instagramHandle})</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-crust-border bg-flour px-3.5 py-1.5 text-xs font-semibold text-oven hover:bg-wheat"
                >
                  <span>Facebook</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
