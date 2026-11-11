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
  address: "Cotonou, Bénin — adresse précise à confirmer",
  deliveryArea: "Livraison à Cotonou et dans les environs, sous réserve de confirmation.",
  mapsUrl: "https://maps.app.goo.gl/LK7VeY8YJuHFQpK37",
} as const;

export const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/boissons", label: "Nos boissons" },
  { href: "/coffrets", label: "Nos coffrets" },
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
  validationNote: string;
};

export const drinks: Drink[] = [
  {
    slug: "atan-tcheke",
    name: "Atan tchéké",
    subtitle: "La douceur à partager",
    shortDescription: "Une boisson traditionnelle à la rondeur délicate, pensée pour les instants de convivialité.",
    description:
      "Atan tchéké séduit par sa texture douce et son équilibre. Une découverte idéale pour s’initier à l’univers des boissons traditionnelles béninoises, à déguster frais, en famille ou au cours d’un événement.",
    story:
      "Atan tchéké appartient aux saveurs de la tradition béninoise, transmises et partagées lors des moments de rencontre. L’histoire détaillée de sa recette sera enrichie avec les éléments validés par WA FÀ-KÒ.",
    composition:
      "Recette traditionnelle. Les ingrédients précis et les informations d’étiquetage sont communiqués par WA FÀ-KÒ lors de la confirmation de commande.",
    characteristics: [
      "Profil : doux et céréalier",
      "Dégustation : de préférence frais",
      "Service : à l’unité ou en prestation événementielle",
      "Conservation : modalités confirmées par l’entreprise",
    ],
    formats: ["À l’unité", "Format bouteille — volume à confirmer", "Service événementiel"],
    priceLabel: "Tarif sur demande",
    image: "/images/Atan.jpeg",
    imageAlt: "Bol en terre cuite contenant la boisson traditionnelle Atan tchéké",
    accent: "Douceur",
    gallery: ["/images/Atan.jpeg", "/images/gallery-boisson-1.jpg", "/images/gallery-boisson-2.jpg"],
    validationNote:
      "Le caractère alcoolisé ou non, la composition détaillée, la traçabilité et les volumes sont en cours de validation par la marque.",
  },
  {
    slug: "tchakpalo-vivi",
    name: "Tchakpalo vivi",
    subtitle: "La fraîcheur du savoir-faire",
    shortDescription: "Une expression vive et désaltérante de la tradition, servie dans un esprit de partage.",
    description:
      "Tchakpalo vivi offre une lecture plus vive du patrimoine des boissons de céréales. Sa personnalité rafraîchissante en fait un choix naturel pour les buffets, les retrouvailles et les célébrations.",
    story:
      "Présente dans les pratiques de convivialité du Bénin, cette boisson témoigne d’un savoir-faire vivant. Les origines géographiques précises seront précisées après validation par la cliente.",
    composition:
      "Recette traditionnelle. Les ingrédients précis et les informations d’étiquetage sont communiqués par WA FÀ-KÒ lors de la confirmation de commande.",
    characteristics: [
      "Profil : vif et rafraîchissant",
      "Dégustation : de préférence frais",
      "Service : à l’unité, en coffret ou en buffet",
      "Conservation : modalités confirmées par l’entreprise",
    ],
    formats: ["À l’unité", "Format bouteille — volume à confirmer", "Service événementiel"],
    priceLabel: "Tarif sur demande",
    image: "/images/Tchakpalo.jpeg",
    imageAlt: "Tasse en terre cuite de Tchakpalo vivi sur une table sombre",
    gallery: ["/images/Tchakpalo.jpeg", "/images/gallery-boisson-1.jpg", "/images/gallery-evenement-1.jpg"],
    accent: "Fraîcheur",
    validationNote:
      "Le caractère alcoolisé ou non, la composition détaillée, la traçabilité et les volumes sont en cours de validation par la marque.",
  },
  {
    slug: "tchoukoutou-boss",
    name: "Tchoukoutou boss",
    subtitle: "La profondeur des origines",
    shortDescription: "Une boisson de caractère, aux accents plus profonds, pour une dégustation mémorable.",
    description:
      "Tchoukoutou boss incarne la dimension la plus intense du catalogue WA FÀ-KÒ. Sa robe ambrée et sa présence en bouche accompagnent les grandes tablées et les cérémonies où la tradition est à l’honneur.",
    story:
      "Le Tchoukoutou est associé aux traditions de céréales fermentées d’Afrique de l’Ouest. Le récit historique propre à la recette de WA FÀ-KÒ sera documenté avec les informations officielles de la marque.",
    composition:
      "Recette traditionnelle. Les ingrédients précis et les informations d’étiquetage sont communiqués par WA FÀ-KÒ lors de la confirmation de commande.",
    characteristics: [
      "Profil : profond et céréalier",
      "Dégustation : selon les recommandations de la maison",
      "Service : à l’unité, en coffret ou en prestation",
      "Conservation : modalités confirmées par l’entreprise",
    ],
    formats: ["À l’unité", "Format bouteille — volume à confirmer", "Service événementiel"],
    priceLabel: "Tarif sur demande",
    image: "/images/Tchoukoutou.jpeg",
    imageAlt: "Pot en terre cuite et tasse de Tchoukoutou boss",
    gallery: ["/images/Tchoukoutou.jpeg", "/images/gallery-boisson-2.jpg", "/images/gallery-evenement-2.jpg"],
    accent: "Caractère",
    validationNote:
      "Le caractère alcoolisé ou non, la composition détaillée, la traçabilité et les volumes sont en cours de validation par la marque.",
  },
];

export type BoxContent = {
  name: string;
  quantity: string;
  detail: string;
};

export type GiftBox = {
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  description: string;
  story: string;
  priceLabel: string;
  image: string;
  gallery: string[];
  imageAlt: string;
  accent: string;
  contents: BoxContent[];
  occasions: string[];
  deliveryNote: string;
};

export const giftBoxes: GiftBox[] = [
  {
    slug: "coffret-decouverte",
    name: "Coffret Découverte",
    subtitle: "Une première rencontre avec la tradition",
    shortDescription: "Une sélection essentielle pour découvrir deux expressions des boissons WA FÀ-KÒ.",
    description:
      "Le Coffret Découverte réunit une première sélection de boissons traditionnelles et un accessoire de dégustation. Une composition simple et élégante, idéale pour offrir ou pour initier ses proches à l’univers de la marque.",
    story:
      "Pensé comme une invitation, ce coffret met l’accent sur le geste du partage : ouvrir, servir, goûter, puis raconter. Les références exactes des boissons sont confirmées par WA FÀ-KÒ avant expédition.",
    priceLabel: "Prix sur confirmation",
    image: "/images/coffret-decouverte.jpg",
    gallery: [
      "/images/coffret-decouverte.jpg",
      "/images/Atan.jpeg",
      "/images/accessoires-calebasses.jpg",
    ],
    imageAlt: "Coffret Découverte WA FÀ-KÒ avec boissons et accessoire traditionnel",
    accent: "L’essentiel",
    contents: [
      { name: "Atan tchéké", quantity: "1 bouteille", detail: "Boisson traditionnelle, format à confirmer." },
      { name: "Tchakpalo vivi", quantity: "1 bouteille", detail: "Boisson traditionnelle, format à confirmer." },
      { name: "Calebasse de dégustation", quantity: "1 pièce", detail: "Accessoire artisanal inclus dans la composition." },
      { name: "Présentation raffinée", quantity: "1 coffret", detail: "Calage en raffia et finitions aux couleurs de la marque." },
    ],
    occasions: ["Cadeau d’affaires", "Première découverte", "Visite à Cotonou", "Attention personnelle"],
    deliveryNote:
      "Frais de livraison calculés selon le quartier à Cotonou et communiqués par WA FÀ-KÒ avant confirmation. Le retrait s’organise sur rendez-vous.",
  },
  {
    slug: "coffret-heritage",
    name: "Coffret Héritage",
    subtitle: "Trois saveurs, un même patrimoine",
    shortDescription: "Une composition plus complète qui réunit les boissons emblématiques et les gestes de service.",
    description:
      "Le Coffret Héritage rassemble les trois boissons phares du catalogue, des accessoires en terre cuite et une présentation en raffia. Il raconte la diversité des saveurs traditionnelles dans un ensemble généreux et soigné.",
    story:
      "Ce coffret rend hommage à la transmission : les recettes, les matières, les récipients et le plaisir de servir. Il est conçu pour les cadeaux importants et les tables où l’on prend le temps de partager.",
    priceLabel: "Prix sur confirmation",
    image: "/images/coffret-heritage.jpg",
    gallery: [
      "/images/coffret-heritage.jpg",
      "/images/Tchoukoutou.jpeg",
      "/images/accessoires-terre-cuite.jpg",
    ],
    imageAlt: "Coffret Héritage en raffia avec trois boissons et tasses en terre cuite",
    accent: "Le plus complet",
    contents: [
      { name: "Atan tchéké", quantity: "1 bouteille", detail: "La note douce de la sélection." },
      { name: "Tchakpalo vivi", quantity: "1 bouteille", detail: "La note vive et rafraîchissante." },
      { name: "Tchoukoutou boss", quantity: "1 bouteille", detail: "La note profonde et céréalière." },
      { name: "Verres en terre cuite", quantity: "2 pièces", detail: "Accessoires artisanaux pour le service." },
      { name: "Panier en raffia", quantity: "1 pièce", detail: "Présentation premium et réutilisable." },
    ],
    occasions: ["Cadeau de fin d’année", "Anniversaire", "Réception familiale", "Hommage culturel"],
    deliveryNote:
      "Frais de livraison calculés selon le quartier à Cotonou et communiqués par WA FÀ-KÒ avant confirmation. Le retrait s’organise sur rendez-vous.",
  },
  {
    slug: "coffret-celebration",
    name: "Coffret Célébration",
    subtitle: "La tradition au cœur de la fête",
    shortDescription: "Un format généreux imaginé pour les grandes tablées et les événements marquants.",
    description:
      "Le Coffret Célébration accompagne les moments où l’on se rassemble. Il associe une sélection élargie de boissons, plusieurs calebasses et des éléments de présentation pour créer un véritable point de rencontre autour de la dégustation.",
    story:
      "Baptêmes, communions, anniversaires et cérémonies : ce coffret transpose l’esprit des prestations WA FÀ-KÒ dans un ensemble à offrir ou à commander pour son propre événement.",
    priceLabel: "Prix sur confirmation",
    image: "/images/coffret-celebration.jpg",
    gallery: [
      "/images/coffret-celebration.jpg",
      "/images/hero-image.jpg",
      "/images/accessoires-calebasses.jpg",
    ],
    imageAlt: "Coffret Célébration avec boissons traditionnelles et calebasses",
    accent: "Pour recevoir",
    contents: [
      { name: "Sélection de boissons traditionnelles", quantity: "4 bouteilles", detail: "Assortiment à confirmer selon les disponibilités." },
      { name: "Calebasses de service", quantity: "6 pièces", detail: "Pour une dégustation partagée." },
      { name: "Plateau de présentation", quantity: "1 pièce", detail: "Mise en scène traditionnelle et contemporaine." },
      { name: "Finitions en raffia et tissu ocre", quantity: "1 ensemble", detail: "Habillage soigné du coffret." },
    ],
    occasions: ["Baptême", "Communion", "Anniversaire", "Buffet", "Cérémonie"],
    deliveryNote:
      "Frais de livraison calculés selon le quartier et le volume de la commande, communiqués par WA FÀ-KÒ avant confirmation. Le retrait s’organise sur rendez-vous.",
  },
];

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
    tariff: "Tarif de location sur devis",
    image: "/images/accessoires-calebasses.jpg",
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
    tariff: "Tarif de location sur devis",
    image: "/images/accessoires-terre-cuite.jpg",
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
    tariff: "Tarif de location sur devis",
    image: "/images/coffret-celebration.jpg",
    imageAlt: "Composition de présentation traditionnelle avec calebasses et boissons",
    conditions: [
      "Composition proposée sur mesure selon le type d’événement.",
      "Devis établi après indication de la date, du lieu et du nombre de convives.",
      "Installation et reprise éventuelles à confirmer avec l’entreprise.",
    ],
  },
];

export type Service = {
  title: string;
  description: string;
  icon: "sparkles" | "cake" | "users" | "glass" | "heart" | "calendar";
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
    icon: "sparkles",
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

export function findDrink(slug: string) {
  return drinks.find((drink) => drink.slug === slug);
}

export function findGiftBox(slug: string) {
  return giftBoxes.find((giftBox) => giftBox.slug === slug);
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
    name: "Coffret Solo",
    subtitle: "Votre instant à vous",
    shortDescription:
      "Une pause qui sort de l’ordinaire. Boissons traditionnelles et accessoires pour un moment de dégustation unique, rien qu’à soi.",
    description:
      "Pensé pour celles et ceux qui aiment savourer les petits plaisirs de la vie, le coffret Solo réunit l’univers de nos boissons traditionnelles et des accessoires soigneusement sélectionnés pour créer un moment de dégustation unique. Pour un dîner en tête-à-tête avec soi-même, une soirée tranquille à la maison ou simplement une envie de se faire plaisir, le coffret Solo apporte une touche d’authenticité et d’élégance à votre instant.",
    story:
      "Un coffret pour ralentir, savourer et profiter pleinement de l’instant présent. Le coffret Solo est né de l’envie de redonner à nos traditions la place qu’elles méritent dans nos moments les plus personnels.",
    priceLabel: "Prix sur confirmation",
    image: "/images/coffret-decouverte.jpg",
    gallery: ["/images/coffret-decouverte.jpg", "/images/Atan.jpeg", "/images/accessoires-calebasses.jpg"],
    imageAlt: "Coffret Solo XWÉ FÀ — dégustation personnelle",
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
    slug: "coffret-groupe",
    name: "Coffret Groupe",
    subtitle: "Le plaisir de partager",
    shortDescription:
      "Pour vos retrouvailles entre amis, vos sorties et vos moments de détente. Boissons traditionnelles, calebasses et accessoires pour la convivialité.",
    description:
      "Les meilleurs moments sont souvent ceux que l’on partage. Le coffret Groupe est conçu pour accompagner vos retrouvailles entre amis, vos sorties, vos moments de détente et toutes ces occasions où l’on aime se réunir autour de quelque chose de bon. Il associe nos boissons traditionnelles à des calebasses et des accessoires qui invitent à la découverte et à la convivialité. À la plage, après une activité sportive ou lors d’un rassemblement entre proches, il apporte une touche originale à vos moments partagés.",
    story:
      "Plus qu’un coffret, c’est une invitation à se retrouver, à faire découvrir nos traditions et à créer ensemble de beaux souvenirs. Le coffret Groupe célèbre le plaisir d’offrir et la richesse de nos traditions.",
    priceLabel: "Prix sur confirmation",
    image: "/images/coffret-celebration.jpg",
    gallery: ["/images/coffret-celebration.jpg", "/images/gallery-evenement-1.jpg", "/images/accessoires-calebasses.jpg"],
    imageAlt: "Coffret Groupe XWÉ FÀ — partage entre amis",
    accent: "Groupe",
    contents: [
      { name: "Sélection de boissons traditionnelles", quantity: "3 bouteilles", detail: "Assortiment à confirmer selon les disponibilités." },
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
    name: "Coffret Groupe Prestige",
    subtitle: "Recevoir avec distinction",
    shortDescription:
      "Pour les occasions où chaque détail compte. Boissons, calebasses et accessoires pour une réception élégante jusqu’à 10 personnes.",
    description:
      "Pour les occasions où chaque détail compte, découvrez le coffret Groupe Prestige. Pensé pour les réceptions et les moments de partage jusqu’à dix personnes, il apporte une touche d’élégance et d’authenticité à vos dîners privés, rencontres entre collaborateurs et réceptions entre invités de marque. Ses boissons traditionnelles, ses calebasses et ses accessoires sont réunis pour vous permettre de proposer une expérience qui valorise notre patrimoine tout en soignant l’art de recevoir.",
    story:
      "Que vous organisiez un dîner traditionnel chic, une réception privée ou un moment spécial avec vos partenaires, le coffret Groupe Prestige vous aide à créer une ambiance distinctive et à offrir à vos invités une découverte qui sort de l’ordinaire. Recevez autrement. Partagez notre patrimoine. Laissez une impression mémorable.",
    priceLabel: "Prix sur confirmation",
    image: "/images/coffret-heritage.jpg",
    gallery: ["/images/coffret-heritage.jpg", "/images/gallery-detail-2.jpg", "/images/accessoires-terre-cuite.jpg"],
    imageAlt: "Coffret Groupe Prestige XWÉ FÀ — réception élégante",
    accent: "Prestige",
    contents: [
      { name: "Sélection de boissons traditionnelles", quantity: "5 bouteilles", detail: "Assortiment premium à confirmer selon les disponibilités." },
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
