import {brandKeywords,keywordsForPage} from "@/data/seo-keywords";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { brand, city, primary, redirectSecondary, originForHost } from "./site";
export async function siteOrigin() {
  if (redirectSecondary) return primary;
  const incoming = await headers();
  return originForHost(incoming.get("host"));
}
export async function generatePageMetadata(title: string, description: string, path = "/", keywords: string[] = []): Promise<Metadata> {
  const pageTitle = title.toLowerCase().includes(brand.toLowerCase()) ? title : `${title} | ${brand}`;
  const origin = await siteOrigin();
  const url = new URL(path, origin).href;
  const image = new URL("/opengraph-image", origin).href;
  return { title: {absolute: pageTitle}, description,
    keywords: [...new Set([title, ...brandKeywords, ...keywords, ...keywordsForPage(path)])],
    category: "Travel",
    alternates: {canonical: url},
    openGraph: {type: "website", locale: "en_IN", title:pageTitle, description, url, siteName: brand, images: [{url: image, alt: `${brand} ${city} travel services`}]},
    twitter: {card: "summary_large_image", title:pageTitle, description, images: [image]},
    robots: {index: true, follow: true}
  };
}
