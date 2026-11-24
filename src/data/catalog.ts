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
  orderingNote: string;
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
      "Atan tchéké figure au catalogue de WA FÀ-KÒ parmi les boissons traditionnelles béninoises. Sa douceur se découvre fraîche, en famille ou lors d’un événement.",
    composition:
      "Pour connaître les ingrédients et les informations d’étiquetage, contactez WA FÀ-KÒ avant de confirmer votre commande.",
    characteristics: [
      "Profil : doux et céréalier",
      "Dégustation : de préférence frais",
      "Service : à l’unité ou en prestation événementielle",
      "Conservation : demandez conseil à l’équipe avant la commande",
    ],
    formats: ["1 litre — 2 000 F", "3 litres — 5 000 F", "5 litres, bidon recyclé — 7 500 F", "5 litres, bidon neuf — 8 500 F"],
    priceLabel: "Dès 2 000 F le litre",
    image: "/images/Atan.jpeg",
    imageAlt: "Bol en terre cuite contenant la boisson traditionnelle Atan tchéké",
    accent: "Douceur",
    gallery: ["/images/Atan.jpeg", "/images/gallery-boisson-1.jpg", "/images/gallery-boisson-2.jpg"],
    orderingNote:
      "Avant de commander, demandez à WA FÀ-KÒ les informations sur le caractère alcoolisé, les ingrédients, le volume et la conservation.",
  },
  {
    slug: "tchakpalo-vivi",
    name: "Tchakpalo vivi",
    subtitle: "La fraîcheur du savoir-faire",
    shortDescription: "Une expression vive et désaltérante de la tradition, servie dans un esprit de partage.",
    description:
      "Tchakpalo vivi offre une lecture plus vive du patrimoine des boissons de céréales. Sa personnalité rafraîchissante en fait un choix naturel pour les buffets, les retrouvailles et les célébrations.",
    story:
      "Tchakpalo vivi fait partie des boissons traditionnelles proposées par WA FÀ-KÒ. Son profil rafraîchissant accompagne les buffets, les retrouvailles et les célébrations.",
    composition:
      "Pour connaître les ingrédients et les informations d’étiquetage, contactez WA FÀ-KÒ avant de confirmer votre commande.",
    characteristics: [
      "Profil : vif et rafraîchissant",
      "Dégustation : de préférence frais",
      "Service : à l’unité, en coffret ou en buffet",
      "Conservation : demandez conseil à l’équipe avant la commande",
    ],
    formats: ["1 litre — 2 000 F", "3 litres — 5 000 F", "5 litres, bidon recyclé — 7 500 F", "5 litres, bidon neuf — 8 500 F"],
    priceLabel: "Dès 2 000 F le litre",
    image: "/images/Tchakpalo.jpeg",
    imageAlt: "Tasse en terre cuite de Tchakpalo vivi sur une table sombre",
    gallery: ["/images/Tchakpalo.jpeg", "/images/gallery-boisson-1.jpg", "/images/gallery-evenement-1.jpg"],
    accent: "Fraîcheur",
    orderingNote:
      "Avant de commander, demandez à WA FÀ-KÒ les informations sur le caractère alcoolisé, les ingrédients, le volume et la conservation.",
  },
  {
    slug: "tchoukoutou-boss",
    name: "Tchoukoutou boss",
    subtitle: "La profondeur des origines",
    shortDescription: "Une boisson de caractère, aux accents plus profonds, pour une dégustation mémorable.",
    description:
      "Tchoukoutou boss incarne la dimension la plus intense du catalogue WA FÀ-KÒ. Sa robe ambrée et sa présence en bouche accompagnent les grandes tablées et les cérémonies où la tradition est à l’honneur.",
    story:
      "Tchoukoutou boss figure parmi les boissons traditionnelles béninoises proposées par WA FÀ-KÒ. Son caractère accompagne les grandes tablées et les cérémonies.",
    composition:
      "Pour connaître les ingrédients et les informations d’étiquetage, contactez WA FÀ-KÒ avant de confirmer votre commande.",
    characteristics: [
      "Profil : profond et céréalier",
      "Dégustation : selon les recommandations de la maison",
      "Service : à l’unité, en coffret ou en prestation",
      "Conservation : demandez conseil à l’équipe avant la commande",
    ],
    formats: ["1 litre — 2 000 F", "3 litres — 5 000 F", "5 litres, bidon recyclé — 7 500 F", "5 litres, bidon neuf — 8 500 F"],
    priceLabel: "Dès 2 000 F le litre",
    image: "/images/Tchoukoutou.jpeg",
    imageAlt: "Pot en terre cuite et tasse de Tchoukoutou boss",
    gallery: ["/images/Tchoukoutou.jpeg", "/images/gallery-boisson-2.jpg", "/images/gallery-evenement-2.jpg"],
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
      { name: "Atan tchéké", quantity: "1 bouteille", detail: "Boisson traditionnelle béninoise." },
      { name: "Tchakpalo vivi", quantity: "1 bouteille", detail: "Boisson traditionnelle béninoise." },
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
      { name: "Sélection de boissons traditionnelles", quantity: "4 bouteilles", detail: "Sélection définie selon les boissons disponibles au moment de la commande." },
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
    slug: "coffret-couple",
    name: "Coffret Couple",
    subtitle: "Votre moment à deux",
    shortDescription:
      "Pour vos instants de complicité, dîners romantiques et escapades. Boissons traditionnelles, calebasses et accessoires pour une expérience authentique et pleine de charme.",
    description:
      "Et si vous transformiez un simple moment à deux en un souvenir précieux ? Le coffret Couple de XWÉ FÀ a été imaginé pour accompagner vos instants de complicité, vos dîners romantiques, vos escapades et ces petites surprises qui font plaisir. Avec ses boissons traditionnelles, ses calebasses et ses accessoires, il vous invite à partager une expérience différente, authentique et pleine de charme.",
    story:
      "Pour surprendre votre partenaire, célébrer votre histoire ou simplement profiter d’un moment loin du quotidien, choisissez un coffret qui célèbre le plaisir d’être ensemble. Deux personnes, une belle attention et un moment à partager.",
    priceLabel: "Prix sur confirmation",
    image: "/images/coffret-heritage.jpg",
    gallery: ["/images/coffret-heritage.jpg", "/images/Tchakpalo.jpeg", "/images/accessoires-terre-cuite.jpg"],
    imageAlt: "Coffret Couple XWÉ FÀ — moment à deux",
    accent: "Couple",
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
