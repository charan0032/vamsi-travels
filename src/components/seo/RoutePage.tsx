import {siteOrigin} from "@/lib/seo";
import {brand,city} from "@/lib/site";
import Link from "next/link";
import type {SeoRoute} from "@/data/seo-routes";
export default async function RoutePage({route, links=[], children}: {route:SeoRoute; links?:SeoRoute[]; children?:React.ReactNode}) {
 const origin=await siteOrigin();
 const bookingHref=route.href==="/contact"?"#contact":"/contact";
 const parent=route.href.startsWith("/services/")?{title:"Services",href:"/services"}:route.href.startsWith("/tour-packages/")?{title:"Tour packages",href:"/tour-packages"}:null;
 const crumbs=[{title:"Home",href:"/"},...(parent?[parent]:[]),route];
 const graph: object[]=[{"@type":"BreadcrumbList",itemListElement:crumbs.map((item,index)=>({"@type":"ListItem",position:index+1,name:item.title,item:new URL(item.href,origin).href}))}];
 if(route.slug) graph.push({"@type":"Service",name:route.title,description:route.description,url:new URL(route.href,origin).href,areaServed:city,provider:{"@id":`${origin}/#business`,name:brand}});
 return <main className="seo-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/><nav className="page-breadcrumb" aria-label="Breadcrumb">{crumbs.map((item,index)=><span key={item.href}>{index>0 && " / "}{index===crumbs.length-1?<span aria-current="page">{item.title}</span>:<Link href={item.href}>{item.title}</Link>}</span>)}</nav><header className="page-intro"><span className="eyebrow">VAMSI TRAVELS · KAKINADA</span><h1 className="text-3xl font-bold">{route.title}</h1><p>{route.description}</p><div className="page-intro-actions"><Link className="primary-action" href={bookingHref}>Plan your trip <span aria-hidden="true">→</span></Link><a className="secondary-action" href="tel:+918143413999">Call 81434 13999</a></div></header>{children}
 {links.length > 0 && <section><h2 className="text-2xl font-bold">Explore our travel services</h2><div className="seo-route-grid">{links.map(item => <article key={item.href}><h3 className="text-xl font-bold"><Link href={item.href}>{item.title}</Link></h3><p>{item.description}</p><Link className="route-card-link" href={item.href}>Explore service <span aria-hidden="true">→</span></Link></article>)}</div></section>}
 {route.href!=="/contact" && <aside className="page-booking-cta"><div><h2>Ready to plan your journey?</h2><p>Share your route and dates for a personalised quote.</p></div><Link className="primary-action" href={bookingHref}>Get a quote →</Link></aside>}</main>;
}
