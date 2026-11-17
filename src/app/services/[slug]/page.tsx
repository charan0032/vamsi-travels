import TravelDetails from "@/components/seo/TravelDetails";
import {notFound} from "next/navigation";
import {services} from "@/data/seo-routes";
import RoutePage from "@/components/seo/RoutePage";
import {generatePageMetadata} from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() {return services.map(r => ({slug:r.slug}));}
type Props = {params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props) {const {slug} = await params; const route = services.find(r=>r.slug===slug); if(!route) notFound(); return generatePageMetadata(route.title,route.description,route.href,route.keywords);}
export default async function Page({params}:Props) {const {slug} = await params;const route=services.find(r=>r.slug===slug);if(!route) notFound();return <RoutePage route={route} links={services.filter(r=>r.slug!==slug)}><TravelDetails route={route}/></RoutePage>;}
