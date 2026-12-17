export const SITE_URL = "https://calmos-pizza.vercel.app";

export const BUSINESS = {
  name: "Calmos Pizza",
  legalName: "CALMOS PIZZA",
  legalForm: "EURL (SARL à associé unique)",
  capital: "1 500,00 €",
  manager: "Benoît Rousseaux",
  siren: "983 123 522",
  siret: "983 123 522 00010",
  rcs: "983 123 522 R.C.S. Bordeaux",
  tva: "FR24983123522",
  since: "2019",
  locality: "Artiguillon",
  city: "Saint-Germain-d'Esteuil",
  postalCode: "33340",
  region: "Médoc, Gironde",
  streetAddress: "1 Route d'Artiguillon",
  fullAddress: "1 Route d'Artiguillon, 33340 Saint-Germain-d'Esteuil",
  geo: {
    latitude: 45.2735137,
    longitude: -0.8866282,
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Calmos+Pizza+1+Route+d%27Artiguillon+33340+Saint-Germain-d%27Esteuil",
  phoneDisplay: "09 50 24 26 16",
  phoneHref: "tel:+33950242616",
  phoneIntl: "+33 9 50 24 26 16",
  email: "calmospizza@gmail.com",
  instagramUrl: "https://www.instagram.com/calmospizza/",
  instagramHandle: "@calmospizza",
  facebookUrl:
    "https://m.facebook.com/pages/category/Pizza-Place/Calmos-Pizza-106940637453529/",
  uberEatsUrl:
    "https://www.ubereats.com/fr-en/store/calmos-pizza/gOqQnopKXAiL7_WIjwaz_A",
  ratings: {
    googleScore: "4,6",
    googleNumeric: 4.6,
    googleCount: 86,
    uberEatsScore: "4,6",
    uberEatsCount: 46,
  },
  loyalty: "10 pizzas achetées = la 11e offerte",
  delivery: {
    fee: "4,90 €",
    minOrder: "20,00 €",
    freeFrom: "60,00 €",
  },
} as const;

export interface DaySchedule {
  dayIndex: number; // 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi
  label: string;
  shortLabel: string;
  closed?: boolean;
  slots: { open: string; close: string; display: string }[];
}

export const OPENING_HOURS: DaySchedule[] = [
  {
    dayIndex: 1,
    label: "Lundi",
    shortLabel: "Lun",
    closed: true,
    slots: [],
  },
  {
    dayIndex: 2,
    label: "Mardi",
    shortLabel: "Mar",
    slots: [
      { open: "11:30", close: "13:30", display: "11h30 – 13h30" },
      { open: "18:00", close: "21:30", display: "18h00 – 21h30" },
    ],
  },
  {
    dayIndex: 3,
    label: "Mercredi",
    shortLabel: "Mer",
    slots: [
      { open: "11:30", close: "13:30", display: "11h30 – 13h30" },
      { open: "18:00", close: "21:30", display: "18h00 – 21h30" },
    ],
  },
  {
    dayIndex: 4,
    label: "Jeudi",
    shortLabel: "Jeu",
    slots: [
      { open: "11:30", close: "13:30", display: "11h30 – 13h30" },
      { open: "18:00", close: "21:30", display: "18h00 – 21h30" },
    ],
  },
  {
    dayIndex: 5,
    label: "Vendredi",
    shortLabel: "Ven",
    slots: [
      { open: "11:30", close: "13:30", display: "11h30 – 13h30" },
      { open: "18:00", close: "22:00", display: "18h00 – 22h00" },
    ],
  },
  {
    dayIndex: 6,
    label: "Samedi",
    shortLabel: "Sam",
    slots: [{ open: "18:00", close: "22:00", display: "18h00 – 22h00" }],
  },
  {
    dayIndex: 0,
    label: "Dimanche",
    shortLabel: "Dim",
    slots: [{ open: "18:00", close: "22:00", display: "18h00 – 22h00" }],
  },
];

export interface CustomerReview {
  author: string;
  date: string;
  source: string;
  quote: string;
}

export const VERIFIED_REVIEWS: CustomerReview[] = [
  {
    author: "Patrice",
    date: "17 octobre 2026",
    source: "Google",
    quote:
      "Pâte fine et croustillante, chef d'établissement accueillant et fort sympathique.",
  },
  {
    author: "Salman",
    date: "23 novembre 2026",
    source: "Google",
    quote: "Rapport qualité-prix incroyablement juste.",
  },
  {
    author: "Rudolph",
    date: "25 octobre 2026",
    source: "Google",
    quote: "Possibilité de commander par téléphone, respect des horaires.",
  },
];

export const PAYMENT_METHODS = [
  "Carte bancaire (VISA, MasterCard, sans contact)",
  "Espèces",
  "Ticket Restaurant®",
] as const;

export const ONSITE_SERVICES = [
  {
    title: "Terrasse extérieure",
    detail: "Pour déguster vos pizzas sur place aux beaux jours.",
  },
  {
    title: "Parking gratuit",
    detail: "Stationnement en libre-service juste devant la pizzeria.",
  },
  {
    title: "Accès PMR",
    detail: "Entrée accessible aux personnes à mobilité réduite.",
  },
  {
    title: "Wi-Fi gratuit",
    detail: "Connexion mise à disposition sur place.",
  },
] as const;
