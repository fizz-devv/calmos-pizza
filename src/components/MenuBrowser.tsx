"use client";

import { useMemo, useState } from "react";
import {
  Search,
  X,
  Leaf,
  Award,
  PlusCircle,
  Phone,
  Wine,
} from "lucide-react";
import {
  ALCOHOL_WARNING,
  DRINKS,
  PIZZA_CATEGORIES,
  PIZZAS,
  SUPPLEMENTS,
  type PizzaCategoryId,
} from "@/data/menu";
import { BUSINESS } from "@/data/business";

type TabId = "all" | PizzaCategoryId | "boissons";
type QuickFilter = "none" | "vege" | "tomate" | "creme";

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const TABS: { id: TabId; label: string; count: number }[] = [
  { id: "all", label: "Toutes", count: PIZZAS.length },
  ...PIZZA_CATEGORIES.map((c) => ({
    id: c.id as TabId,
    label: c.label,
    count: c.count,
  })),
  { id: "boissons", label: "Boissons", count: DRINKS.length },
];

export function MenuBrowser() {
  const [activeTab, setActiveTab] = useState<TabId>("all");
  const [search, setSearch] = useState("");
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("none");

  const normalizedQuery = normalize(search.trim());

  const filteredPizzas = useMemo(() => {
    return PIZZAS.filter((pizza) => {
      if (
        activeTab !== "all" &&
        activeTab !== "boissons" &&
        pizza.category !== activeTab
      ) {
        return false;
      }
      if (quickFilter === "vege" && !pizza.vegetarian) return false;
      if (quickFilter === "tomate" && pizza.base !== "tomate") return false;
      if (quickFilter === "creme" && pizza.base !== "creme") return false;

      if (normalizedQuery) {
        const haystack = normalize(
          `${pizza.name} ${pizza.subtitle ?? ""} ${pizza.ingredients}`
        );
        return haystack.includes(normalizedQuery);
      }
      return true;
    });
  }, [activeTab, quickFilter, normalizedQuery]);

  const filteredDrinks = useMemo(() => {
    if (!normalizedQuery) return DRINKS;
    return DRINKS.filter((drink) =>
      normalize(`${drink.name} ${drink.format}`).includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const groupedPizzas = useMemo(() => {
    return PIZZA_CATEGORIES.map((category) => ({
      ...category,
      items: filteredPizzas.filter((p) => p.category === category.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredPizzas]);

  const isDrinksOnly = activeTab === "boissons";
  const showDrinksSection =
    isDrinksOnly || (activeTab === "all" && !normalizedQuery && quickFilter === "none");

  return (
    <div className="space-y-8">
      {/* Barre de navigation par catégories + recherche instantanée */}
      <div className="rounded-3xl border border-crust-border bg-cream p-4 sm:p-6 shadow-xs space-y-4">
        <div
          role="tablist"
          aria-label="Catégories de la carte"
          className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === "boissons") {
                    setQuickFilter("none");
                  }
                }}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-oven text-cream"
                    : "bg-flour text-ash hover:bg-wheat hover:text-oven"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    active
                      ? "bg-cream/15 text-cream"
                      : "bg-cream text-ash border border-crust-border"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ash"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher une pizza ou un ingrédient (magret, chèvre, pétoncles…)"
              aria-label="Rechercher dans la carte"
              className="w-full rounded-2xl border border-crust-border bg-flour py-2.5 pl-10 pr-10 text-sm text-oven placeholder:text-ash/70 focus:border-tomato focus:bg-cream focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Effacer la recherche"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ash hover:bg-wheat hover:text-oven"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {!isDrinksOnly && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setQuickFilter((prev) => (prev === "vege" ? "none" : "vege"))
                }
                aria-pressed={quickFilter === "vege"}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  quickFilter === "vege"
                    ? "border-basil bg-basil text-cream"
                    : "border-crust-border bg-flour text-basil hover:bg-basil-soft"
                }`}
              >
                <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                Végétarienne
              </button>
              <button
                type="button"
                onClick={() =>
                  setQuickFilter((prev) =>
                    prev === "tomate" ? "none" : "tomate"
                  )
                }
                aria-pressed={quickFilter === "tomate"}
                className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  quickFilter === "tomate"
                    ? "border-tomato bg-tomato text-cream"
                    : "border-crust-border bg-flour text-ash hover:bg-wheat hover:text-oven"
                }`}
              >
                Base Tomate
              </button>
              <button
                type="button"
                onClick={() =>
                  setQuickFilter((prev) =>
                    prev === "creme" ? "none" : "creme"
                  )
                }
                aria-pressed={quickFilter === "creme"}
                className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  quickFilter === "creme"
                    ? "border-oven bg-oven text-cream"
                    : "border-crust-border bg-flour text-ash hover:bg-wheat hover:text-oven"
                }`}
              >
                Base Crème
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Liste des pizzas */}
      {!isDrinksOnly && (
        <div className="space-y-10">
          {groupedPizzas.length === 0 ? (
            <div className="rounded-3xl border border-crust-border bg-cream p-10 text-center">
              <p className="font-display text-xl text-oven">
                Aucune pizza ne correspond à votre recherche.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setQuickFilter("none");
                  setActiveTab("all");
                }}
                className="mt-4 inline-flex items-center rounded-full bg-wheat px-4 py-2 text-sm font-semibold text-oven hover:bg-crust-border"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            groupedPizzas.map((group) => (
              <section key={group.id} aria-labelledby={`cat-${group.id}`}>
                <div className="mb-4 flex items-baseline justify-between border-b border-crust-border pb-2.5">
                  <h2
                    id={`cat-${group.id}`}
                    className="font-display text-2xl font-semibold text-oven sm:text-3xl"
                  >
                    {group.label}
                  </h2>
                  <span className="text-xs font-semibold uppercase tracking-wider text-ash">
                    {group.items.length}{" "}
                    {group.items.length > 1 ? "pizzas" : "pizza"} · Ø 33 cm
                  </span>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  {group.items.map((pizza) => (
                    <article
                      key={pizza.id}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-crust-border bg-cream p-4 sm:p-5 transition-colors hover:border-tomato/40"
                    >
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-semibold text-oven">
                            {pizza.name}
                          </h3>
                          {pizza.subtitle && (
                            <span className="rounded-full bg-wheat px-2.5 py-0.5 text-[11px] font-semibold text-ash">
                              {pizza.subtitle}
                            </span>
                          )}
                          {pizza.vegetarian && (
                            <span
                              title="Recette végétarienne"
                              className="inline-flex items-center gap-1 rounded-full bg-basil-soft px-2 py-0.5 text-[11px] font-semibold text-basil"
                            >
                              <Leaf className="h-3 w-3" aria-hidden="true" />
                              Végé
                            </span>
                          )}
                        </div>
                        <p className="text-sm leading-relaxed text-ash">
                          {pizza.ingredients}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <span className="font-display text-lg font-bold text-tomato whitespace-nowrap">
                          {pizza.price}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      )}

      {/* Encart Suppléments & Fidélité */}
      {!isDrinksOnly && (
        <section
          aria-label="Suppléments et carte fidélité"
          className="grid gap-4 md:grid-cols-2"
        >
          <div className="rounded-3xl border border-crust-border bg-wheat/70 p-6">
            <div className="flex items-center gap-2.5">
              <PlusCircle
                className="h-5 w-5 text-tomato"
                aria-hidden="true"
              />
              <h2 className="font-display text-xl font-semibold text-oven">
                Suppléments
              </h2>
            </div>
            <ul className="mt-4 divide-y divide-crust-border/80">
              {SUPPLEMENTS.map((sup) => (
                <li
                  key={sup.label}
                  className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-semibold text-oven">
                      {sup.label}
                    </p>
                    <p className="text-xs text-ash">{sup.detail}</p>
                  </div>
                  <span className="font-display text-base font-bold text-tomato whitespace-nowrap">
                    {sup.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-honey/40 bg-cream p-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-wheat px-3 py-1 text-xs font-semibold text-oven">
                <Award className="h-4 w-4 text-honey" aria-hidden="true" />
                Programme fidélité
              </span>
              <h2 className="font-display text-2xl font-semibold text-oven">
                {BUSINESS.loyalty}
              </h2>
              <p className="text-sm text-ash">
                Valable sur l&apos;ensemble de nos pizzas artisanales Ø 33 cm à
                pâte fine maison.
              </p>
            </div>
            <div className="mt-5">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-tomato px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-tomato-dark"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Commander · {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Section Boissons */}
      {showDrinksSection && (
        <section aria-labelledby="cat-boissons" className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-crust-border pb-2.5">
            <div className="flex items-center gap-2.5">
              <Wine className="h-5 w-5 text-basil" aria-hidden="true" />
              <h2
                id="cat-boissons"
                className="font-display text-2xl font-semibold text-oven sm:text-3xl"
              >
                Les Boissons
              </h2>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-ash">
              {filteredDrinks.length} références
            </span>
          </div>

          {filteredDrinks.length === 0 ? (
            <p className="rounded-2xl border border-crust-border bg-cream p-6 text-sm text-ash">
              Aucune boisson ne correspond à votre recherche.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDrinks.map((drink) => (
                <div
                  key={drink.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-crust-border bg-cream px-5 py-4"
                >
                  <div>
                    <h3 className="font-semibold text-oven">{drink.name}</h3>
                    <p className="text-xs text-ash">{drink.format}</p>
                  </div>
                  <span className="font-display text-base font-bold text-tomato whitespace-nowrap">
                    {drink.price}
                  </span>
                </div>
              ))}
            </div>
          )}

          <p className="rounded-2xl bg-wheat/80 px-4 py-3 text-xs italic text-ash">
            {ALCOHOL_WARNING}
          </p>
        </section>
      )}

      {/* Note discrète de bas de carte */}
      <p className="border-t border-crust-border pt-5 text-xs leading-relaxed text-ash">
        Tarifs carte sur place et à emporter · Format unique Ø 33 cm, pâte fine
        faite maison · Commande directe par téléphone au{" "}
        <a
          href={BUSINESS.phoneHref}
          className="font-semibold text-oven underline underline-offset-2"
        >
          {BUSINESS.phoneDisplay}
        </a>
        .
      </p>
    </div>
  );
}
