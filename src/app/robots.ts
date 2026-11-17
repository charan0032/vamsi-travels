import type {MetadataRoute} from "next";
import {primary} from "@/lib/site";
export default function robots():MetadataRoute.Robots {return {rules:{userAgent:"*",allow:"/"},sitemap:`${primary}/sitemap.xml`,host:primary};}
