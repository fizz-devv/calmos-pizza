export type PizzaCategoryId =
  | "base-tomate"
  | "base-creme"
  | "speciales"
  | "divines";

export type PizzaBase = "tomate" | "creme" | "libre";

export interface PizzaItem {
  id: string;
  name: string;
  subtitle?: string;
  category: PizzaCategoryId;
  base: PizzaBase;
  ingredients: string;
  price: string;
  vegetarian?: boolean;
}

export interface DrinkItem {
  id: string;
  name: string;
  format: string;
  price: string;
  alcoholic?: boolean;
}

export const PIZZA_CATEGORIES: {
  id: PizzaCategoryId;
  label: string;
  count: number;
}[] = [
  { id: "base-tomate", label: "Base Tomate", count: 10 },
  { id: "base-creme", label: "Base Crème", count: 7 },
  { id: "speciales", label: "Les Spéciales", count: 8 },
  { id: "divines", label: "Les Divines", count: 6 },
];

export const PIZZAS: PizzaItem[] = [
  // Base Tomate (10)
  {
    id: "margarita",
    name: "Margarita",
    category: "base-tomate",
    base: "tomate",
    ingredients: "Sauce tomate, mozzarella, basilic",
    price: "9,00 €",
    vegetarian: true,
  },
  {
    id: "regina",
    name: "Regina",
    category: "base-tomate",
    base: "tomate",
    ingredients: "Sauce tomate, mozzarella, jambon, champignons",
    price: "10,90 €",
  },
  {
    id: "burger",
    name: "Burger",
    category: "base-tomate",
    base: "tomate",
    ingredients:
      "Sauce tomate, mozzarella, bœuf haché, cheddar, tomates fraîches, sauce burger",
    price: "13,90 €",
  },
  {
    id: "chorizo",
    name: "Chorizo",
    category: "base-tomate",
    base: "tomate",
    ingredients: "Sauce tomate, mozzarella, chorizo, poivrons, emmental",
    price: "13,50 €",
  },
  {
    id: "orientale",
    name: "Orientale",
    category: "base-tomate",
    base: "tomate",
    ingredients: "Sauce tomate, mozzarella, merguez, poivrons, oignons",
    price: "13,50 €",
  },
  {
    id: "4-saisons",
    name: "4 Saisons",
    category: "base-tomate",
    base: "tomate",
    ingredients:
      "Sauce tomate, mozzarella, jambon cru, champignons, oignons, emmental",
    price: "12,90 €",
  },
  {
    id: "calzone",
    name: "Calzone",
    subtitle: "Chausson",
    category: "base-tomate",
    base: "tomate",
    ingredients:
      "Sauce tomate, mozzarella, jambon, champignons, oignons, emmental, œuf",
    price: "12,50 €",
  },
  {
    id: "napolitaine",
    name: "Napolitaine",
    category: "base-tomate",
    base: "tomate",
    ingredients: "Sauce tomate, mozzarella, anchois, oignons, emmental",
    price: "11,90 €",
  },
  {
    id: "chevre-miel",
    name: "Chèvre Miel",
    category: "base-tomate",
    base: "tomate",
    ingredients: "Sauce tomate, mozzarella, chèvre, oignons, miel, noix",
    price: "12,50 €",
    vegetarian: true,
  },
  {
    id: "hawai",
    name: "Hawaï",
    category: "base-tomate",
    base: "tomate",
    ingredients: "Sauce tomate, mozzarella, jambon, ananas, crème fraîche",
    price: "11,50 €",
  },

  // Base Crème (7)
  {
    id: "4-fromages",
    name: "4 Fromages",
    category: "base-creme",
    base: "creme",
    ingredients: "Crème, mozzarella, chèvre, gorgonzola, emmental",
    price: "12,50 €",
    vegetarian: true,
  },
  {
    id: "flamme",
    name: "Flamme",
    category: "base-creme",
    base: "creme",
    ingredients: "Crème, mozzarella, lardons, oignons",
    price: "11,90 €",
  },
  {
    id: "raclette",
    name: "Raclette",
    category: "base-creme",
    base: "creme",
    ingredients:
      "Crème, mozzarella, jambon, raclette, pomme de terre, oignons, emmental",
    price: "13,90 €",
  },
  {
    id: "saumon",
    name: "Saumon",
    category: "base-creme",
    base: "creme",
    ingredients: "Crème, mozzarella, saumon fumé, avocat, noix",
    price: "13,50 €",
  },
  {
    id: "carbo",
    name: "Carbo",
    category: "base-creme",
    base: "creme",
    ingredients: "Crème, mozzarella, lardons, parmesan, œuf",
    price: "12,50 €",
  },
  {
    id: "poivrons",
    name: "Poivrons",
    category: "base-creme",
    base: "creme",
    ingredients:
      "Crème, mozzarella, jambon, gorgonzola, poivrons, champignons",
    price: "12,00 €",
  },
  {
    id: "vegetarienne",
    name: "Végétarienne",
    category: "base-creme",
    base: "creme",
    ingredients:
      "Crème, mozzarella, poivrons, oignons, champignons, tomates, roquette",
    price: "12,50 €",
    vegetarian: true,
  },

  // Les Spéciales (8)
  {
    id: "pizza-du-moment",
    name: "Pizza du Moment",
    category: "speciales",
    base: "libre",
    ingredients:
      "Création éphémère selon la saison — demander la recette du moment sur place ou par téléphone",
    price: "15,90 €",
  },
  {
    id: "kebab",
    name: "Kebab",
    category: "speciales",
    base: "creme",
    ingredients:
      "Crème, mozzarella, viande kebab, oignons, tomates, sauce kebab",
    price: "14,90 €",
  },
  {
    id: "magret",
    name: "Magret",
    category: "speciales",
    base: "tomate",
    ingredients:
      "Sauce tomate, mozzarella, oignons, poivrons, emmental, magret de canard séché",
    price: "14,90 €",
  },
  {
    id: "burger-kebab",
    name: "Burger Kebab",
    category: "speciales",
    base: "tomate",
    ingredients: "Sauce tomate, mozzarella, cheddar, viande kebab, tomates",
    price: "14,90 €",
  },
  {
    id: "poulet-bo",
    name: "Poulet B.O.",
    category: "speciales",
    base: "creme",
    ingredients: "Crème, mozzarella, poulet, bacon, œufs x2",
    price: "14,90 €",
  },
  {
    id: "raclette-saumon",
    name: "Raclette Saumon",
    category: "speciales",
    base: "creme",
    ingredients:
      "Crème, mozzarella, saumon, raclette, pomme de terre, oignons, emmental",
    price: "14,90 €",
  },
  {
    id: "maroilles-cheese",
    name: "Maroilles Cheese",
    category: "speciales",
    base: "creme",
    ingredients:
      "Crème, mozzarella, chèvre, gorgonzola, emmental, oignons, maroilles",
    price: "14,90 €",
    vegetarian: true,
  },
  {
    id: "campagnarde",
    name: "Campagnarde",
    category: "speciales",
    base: "tomate",
    ingredients:
      "Sauce tomate, mozzarella, poulet, bœuf haché, champignons, oignons, crème fraîche",
    price: "14,90 €",
  },

  // Les Divines (6)
  {
    id: "mezzo",
    name: "Mezzo",
    category: "divines",
    base: "libre",
    ingredients: "2 recettes au choix sur une pizza",
    price: "16,90 €",
  },
  {
    id: "camemboule",
    name: "Camemboule",
    category: "divines",
    base: "creme",
    ingredients:
      "Crème, camembert entier, lardons, ail, pommes de terre, oignons, emmental",
    price: "15,90 €",
  },
  {
    id: "tex-mex",
    name: "Tex-Mex",
    category: "divines",
    base: "tomate",
    ingredients:
      "Sauce tomate, mozzarella, poulet Tex-Mex, bœuf haché, chorizo, oignons, poivrons",
    price: "16,90 €",
  },
  {
    id: "super-hawai",
    name: "Super Hawaï",
    category: "divines",
    base: "creme",
    ingredients:
      "Crème, mozzarella, poulet curry, ananas, miel, tomates séchées, oignons",
    price: "15,90 €",
  },
  {
    id: "petonk",
    name: "Petonk'",
    category: "divines",
    base: "creme",
    ingredients:
      "Crème, mozzarella, pétoncles (St Jacques), persillade, ail, aneth, citron",
    price: "15,90 €",
  },
  {
    id: "gorizzola",
    name: "Gorizzola",
    category: "divines",
    base: "creme",
    ingredients:
      "Crème, mozzarella, chorizo, gorgonzola, ail, tomates, oignons",
    price: "14,90 €",
  },
];

export const SUPPLEMENTS = [
  {
    label: "Ingrédient supplémentaire standard",
    detail: "Au choix parmi les garnitures de la carte",
    price: "+1,00 €",
  },
  {
    label: "Supplément premium",
    detail: "Saumon, Avocat, Magret, Maroilles, Kebab",
    price: "+2,00 €",
  },
] as const;

export const DRINKS: DrinkItem[] = [
  { id: "soda-33", name: "Soda", format: "33 cl", price: "2,00 €" },
  {
    id: "soda-bouteille",
    name: "Soda bouteille",
    format: "Bouteille",
    price: "3,50 €",
  },
  { id: "cafe-the", name: "Café, thé", format: "Tasse", price: "1,50 €" },
  {
    id: "heineken",
    name: "Heineken",
    format: "33 cl",
    price: "2,50 €",
    alcoholic: true,
  },
  {
    id: "desperado",
    name: "Desperado",
    format: "25 cl",
    price: "3,00 €",
    alcoholic: true,
  },
  {
    id: "lambrusco",
    name: "Lambrusco rosé, rouge",
    format: "75 cl",
    price: "8,00 €",
    alcoholic: true,
  },
  {
    id: "vin-rose",
    name: "Vin rosé",
    format: "75 cl",
    price: "9,90 €",
    alcoholic: true,
  },
];

export const ALCOHOL_WARNING =
  "L'abus d'alcool est dangereux pour la santé, à consommer avec modération.";
