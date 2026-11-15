import type { MetadataRoute } from "next";
import { drinks, giftBoxes, xweFaCoffrets } from "@/data/catalog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://wa-fa-ko-website.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/boissons", priority: 0.9, changeFrequency: "weekly" },
    { path: "/coffrets", priority: 1, changeFrequency: "weekly" },
    { path: "/xwe-fa", priority: 0.9, changeFrequency: "weekly" },
    { path: "/prestations", priority: 0.8, changeFrequency: "monthly" },
    { path: "/location", priority: 0.8, changeFrequency: "monthly" },
    { path: "/galerie", priority: 0.7, changeFrequency: "monthly" },
    { path: "/a-propos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/mentions-legales", priority: 0.3, changeFrequency: "yearly" },
    { path: "/confidentialite", priority: 0.3, changeFrequency: "yearly" },
  ] as const;

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...drinks.map((drink) => ({
      url: `${siteUrl}/boissons/${drink.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...giftBoxes.map((giftBox) => ({
      url: `${siteUrl}/coffrets/${giftBox.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...xweFaCoffrets.map((coffret) => ({
      url: `${siteUrl}/xwe-fa/${coffret.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
