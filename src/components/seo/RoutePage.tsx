import {siteOrigin} from "@/lib/seo";
import {brand,city} from "@/lib/site";
import Link from "next/link";
import type {SeoRoute} from "@/data/seo-routes";
export default async function RoutePage({route, links=[], children}: {route:SeoRoute; links?:SeoRoute[]; children?:React.ReactNode}) {
 const origin=await siteOrigin();
 const parent=route.href.startsWith("/services/")?{title:"Services",href:"/services"}:route.href.startsWith("/tour-packages/")?{title:"Tour packages",href:"/tour-packages"}:null;
 const crumbs=[{title:"Home",href:"/"},...(parent?[parent]:[]),route];
 const graph: object[]=[{"@type":"BreadcrumbList",itemListElement:crumbs.map((item,index)=>({"@type":"ListItem",position:index+1,name:item.title,item:new URL(item.href,origin).href}))}];
 if(route.slug) graph.push({"@type":"Service",name:route.title,description:route.description,url:new URL(route.href,origin).href,areaServed:city,provider:{"@id":`${origin}/#business`,name:brand}});
 return <main className="seo-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/><nav aria-label="Breadcrumb">{crumbs.map((item,index)=><span key={item.href}>{index>0 && " / "}{index===crumbs.length-1?<span aria-current="page">{item.title}</span>:<Link href={item.href}>{item.title}</Link>}</span>)}</nav><header><h1 className="text-3xl font-bold">{route.title}</h1><p>{route.description}</p></header>{children}
 {links.length > 0 && <section><h2 className="text-2xl font-bold">Explore our travel services</h2><div className="seo-route-grid">{links.map(item => <article key={item.href}><h3 className="text-xl font-bold"><Link href={item.href}>{item.title}</Link></h3><p>{item.description}</p><Link href={item.href}>View details →</Link></article>)}</div></section>}
 <p><Link href="/contact">Enquire about your trip</Link> · <a href="tel:+918143413999">Call 8143413999</a> · <Link href="/">Kakinada Travels home</Link></p></main>;
}
