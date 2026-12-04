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
    src: "/images/Hero/hero-image.jpg",
    title: "La calebasse signature",
    category: "boissons",
    categoryLabel: "Boissons",
    wide: true,
  },
  {
    src: "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg",
    title: "Atan tchéké",
    category: "boissons",
    categoryLabel: "Boissons",
  },
  {
    src: "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.53 (1).jpeg",
    title: "Tchakpalo vivi",
    category: "boissons",
    categoryLabel: "Boissons",
  },
  {
    src: "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.54.jpeg",
    title: "Tchoukoutou boss",
    category: "boissons",
    categoryLabel: "Boissons",
  },
  {
    src: "/images/Hero/gallery-accessoire-2.jpg",
    title: "Le geste du service",
    category: "boissons",
    categoryLabel: "Boissons",
  },
  {
    src: "/images/Hero/gallery-coffret-1.jpg",
    title: "Coffret Héritage",
    category: "coffrets",
    categoryLabel: "Coffrets",
    wide: true,
  },
  {
    src: "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg",
    title: "Coffret Découverte",
    category: "coffrets",
    categoryLabel: "Coffrets",
  },
  {
    src: "/images/Hero/hero-image.jpg",
    title: "Coffret Célébration",
    category: "coffrets",
    categoryLabel: "Coffrets",
  },
  {
    src: "/images/Hero/hero-image.jpg",
    title: "Toast en plein air",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg",
    title: "Tenues et traditions",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/Hero/hero-image.jpg",
    title: "Dîner de fête",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/Hero/gallery-coffret-1.jpg",
    title: "Célébration entre proches",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.54.jpeg",
    title: "Le plaisir de trinquer",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/Hero/gallery-coffret-1.jpg",
    title: "Réception conviviale",
    category: "evenements",
    categoryLabel: "Événements",
  },
  {
    src: "/images/Hero/gallery-accessoire-2.jpg",
    title: "Calebasses artisanales",
    category: "accessoires",
    categoryLabel: "Accessoires",
  },
  {
    src: "/images/Hero/gallery-accessoire-2.jpg",
    title: "Verres en terre cuite",
    category: "accessoires",
    categoryLabel: "Accessoires",
  },
  {
    src: "/images/Hero/gallery-accessoire-2.jpg",
    title: "Ensemble de présentation",
    category: "accessoires",
    categoryLabel: "Accessoires",
  },
  {
    src: "/images/Hero/gallery-accessoire-2.jpg",
    title: "Détails de service",
    category: "accessoires",
    categoryLabel: "Accessoires",
  },
];

export const heroVideo = {
  src: "/vidéo-de-présentation-wafako.mp4",
  poster: "/images/Hero/hero-image.jpg",
  credit: "Vidéo de présentation WA FÀ-KÒ",
};

export const videoSources = [
  { src: "/vidéo-de-présentation-wafako.mp4", type: "video/mp4" },
];
