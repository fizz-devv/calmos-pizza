import type { Metadata } from "next";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales de l'EURL CALMOS PIZZA, pizzeria artisanale à Saint-Germain-d'Esteuil (33340).",
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
      <header className="space-y-2 border-b border-crust-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-basil">
          Informations réglementaires
        </p>
        <h1 className="font-display text-4xl font-semibold text-oven">
          Mentions légales
        </h1>
      </header>

      <section className="rounded-3xl border border-crust-border bg-cream p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-oven">
          Éditeur du site
        </h2>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-2xl bg-flour p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-ash">
              Raison sociale
            </dt>
            <dd className="mt-1 font-semibold text-oven">
              {BUSINESS.legalName} — {BUSINESS.legalForm}
            </dd>
          </div>

          <div className="rounded-2xl bg-flour p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-ash">
              Capital social
            </dt>
            <dd className="mt-1 font-semibold text-oven">{BUSINESS.capital}</dd>
          </div>

          <div className="rounded-2xl bg-flour p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-ash">
              Gérant / Responsable de publication
            </dt>
            <dd className="mt-1 font-semibold text-oven">{BUSINESS.manager}</dd>
          </div>

          <div className="rounded-2xl bg-flour p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-ash">
              Siège social &amp; établissement
            </dt>
            <dd className="mt-1 font-semibold text-oven">
              {BUSINESS.fullAddress}
            </dd>
          </div>

          <div className="rounded-2xl bg-flour p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-ash">
              SIREN / SIRET
            </dt>
            <dd className="mt-1 font-semibold text-oven">
              SIREN {BUSINESS.siren} · SIRET {BUSINESS.siret}
            </dd>
          </div>

          <div className="rounded-2xl bg-flour p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-ash">
              RCS &amp; TVA intracommunautaire
            </dt>
            <dd className="mt-1 font-semibold text-oven">
              {BUSINESS.rcs} · TVA {BUSINESS.tva}
            </dd>
          </div>

          <div className="rounded-2xl bg-flour p-4 sm:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wider text-ash">
              Contact
            </dt>
            <dd className="mt-1 font-semibold text-oven">
              <a
                href={`mailto:${BUSINESS.email}`}
                className="underline underline-offset-2 hover:text-tomato"
              >
                {BUSINESS.email}
              </a>{" "}
              ·{" "}
              <a
                href={BUSINESS.phoneHref}
                className="underline underline-offset-2 hover:text-tomato"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="rounded-3xl border border-crust-border bg-cream p-6 sm:p-8 space-y-3 text-sm leading-relaxed text-ash">
        <h2 className="font-display text-2xl font-semibold text-oven">
          Hébergement &amp; données personnelles
        </h2>
        <p>
          Ce site vitrine est hébergé sur l&apos;infrastructure cloud Vercel
          Inc. (440 N Barranca Ave #4133, Covina, CA 91723, États-Unis).
        </p>
        <p>
          Ce site ne dépose aucun cookie publicitaire et ne collecte aucune
          donnée personnelle via formulaire. Pour toute question, contactez{" "}
          <a
            href={`mailto:${BUSINESS.email}`}
            className="font-semibold text-oven underline underline-offset-2"
          >
            {BUSINESS.email}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
