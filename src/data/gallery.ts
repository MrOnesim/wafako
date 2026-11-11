export type GalleryCategory = "boissons" | "coffrets" | "evenements" | "accessoires";

export type GalleryItem = {
  src: string;
  title: string;
  category: GalleryCategory;
  categoryLabel: string;
  credit?: string;
  wide?: boolean;
};

export const galleryCategories: { value: GalleryCategory | "tous"; label: string }[] = [
  { value: "tous", label: "Tout" },
  { value: "boissons", label: "Boissons" },
  { value: "coffrets", label: "Coffrets" },
  { value: "evenements", label: "Événements" },
  { value: "accessoires", label: "Accessoires" },
];

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/hero-image.jpg",
    title: "La calebasse signature",
    category: "boissons",
    categoryLabel: "Boissons",
    wide: true,
  },
  {
    src: "/images/Atan.jpeg",
    title: "Atan tchéké",
    category: "boissons",
    categoryLabel: "Boissons",
  },
  {
    src: "/images/Tchakpalo.jpeg",
    title: "Tchakpalo vivi",
    category: "boissons",
    categoryLabel: "Boissons",
  },
  {
    src: "/images/Tchoukoutou.jpeg",
    title: "Tchoukoutou boss",
    category: "boissons",
    categoryLabel: "Boissons",
  },
  {
    src: "/images/gallery-boisson-1.jpg",
    title: "Le geste du service",
    category: "boissons",
    categoryLabel: "Boissons",
  },
  {
    src: "/images/coffret-heritage.jpg",
    title: "Coffret Héritage",
    category: "coffrets",
    categoryLabel: "Coffrets",
    wide: true,
  },
  {
    src: "/images/coffret-decouverte.jpg",
    title: "Coffret Découverte",
    category: "coffrets",
    categoryLabel: "Coffrets",
  },
  {
    src: "/images/coffret-celebration.jpg",
    title: "Coffret Célébration",
    category: "coffrets",
    categoryLabel: "Coffrets",
  },
  {
    src: "/images/gallery-evenement-1.jpg",
    title: "Toast en plein air",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/gallery-evenement-2.jpg",
    title: "Tenues et traditions",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/gallery-detail-1.jpg",
    title: "Dîner de fête",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/gallery-detail-2.jpg",
    title: "Célébration entre proches",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/gallery-detail-3.jpg",
    title: "Le plaisir de trinquer",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/gallery-coffret-1.jpg",
    title: "Réception conviviale",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/accessoires-calebasses.jpg",
    title: "Calebasses artisanales",
    category: "accessoires",
    categoryLabel: "Accessoires",
  },
  {
    src: "/images/accessoires-terre-cuite.jpg",
    title: "Verres en terre cuite",
    category: "accessoires",
    categoryLabel: "Accessoires",
  },
  {
    src: "/images/gallery-accessoire-1.jpg",
    title: "Ensemble de présentation",
    category: "accessoires",
    categoryLabel: "Accessoires",
  },
  {
    src: "/images/gallery-accessoire-2.jpg",
    title: "Détails de service",
    category: "accessoires",
    categoryLabel: "Accessoires",
  },
];

export const heroVideo = {
  src: "/vidéo-de-présentation-wafako.mp4",
  poster: "/images/hero-image.jpg",
  credit: "Vidéo de présentation WA FÀ-KÒ",
};

export const videoSources = [
  { src: "/vidéo-de-présentation-wafako.mp4", type: "video/mp4" },
];
