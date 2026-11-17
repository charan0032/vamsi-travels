import type {MetadataRoute} from "next";
import {services,packages} from "@/data/seo-routes";
import {staticRoutes} from "@/data/static-routes";
import {primary} from "@/lib/site";
export const revalidate = 3600;
export default function sitemap():MetadataRoute.Sitemap {
 const paths=new Set<string>([...staticRoutes,...services.map(r=>r.href),...packages.map(r=>r.href)]);
 return [...paths].sort().map(path=>({url:new URL(path,primary).href,changeFrequency:"monthly",priority:path==="/"?1:0.7}));
}
