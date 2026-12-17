"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X, MapPin } from "lucide-react";
import { CalmosLogo } from "@/components/CalmosLogo";
import { BUSINESS } from "@/data/business";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/carte", label: "La Carte" },
  { href: "/livraison-services", label: "Livraison & Services" },
  { href: "/infos-acces", label: "Horaires & Accès" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-crust-border bg-flour/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-tomato rounded"
          onClick={() => setMenuOpen(false)}
        >
          <CalmosLogo compact />
          <span className="hidden lg:flex flex-col leading-tight">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-basil">
              Artiguillon · Médoc
            </span>
            <span className="text-xs text-ash">
              Pâte fine maison · Depuis {BUSINESS.since}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-wheat text-oven font-semibold"
                    : "text-ash hover:text-oven hover:bg-wheat/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={BUSINESS.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-tomato px-4 py-2.5 text-sm font-semibold text-cream shadow-xs transition-colors hover:bg-tomato-dark"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-crust-border bg-cream text-oven md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-crust-border bg-cream px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-wheat text-oven font-semibold"
                      : "text-ash hover:bg-flour hover:text-oven"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-crust-border pt-4 text-sm text-ash">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-tomato px-4 py-3 font-semibold text-cream"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Commander · {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-crust-border bg-flour px-4 py-2.5 font-medium text-oven"
            >
              <MapPin className="h-4 w-4 text-basil" aria-hidden="true" />
              {BUSINESS.streetAddress}, {BUSINESS.city}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
