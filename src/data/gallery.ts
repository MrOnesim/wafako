export type GalleryCategory =
  | "nonvitcha"
  | "elle-merite-tout"
  | "gala-benediction"
  | "brunch-culturel"
  | "autres";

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
  { value: "nonvitcha", label: "NONVITCHA" },
  { value: "elle-merite-tout", label: "Elle mérite tout" },
  { value: "gala-benediction", label: "Gala de bénédiction" },
  { value: "brunch-culturel", label: "Brunch culturel" },
  { value: "autres", label: "Autres" },
];

function numberedItems(
  folder: string,
  filenamePrefix: string,
  count: number,
  category: GalleryCategory,
  categoryLabel: string,
): GalleryItem[] {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1;
    return {
      src: `/images/${folder}/${filenamePrefix} (${number}).jpg`,
      title: `${categoryLabel} — ${number}`,
      category,
      categoryLabel,
      wide: index === 0,
    };
  });
}

const otherImages = [
  "1795686414957.jpg",
  "1795686538202.jpg",
  "1795686553827.jpg",
  "1795686648435.jpg",
  "1795686672192.jpg",
  "1795686675457.jpg",
  "1795686687006.jpg",
];

export const galleryItems: GalleryItem[] = [
  ...numberedItems("NONVITCHA", "nonvitcha", 5, "nonvitcha", "NONVITCHA"),
  ...numberedItems("Elle Merite Tout", "elle-merite-tout", 13, "elle-merite-tout", "Elle mérite tout"),
  ...numberedItems("Gala de Benediction", "gala-de-benediction", 13, "gala-benediction", "Gala de bénédiction"),
  ...numberedItems("Brunch Culturel", "brunch-culturel", 6, "brunch-culturel", "Brunch culturel"),
  ...otherImages.map((filename, index) => ({
    src: `/images/Autres/${filename}`,
    title: `Autres souvenirs — ${index + 1}`,
    category: "autres" as const,
    categoryLabel: "Autres",
  })),
];

export const heroVideo = {
  src: "/vidéo-de-présentation-wafako.mp4",
  poster: "/images/Hero/hero-image.jpg",
  credit: "Vidéo de présentation WA FÀ-KÒ",
};

export const videoSources = [
  { src: "/vidéo-de-présentation-wafako.mp4", type: "video/mp4" },
];
