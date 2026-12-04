export const brand = {
  name: "WA FÀ-KÒ",
  tagline: "L’authenticité de nos traditions, le plaisir de les partager.",
  signature: "La référence en boissons traditionnelles.",
  baseline: "La tradition dans chaque dégustation.",
  city: "Cotonou, Bénin",
  phoneDisplay: "+229 01 44 68 97 23",
  phoneHref: "tel:+2290144689723",
  whatsappNumber: "2290144689723",
  email: "wafako2025@gmail.com",
  emailHref: "mailto:wafako2025@gmail.com",
  address: "Cotonou, Bénin",
  deliveryArea: "Livraison à Cotonou et dans les environs, selon votre quartier.",
  mapsUrl: "https://maps.app.goo.gl/LK7VeY8YJuHFQpK37",
} as const;

export const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/boissons", label: "Nos boissons" },
  { href: "/xwe-fa", label: "XWÉ FÀ" },
  {
    label: "Services",
    children: [
      { href: "/prestations", label: "Prestations" },
      { href: "/location", label: "Location" },
    ],
  },
  { href: "/a-propos", label: "À propos" },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/wafako5", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61585776540354", icon: "facebook" },
  { label: "TikTok", href: "https://www.tiktok.com/@wafako1", icon: "tiktok" },
] as const;

export type Drink = {
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  description: string;
  story: string;
  composition: string;
  characteristics: string[];
  formats: string[];
  priceLabel: string;
  image: string;
  imageAlt: string;
  gallery: string[];
  accent: string;
  orderingNote: string;
};

export const drinks: Drink[] = [
  {
    slug: "atan-tcheke",
    name: "Atan tchéké",
    subtitle: "Vin de palme",
    shortDescription: "Le vin de palme est une boisson traditionnelle obtenue à partir de la sève du palmier.",
    description:
      "Le vin de palme est une boisson traditionnelle obtenue à partir de la sève du palmier. Naturellement rafraîchissant, il se distingue par son goût authentique, ses notes douces et légèrement acidulées, qui évoluent selon son degré de fermentation.",
    story:
      "Apprécié pour sa saveur unique et son caractère traditionnel, l’Atan Tchéké est une invitation à découvrir et à savourer une richesse de notre patrimoine culturel.",
    composition:
      "Ingrédient de base : sève du palmier.",
    characteristics: [
      "Profil : notes douces et légèrement acidulées",
      "Dégustation : de préférence frais",
      "Service : à l’unité ou en prestation événementielle",
      "Conservation : demandez conseil à l’équipe avant la commande",
    ],
    formats: ["1 litre — 2 000 F", "3 litres — 5 000 F", "5 litres, bidon recyclé — 7 500 F", "5 litres, bidon neuf — 8 500 F"],
    priceLabel: "Dès 2 000 F le litre",
    image: "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg",
    imageAlt: "Bol en terre cuite contenant la boisson traditionnelle Atan tchéké",
    accent: "Douceur",
    gallery: ["/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg", "/images/Hero/gallery-accessoire-2.jpg", "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.53 (1).jpeg"],
    orderingNote:
      "Avant de commander, demandez à WA FÀ-KÒ les informations sur le caractère alcoolisé, les ingrédients, le volume et la conservation.",
  },
  {
    slug: "tchakpalo-vivi",
    name: "Tchakpalo vivi",
    subtitle: "Boisson traditionnelle sucrée",
    shortDescription: "Le Tchakpalo Vîvî est une boisson traditionnelle sucrée, préparée à base de maïs et de sucre.",
    description:
      "Le Tchakpalo Vîvî est une boisson traditionnelle sucrée, préparée à base de maïs et de sucre. Appréciée pour sa douceur et sa saveur caractéristique, elle offre une expérience gustative authentique qui met à l'honneur le savoir-faire et les traditions de notre terroir.",
    story:
      "Une boisson idéale pour savourer la richesse de nos traditions.",
    composition:
      "Ingrédients de base : maïs et sucre.",
    characteristics: [
      "Profil : douceur et saveur caractéristique",
      "Dégustation : de préférence frais",
      "Service : à l’unité, en coffret ou en buffet",
      "Conservation : demandez conseil à l’équipe avant la commande",
    ],
    formats: ["1 litre — 2 000 F", "3 litres — 5 000 F", "5 litres, bidon recyclé — 7 500 F", "5 litres, bidon neuf — 8 500 F"],
    priceLabel: "Dès 2 000 F le litre",
    image: "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.53 (1).jpeg",
    imageAlt: "Tasse en terre cuite de Tchakpalo vivi sur une table sombre",
    gallery: ["/images/Hero/WhatsApp Image 2026-11-08 at 09.43.53 (1).jpeg", "/images/Hero/gallery-accessoire-2.jpg", "/images/Hero/hero-image.jpg"],
    accent: "Fraîcheur",
    orderingNote:
      "Avant de commander, demandez à WA FÀ-KÒ les informations sur le caractère alcoolisé, les ingrédients, le volume et la conservation.",
  },
  {
    slug: "tchoukoutou-boss",
    name: "Tchoukoutou boss",
    subtitle: "Bière de mil",
    shortDescription: "Le Tchoukoutou Boss est une bière traditionnelle fermentée, élaborée à partir de mil.",
    description:
      "Le Tchoukoutou Boss est une bière traditionnelle fermentée, élaborée à partir de mil. Il se distingue par son goût authentique et son caractère unique.",
    story:
      "Cette boisson emblématique de nos traditions invite à découvrir les saveurs et le savoir-faire de notre patrimoine culturel.",
    composition:
      "Ingrédient de base : mil.",
    characteristics: [
      "Profil : goût authentique et caractère unique",
      "Dégustation : selon les recommandations de la maison",
      "Service : à l’unité, en coffret ou en prestation",
      "Conservation : demandez conseil à l’équipe avant la commande",
    ],
    formats: ["1 litre — 2 000 F", "3 litres — 5 000 F", "5 litres, bidon recyclé — 7 500 F", "5 litres, bidon neuf — 8 500 F"],
    priceLabel: "Dès 2 000 F le litre",
    image: "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.54.jpeg",
    imageAlt: "Pot en terre cuite et tasse de Tchoukoutou boss",
    gallery: ["/images/Hero/WhatsApp Image 2026-11-08 at 09.43.54.jpeg", "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.53 (1).jpeg", "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg"],
    accent: "Caractère",
    orderingNote:
      "Avant de commander, demandez à WA FÀ-KÒ les informations sur le caractère alcoolisé, les ingrédients, le volume et la conservation.",
  },
];

export type BoxContent = {
  name: string;
  quantity: string;
  detail: string;
};

export type GiftBox = XweFaCoffret;

export type Accessory = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  tariff: string;
  image: string;
  imageAlt: string;
  conditions: string[];
};

export const accessories: Accessory[] = [
  {
    slug: "calebasses-traditionnelles",
    name: "Calebasses traditionnelles",
    shortDescription: "Des récipients naturels qui donnent au service son geste et sa présence.",
    description:
      "Calebasses polies, coupelles et grands bols sélectionnés pour les buffets, dégustations et mises en scène traditionnelles. Chaque pièce apporte une matière vivante et authentique à votre événement.",
    tariff: "3500 F : Une calebasse + petit support + couvercle + cuillère.",
    image: "/images/Hero/gallery-accessoire-2.jpg",
    imageAlt: "Collection de calebasses artisanales sur une table sombre",
    conditions: [
      "Disponibilité et quantités confirmées par WA FÀ-KÒ.",
      "Tarif communiqué selon la durée, le nombre de pièces et le lieu.",
      "Modalités de caution, de transport et de restitution à préciser avec l’entreprise.",
    ],
  },
  {
    slug: "verres-terre-cuite",
    name: "Verres en terre cuite",
    shortDescription: "La fraîcheur de l’argile et le charme d’un service façonné à la main.",
    description:
      "Petits verres, gobelets et pichets en terre cuite pour servir les boissons traditionnelles avec élégance. Un ensemble idéal pour une table d’honneur ou un coin dégustation.",
    tariff: "200 F : Gobelet en terre cuite, assiette en terre cuite, petite calebasse à boire, éventail.",
    image: "/images/Hero/gallery-accessoire-2.jpg",
    imageAlt: "Verres et pichets en terre cuite disposés sur une étoffe ocre",
    conditions: [
      "Disponibilité et quantités confirmées par WA FÀ-KÒ.",
      "Tarif communiqué selon la durée, le nombre de pièces et le lieu.",
      "Consigne de manipulation et de restitution transmise avec le devis.",
    ],
  },
  {
    slug: "ensemble-presentation",
    name: "Ensemble de présentation",
    shortDescription: "Plateaux, raffia et éléments de mise en scène pour un buffet mémorable.",
    description:
      "Un ensemble coordonné de plateaux, nappages et accessoires pour composer un espace de dégustation à l’identité WA FÀ-KÒ, en cohérence avec vos boissons et votre événement.",
    tariff: "500 F : Panier pour amuse-bouche, petit bol pour amuse-bouche, petite marmite en terre cuite, grande assiette en terre cuite, petit cropote.",
    image: "/images/Hero/hero-image.jpg",
    imageAlt: "Composition de présentation traditionnelle avec calebasses et boissons",
    conditions: [
      "Composition proposée sur mesure selon le type d’événement.",
      "Devis établi après indication de la date, du lieu et du nombre de convives.",
      "Précisez vos besoins d’installation et de reprise dans votre demande.",
    ],
  },
];

export type Service = {
  title: string;
  description: string;
  icon: "church" | "cake" | "users" | "glass" | "heart" | "calendar";
};

export const services: Service[] = [
  {
    title: "Anniversaires",
    description: "Un coin dégustation qui donne à la fête une signature chaleureuse et mémorable.",
    icon: "cake",
  },
  {
    title: "Baptêmes",
    description: "Un service respectueux des traditions, adapté à l’accueil de la famille et des invités.",
    icon: "heart",
  },
  {
    title: "Communions",
    description: "Des boissons et accessoires présentés avec soin pour une réception élégante.",
    icon: "church",
  },
  {
    title: "Buffets",
    description: "Une sélection de boissons traditionnelles intégrée harmonieusement à votre buffet.",
    icon: "glass",
  },
  {
    title: "Cérémonies",
    description: "Un accompagnement sur mesure pour les moments qui portent une valeur culturelle forte.",
    icon: "users",
  },
  {
    title: "Autres événements",
    description: "Rencontres professionnelles, réceptions privées et célébrations : parlons de votre projet.",
    icon: "calendar",
  },
];

export const rentalTariffs = [
  "200 F : Gobelet en terre cuite, assiette en terre cuite, petite calebasse à boire, éventail.",
  "500 F : Panier pour amuse-bouche, petit bol pour amuse-bouche, petite marmite en terre cuite, grande assiette en terre cuite, petit cropote.",
  "1 000 F : Bol pour amuse-bouche, marmite en terre cuite, grand cropote, plateau simple.",
  "1 500 F : Grands plateaux, girafe pour servir à boire.",
  "2 500 F : Grand bol pour amuse-bouche, grande marmite.",
  "3 500 F : Grosse marmite.",
  "3500 F : Une calebasse + petit support + couvercle + cuillère.",
  "5000 F: Une grande calebasse + grand support + couvercle + cuillère.",
] as const;

export const rentalTariffNote =
  "Les tarifs indiqués sont les prix de location par pièce, sauf pour les ensembles précisés.";

export const rentalComboNote =
  "Pour vos événements, nous pouvons également vous proposer des combos adaptés à vos besoins et à votre budget.";

export function findDrink(slug: string) {
  return drinks.find((drink) => drink.slug === slug);
}

export function findAccessory(slug: string) {
  return accessories.find((accessory) => accessory.slug === slug);
}

/* ═══════════════════════════════════════════════════════════════════════════
   XWÉ FÀ — Collection d'expériences
   ═══════════════════════════════════════════════════════════════════════════ */

export type XweFaCoffret = {
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  description: string;
  story: string;
  priceLabel: string;
  /** Montant FCFA quand le prix est confirmé ; absent tant que WA FÀ-KÒ communique un devis. */
  priceXof?: number;
  image: string;
  gallery: string[];
  imageAlt: string;
  accent: string;
  contents: BoxContent[];
  occasions: string[];
  deliveryNote: string;
};

export const xweFaCoffrets: XweFaCoffret[] = [
  {
    slug: "coffret-solo",
    name: "Dǒ ayi do — Solo",
    subtitle: "L'instant rien qu'à soi",
    shortDescription:
      "Parce qu'il est important de s'accorder du temps, Dǒ ayi do invite à ralentir, à se retrouver et à savourer un moment de plaisir en toute simplicité.",
    description:
      "Parce qu'il est important de s'accorder du temps, Dǒ ayi do invite à ralentir, à se retrouver et à savourer un moment de plaisir en toute simplicité. Une expérience pensée pour une personne, pour profiter pleinement de l'instant présent.",
    story: "Une autre façon de célébrer ce qui fait notre richesse.",
    priceLabel: "Prix sur confirmation",
    image: "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg",
    gallery: ["/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg", "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg", "/images/Hero/gallery-accessoire-2.jpg"],
    imageAlt: "Dǒ ayi do — Solo XWÉ FÀ — dégustation personnelle",
    accent: "Solo",
    contents: [
      { name: "Atan tchéké", quantity: "1 bouteille", detail: "La boisson douce de la sélection." },
      { name: "Calebasse de dégustation", quantity: "1 pièce", detail: "Accessoire artisanal pour le service." },
      { name: "Verre en terre cuite", quantity: "1 pièce", detail: "Pour la dégustation personnelle." },
      { name: "Présentation raffinée", quantity: "1 coffret", detail: "Calage en raffia et finitions aux couleurs de la marque." },
    ],
    occasions: ["Dîner en solo", "Soirée tranquille", "Cadeau personnel", "Moment de détente"],
    deliveryNote:
      "Frais de livraison calculés selon le quartier à Cotonou et communiqués par WA FÀ-KÒ avant confirmation. Le retrait s’organise sur rendez-vous.",
  },
  {
    slug: "coffret-couple",
    name: "Webɔ webɔ — Duo",
    subtitle: "Le plaisir d'être à deux",
    shortDescription:
      "Il y a des moments qui prennent une autre dimension lorsqu'ils sont partagés avec une personne spéciale.",
    description:
      "Il y a des moments qui prennent une autre dimension lorsqu'ils sont partagés avec une personne spéciale. Webɔ webɔ célèbre la complicité, les liens et ces instants précieux à vivre à deux, entre amis ou en amoureux.",
    story:
      "WEFA porte une vision : celle de traditions vivantes, qui continuent de nous rassembler et de nous ressembler.",
    priceLabel: "Prix sur confirmation",
    image: "/images/Hero/gallery-coffret-1.jpg",
    gallery: ["/images/Hero/gallery-coffret-1.jpg", "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.53 (1).jpeg", "/images/Hero/gallery-accessoire-2.jpg"],
    imageAlt: "Webɔ webɔ — Duo XWÉ FÀ — moment à deux",
    accent: "Duo",
    contents: [
      { name: "Sélection de boissons traditionnelles", quantity: "2 bouteilles", detail: "Sélection définie selon les boissons disponibles au moment de la commande." },
      { name: "Calebasses de dégustation", quantity: "2 pièces", detail: "Pour un service partagé, en tête-à-tête." },
      { name: "Verres en terre cuite", quantity: "2 pièces", detail: "Accessoires artisanaux pour le service." },
      { name: "Présentation soignée", quantity: "1 coffret", detail: "Calage en raffia et finitions aux couleurs de la marque." },
    ],
    occasions: ["Dîner romantique", "Escapade à deux", "Saint-Valentin", "Anniversaire de couple"],
    deliveryNote:
      "Frais de livraison calculés selon le quartier à Cotonou et communiqués par WA FÀ-KÒ avant confirmation. Le retrait s’organise sur rendez-vous.",
  },
  {
    slug: "coffret-groupe",
    name: "Vivo tín sá — Groupe",
    subtitle: "Le bonheur d'être ensemble",
    shortDescription:
      "Les meilleurs souvenirs naissent souvent autour des moments partagés.",
    description:
      "Les meilleurs souvenirs naissent souvent autour des moments partagés. Vivo tín sá est une invitation à se retrouver à cinq, à échanger, à rire et à profiter ensemble de beaux instants de convivialité.",
    story:
      "Vivo tín sá rassemble les amis autour des saveurs traditionnelles et du plaisir d’être ensemble.",
    priceLabel: "Prix sur confirmation",
    image: "/images/Hero/hero-image.jpg",
    gallery: ["/images/Hero/hero-image.jpg", "/images/Hero/hero-image.jpg", "/images/Hero/gallery-accessoire-2.jpg"],
    imageAlt: "Vivo tín sá — Groupe XWÉ FÀ — partage entre amis",
    accent: "Groupe",
    contents: [
      { name: "Sélection de boissons traditionnelles", quantity: "3 bouteilles", detail: "Sélection définie selon les boissons disponibles au moment de la commande." },
      { name: "Calebasses de service", quantity: "4 pièces", detail: "Pour une dégustation partagée." },
      { name: "Verres en terre cuite", quantity: "4 pièces", detail: "Accessoires artisanaux pour le service." },
      { name: "Présentation festive", quantity: "1 coffret", detail: "Calage en raffia et finitions aux couleurs de la marque." },
    ],
    occasions: ["Sortie entre amis", "Retrouvailles", "Moment de détente", "Activité sportive"],
    deliveryNote:
      "Frais de livraison calculés selon le quartier et le volume de la commande, communiqués par WA FÀ-KÒ avant confirmation. Le retrait s’organise sur rendez-vous.",
  },
  {
    slug: "coffret-groupe-prestige",
    name: "Jǒnɔyítɛn — Prestige",
    subtitle: "L'art de recevoir avec distinction",
    shortDescription: "Recevoir est tout un art.",
    description:
      "Recevoir est tout un art. Jǒnɔyítɛn célèbre l'hospitalité, l'élégance et le plaisir de faire plaisir. Une expérience pensée pour accueillir et partager des moments privilégiés avec jusqu'à dix personnes.",
    story:
      "Elle fait dialoguer authenticité et modernité dans un univers où chaque détail a son importance.",
    priceLabel: "Prix sur confirmation",
    image: "/images/Hero/gallery-coffret-1.jpg",
    gallery: ["/images/Hero/gallery-coffret-1.jpg", "/images/Hero/gallery-coffret-1.jpg", "/images/Hero/gallery-accessoire-2.jpg"],
    imageAlt: "Jǒnɔyítɛn — Prestige XWÉ FÀ — réception élégante",
    accent: "Prestige",
    contents: [
      { name: "Sélection de boissons traditionnelles", quantity: "5 bouteilles", detail: "Sélection définie selon les boissons disponibles au moment de la commande." },
      { name: "Calebasses de service", quantity: "10 pièces", detail: "Pour une dégustation jusqu’à 10 personnes." },
      { name: "Verres en terre cuite", quantity: "10 pièces", detail: "Accessoires artisanaux pour le service." },
      { name: "Plateau de présentation", quantity: "2 pièces", detail: "Mise en scène traditionnelle et contemporaine." },
      { name: "Présentation prestige", quantity: "1 coffret", detail: "Calage en raffia et finitions premium." },
    ],
    occasions: ["Dîner privé", "Réception professionnelle", "Invités de marque", "Cérémonie chic"],
    deliveryNote:
      "Frais de livraison calculés selon le quartier et le volume de la commande, communiqués par WA FÀ-KÒ avant confirmation. Le retrait s’organise sur rendez-vous.",
  },
];

export function findXweFaCoffret(slug: string) {
  return xweFaCoffrets.find((coffret) => coffret.slug === slug);
}

/* ═══════════════════════════════════════════════════════════════════════════
   TARIFS — Boissons (détail & grossiste)
   ═══════════════════════════════════════════════════════════════════════════ */

export type PriceRow = {
  format: string;
  price: string;
  note?: string;
};

export const drinkPricing: PriceRow[] = [
  { format: "1 litre", price: "2 000 F" },
  { format: "3 litres", price: "5 000 F" },
  { format: "5 litres avec bidon recyclé", price: "7 500 F" },
  { format: "5 litres avec bidon neuf", price: "8 500 F" },
];

/** Formats commandables en ligne, avec leur montant exact en FCFA. */
export const drinkFormatOptions = [
  { id: "1l", label: "1 litre", priceXof: 2000 },
  { id: "3l", label: "3 litres", priceXof: 5000 },
  { id: "5l-recycle", label: "5 litres — bidon recyclé", priceXof: 7500 },
  { id: "5l-neuf", label: "5 litres — bidon neuf", priceXof: 8500 },
] as const;

/**
 * Prix unitaire serveur d'un article du catalogue. Retourne null tant que le
 * prix n'est pas confirmé (coffrets XWÉ FÀ) : ces articles restent sur devis.
 */
export function resolveItemPriceXof(
  itemType: "boisson" | "coffret",
  slug: string,
  format?: string,
): number | null {
  if (itemType === "boisson") {
    if (!findDrink(slug)) return null;
    const selected = drinkFormatOptions.find(
      (option) => option.id === format || option.label === format,
    );
    return selected?.priceXof ?? drinkFormatOptions[0].priceXof;
  }

  const coffret = findXweFaCoffret(slug);
  return coffret?.priceXof ?? null;
}

/** Libellé affiché et transmis à Fedapay pour un article du catalogue. */
export function resolveItemLabel(
  itemType: "boisson" | "coffret",
  slug: string,
  format?: string,
): string {
  if (itemType === "boisson") {
    const drink = findDrink(slug);
    const selected = drinkFormatOptions.find(
      (option) => option.id === format || option.label === format,
    );
    return `${drink?.name ?? slug}${selected ? ` — ${selected.label}` : ""}`;
  }

  return findXweFaCoffret(slug)?.name ?? slug;
}

export const drinkPricingNote =
  "Tarifs valables pour Atan Tchéké, Tchakpalo Vîvî et Tchoukoutou BOSS. WA FÀ-KÒ, la référence en boissons traditionnelles.";

export const wholesalePricing: PriceRow[] = [
  { format: "À partir de 15 litres", price: "1 000 F le litre", note: "Sans bidon" },
  { format: "25 litres de boisson", price: "18 000 F", note: "Sans bidon" },
  { format: "À partir de 3 bidons de 25 litres", price: "15 000 F par bidon", note: "Sans les bidons vides" },
];

/* ═══════════════════════════════════════════════════════════════════════════
   PRESTATIONS — Formules buffet traditionnel
   ═══════════════════════════════════════════════════════════════════════════ */

export type BuffetFormula = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  amuseBouches: { count: string; choiceNote?: string; items: string[] };
  drinks: string[];
  aperitif?: string;
  experience: string[];
  pricePerPerson: string;
  minGuests: number;
  examples: string[];
  closing: string;
  featured?: boolean;
};

export const buffetFormulas: BuffetFormula[] = [
  {
    slug: "a-la-table-des-anciens",
    name: "À la Table des Anciens",
    tagline: "Une immersion au cœur de nos traditions.",
    intro:
      "Ce n’est pas simplement un buffet. C’est une expérience pensée pour faire vivre à vos invités un véritable voyage dans les traditions, à travers les saveurs, les boissons, la présentation et le service.",
    amuseBouches: {
      count: "9 amuse-bouches traditionnels inclus",
      items: [
        "Maïs bouilli + arachides",
        "Dattes",
        "Ablo yôki cuit",
        "Agbéli",
        "Klaklou à base d’agbéli",
        "Klakou à l’huile rouge",
        "Klakou à l’huile d’arachide",
        "Andou",
        "Ahayoé",
      ],
    },
    drinks: ["Atan Tchéké", "Tchakpalo Vîvî", "Tchoukoutou BOSS", "Adoyo Kabo"],
    aperitif: "Amandogodi — apéritif alcoolisé traditionnel présenté en bouteille.",
    experience: [
      "Véritable décor traditionnel",
      "Buffet présenté dans un univers authentique et chaleureux",
      "Présentation avec des matériaux traditionnels",
      "Accès libre au buffet pour les invités",
      "Service assuré par nos serveurs, qui circulent parmi les invités",
      "Réassort et suivi du buffet pendant la prestation",
      "Une équipe dédiée au service et à l’accompagnement de vos invités",
      "Transport et rangement inclus",
    ],
    pricePerPerson: "7 000 FCFA",
    minGuests: 40,
    examples: ["40 personnes : 280 000 FCFA", "80 personnes : 560 000 FCFA"],
    closing: "Quand nos traditions ne sont pas seulement servies… mais véritablement vécues.",
    featured: true,
  },
  {
    slug: "au-coeur-de-la-case",
    name: "Au Cœur de la Case",
    tagline: "L’alliance de la tradition et de la modernité.",
    intro:
      "Une expérience gourmande et immersive qui revisite les saveurs traditionnelles dans un univers tradi-moderne, élégant et chaleureux.",
    amuseBouches: {
      count: "6 amuse-bouches au choix",
      choiceNote: "parmi notre sélection",
      items: [
        "Ahayoé",
        "Chips de banane",
        "Chips de patate douce",
        "Chips de taro",
        "Œuf",
        "Pastel à la viande",
        "Pastel au poisson",
        "Atchoumon",
        "Petits pains",
      ],
    },
    drinks: ["Atan Tchéké", "Tchakpalo Vîvî", "Tchoukoutou BOSS", "Adoyo Kabo"],
    experience: [
      "Buffet à volonté",
      "Installation complète du buffet",
      "Décor tradi-moderne",
      "Personnalisation de l’espace selon votre événement : nom, initiales, couleurs, visuels ou éléments graphiques",
      "Présentation avec des matériaux traditionnels : petites calebasses, jarres et gobelets en terre cuite",
      "Réassort pendant toute la prestation",
      "3 à 4 personnes pour assurer le service, selon le nombre d’invités",
      "Transport inclus",
      "Rangement et débarrassage inclus",
      "8 heures de prestation",
    ],
    pricePerPerson: "4 000 FCFA",
    minGuests: 50,
    examples: ["50 personnes : 200 000 FCFA"],
    closing: "Quand la richesse de nos traditions rencontre l’élégance de la modernité.",
  },
  {
    slug: "a-la-case",
    name: "À la Case",
    tagline: "L’essentiel de la tradition, dans une expérience conviviale.",
    intro:
      "Une formule de buffet traditionnel pensée pour faire découvrir à vos invités une sélection de saveurs authentiques, dans un cadre chaleureux et bien organisé.",
    amuseBouches: {
      count: "5 amuse-bouches au choix parmi 12",
      items: [
        "Andou",
        "Coco râpé",
        "Tofi",
        "Konkada",
        "Nougat",
        "Atchomon",
        "Klui-klui pimenté",
        "Klui-klui nature",
        "Klèklè",
        "Rond salé",
        "Ablo yôki séché",
        "Petit pain",
      ],
    },
    drinks: ["Atan Tchéké", "Tchakpalo Vîvî", "Tchoukoutou BOSS"],
    experience: [
      "Installation du buffet",
      "Réassort de la sélection pendant la prestation",
      "Service assuré par 2 serveurs",
      "Gestion et bonne organisation du buffet",
      "Petites calebasses pour la dégustation",
      "Service dans de vraies feuilles",
      "8 heures de prestation",
      "Transport de l’équipe",
      "Rangement et débarrassage",
    ],
    pricePerPerson: "3 000 FCFA",
    minGuests: 50,
    examples: ["50 personnes : 150 000 FCFA"],
    closing: "Réservez votre date et composez votre sélection.",
  },
];

export const buffetNotes = [
  "Les formules sont proposées à partir de 40 personnes (À la Table des Anciens) ou 50 personnes (Au Cœur de la Case, À la Case).",
  "Les buffets sont entièrement ajustables selon vos besoins, vos envies, le nombre d’invités et le type d’événement.",
  "Toute modification de la composition ou du niveau de prestation peut entraîner une révision du tarif.",
  "Les tarifs présentés sont établis pour une prestation dans notre zone habituelle. Pour tout déplacement hors de cette zone, des frais supplémentaires peuvent s’appliquer et le tarif sera ajusté en conséquence.",
  "Une proposition personnalisée peut être établie selon vos besoins.",
];
