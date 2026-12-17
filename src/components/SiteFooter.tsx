import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { CalmosLogo } from "@/components/CalmosLogo";
import { BUSINESS } from "@/data/business";

export function SiteFooter() {
  return (
    <footer className="border-t border-crust-border bg-oven text-flour pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <CalmosLogo compact />
            <p className="text-sm leading-relaxed text-flour/80">
              Pizzas artisanales Ø 33 cm à pâte fine faite maison, sur place, à
              emporter et en livraison locale à {BUSINESS.locality} (
              {BUSINESS.city}) depuis {BUSINESS.since}.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-flour/20 px-3 py-1.5 text-xs font-medium text-flour/90 transition-colors hover:border-flour/50 hover:text-cream"
              >
                Instagram ({BUSINESS.instagramHandle})
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-flour/20 px-3 py-1.5 text-xs font-medium text-flour/90 transition-colors hover:border-flour/50 hover:text-cream"
              >
                Facebook
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-cream">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm text-flour/80">
              <li>
                <Link href="/" className="hover:text-cream transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/carte"
                  className="hover:text-cream transition-colors"
                >
                  La Carte (31 pizzas &amp; boissons)
                </Link>
              </li>
              <li>
                <Link
                  href="/livraison-services"
                  className="hover:text-cream transition-colors"
                >
                  Livraison &amp; Services
                </Link>
              </li>
              <li>
                <Link
                  href="/infos-acces"
                  className="hover:text-cream transition-colors"
                >
                  Horaires &amp; Accès
                </Link>
              </li>
              <li>
                <Link
                  href="/mentions-legales"
                  className="hover:text-cream transition-colors"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-cream">
              Contact &amp; Accès
            </h2>
            <ul className="space-y-2.5 text-sm text-flour/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-honey"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream underline decoration-flour/30 underline-offset-4 transition-colors"
                >
                  {BUSINESS.fullAddress}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-honey"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.phoneHref}
                  className="font-semibold hover:text-cream transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-honey"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="hover:text-cream transition-colors"
                >
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
            <p className="pt-1 text-xs text-flour/60">
              Fermé le lundi · Mar–Ven midi &amp; soir · Sam–Dim soir
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-flour/15 pt-6 text-xs text-flour/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name} — {BUSINESS.city} (
            {BUSINESS.region})
          </p>
          <p>
            <Link
              href="/mentions-legales"
              className="hover:text-flour transition-colors"
            >
              EURL {BUSINESS.legalName} · SIREN {BUSINESS.siren} · Mentions
              légales
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
