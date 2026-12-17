import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  ArrowRight,
  Star,
  Award,
  Truck,
  Flame,
  Clock,
  MapPin,
} from "lucide-react";
import { BUSINESS, VERIFIED_REVIEWS } from "@/data/business";

export default function HomePage() {
  return (
    <div className="space-y-16 pb-16 sm:space-y-20 sm:pb-20">
      {/* Bloc 1 — Hero éditorial asymétrique */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-crust-border bg-cream px-3.5 py-1.5 text-xs font-semibold text-oven shadow-2xs">
              <span className="inline-flex items-center gap-1 text-honey">
                <Star className="h-3.5 w-3.5 fill-honey" aria-hidden="true" />
                {BUSINESS.ratings.googleScore}
              </span>
              <span className="text-ash">
                ({BUSINESS.ratings.googleCount} avis Google)
              </span>
              <span className="text-crust-border" aria-hidden="true">
                ·
              </span>
              <span className="text-basil">
                À {BUSINESS.locality} depuis {BUSINESS.since}
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-oven sm:text-5xl lg:text-[3.35rem]">
              Pizzas artisanales à pâte fine maison à Saint-Germain-d&apos;Esteuil
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ash sm:text-lg">
              31 recettes Ø 33 cm préparées sur place à Artiguillon : sur place
              en terrasse, à emporter ou en livraison locale dès 20 €.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Link
                href="/carte"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-tomato px-6 py-3.5 text-sm font-semibold text-cream shadow-xs transition-colors hover:bg-tomato-dark"
              >
                <span>Découvrir la carte</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-oven/20 bg-cream px-6 py-3.5 text-sm font-semibold text-oven transition-colors hover:bg-wheat"
              >
                <Phone className="h-4 w-4 text-tomato" aria-hidden="true" />
                <span>Commander · {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-crust-border bg-wheat shadow-sm">
              <Image
                src="/images/hero-pizzas-calmos.jpg"
                alt="Assortiment de pizzas artisanales Calmos Pizza sur pelles en bois : Magret, Petonk', Raclette et Regina"
                width={1080}
                height={864}
                priority
                className="h-auto w-full object-cover"
              />
              <div className="flex items-center justify-between gap-3 border-t border-crust-border bg-cream/95 px-5 py-3 text-xs text-ash">
                <span className="font-semibold text-oven">
                  Magret · Petonk&apos; · Raclette · Regina
                </span>
                <span className="shrink-0 font-medium text-basil">
                  Format unique Ø 33 cm
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — 3 repères factuels + mosaïque de vraies photos */}
      <section
        aria-label="L'essentiel Calmos Pizza"
        className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8"
      >
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-crust-border bg-cream p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-tomato/10 text-tomato">
              <Flame className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold text-oven">
              Pâte fine maison · Ø 33 cm
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ash">
              31 pizzas réparties en 4 gammes : Base Tomate, Base Crème, Les
              Spéciales et Les Divines.
            </p>
          </div>

          <div className="rounded-3xl border border-crust-border bg-cream p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-honey/15 text-honey">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold text-oven">
              Fidélité : 10 = 11e offerte
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ash">
              10 pizzas achetées chez Calmos Pizza, la 11e est offerte.
            </p>
          </div>

          <div className="rounded-3xl border border-crust-border bg-cream p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-basil-soft text-basil">
              <Truck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold text-oven">
              Sur place, à emporter &amp; livraison
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ash">
              Livraison locale dès {BUSINESS.delivery.minOrder} (frais{" "}
              {BUSINESS.delivery.fee}, offerte dès {BUSINESS.delivery.freeFrom}
              ).
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <figure className="overflow-hidden rounded-3xl border border-crust-border bg-cream">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-wheat">
              <Image
                src="/images/calzone-maison.jpg"
                alt="Calzone maison dorée au four chez Calmos Pizza"
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="font-semibold text-oven">Calzone (chausson)</span>
              <span className="font-display font-bold text-tomato">12,50 €</span>
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-3xl border border-crust-border bg-cream">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-wheat">
              <Image
                src="/images/pizza-creme-gratinee.jpg"
                alt="Gros plan sur une pizza base crème gratinée et dorée Calmos Pizza"
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="font-semibold text-oven">Base Crème gratinée</span>
              <span className="text-xs font-medium text-ash">Dès 11,90 €</span>
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-3xl border border-crust-border bg-cream">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-wheat">
              <Image
                src="/images/pizza-4-fromages.jpg"
                alt="Pizza 4 Fromages base crème dans sa boîte prête à emporter"
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="font-semibold text-oven">4 Fromages</span>
              <span className="font-display font-bold text-tomato">12,50 €</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Bloc 3 — Avis vérifiés des habitués + bandeau compact Horaires & Accès */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-basil">
                Retours vérifiés
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-oven">
                Les avis des habitués
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-wheat px-3.5 py-1.5 text-sm font-semibold text-oven">
              <Star
                className="h-4 w-4 fill-honey text-honey"
                aria-hidden="true"
              />
              <span>
                {BUSINESS.ratings.googleScore} / 5 ·{" "}
                {BUSINESS.ratings.googleCount} avis Google
              </span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {VERIFIED_REVIEWS.map((review) => (
              <blockquote
                key={review.author}
                className="flex flex-col justify-between rounded-3xl border border-crust-border bg-cream p-6"
              >
                <p className="text-sm leading-relaxed text-oven">
                  « {review.quote} »
                </p>
                <footer className="mt-5 flex items-center justify-between border-t border-crust-border/70 pt-3.5 text-xs text-ash">
                  <span className="font-semibold text-oven">
                    {review.author}
                  </span>
                  <span>
                    {review.date} · {review.source}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-crust-border bg-wheat/80 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-wider text-basil">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Mar–Ven midi &amp; soir · Sam–Dim soir
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {BUSINESS.streetAddress}, {BUSINESS.city}
              </span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-oven">
              Envie d&apos;une pizza ce soir à Artiguillon ?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/infos-acces"
              className="inline-flex items-center gap-2 rounded-full bg-oven px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-oven/90"
            >
              <span>Horaires &amp; accès</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-crust-border bg-cream px-5 py-3 text-sm font-semibold text-oven transition-colors hover:bg-flour"
            >
              <MapPin className="h-4 w-4 text-basil" aria-hidden="true" />
              <span>Itinéraire Google Maps</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
