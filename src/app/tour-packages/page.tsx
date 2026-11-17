import {hubs,packages,homePackages} from "@/data/seo-routes";
import {packageStops} from "@/data/travel-content";
import OfferCard from "@/components/home/OfferCard";
import RoutePage from "@/components/seo/RoutePage";
import {generatePageMetadata} from "@/lib/seo";
const route = hubs.find(r => r.href === "/tour-packages")!;
export const generateMetadata = () => generatePageMetadata(route.title, route.description, route.href);
export default function Page() {return <RoutePage route={route}><section aria-labelledby="offers-heading"><h2 id="offers-heading" className="text-2xl font-bold">Popular journeys &amp; tour offers from Kakinada</h2><div className="popularJourney-cards offers-journey-cards">{packages.map(item=>{
 const original=homePackages.find(p=>p.TravelRoute===item.title.replace(/ Tour$/,"")) || (item.slug==="pancharama-kshetras" ? homePackages.find(p=>p.TravelRoute==="Kakinada to Pancharamalu") : undefined);
 return <OfferCard key={item.href} TravelRoute={item.title} image={item.image!} CoveredAreas={original?.CoveredAreas || (packageStops[item.slug || ""] || []).join(", ")} Days={original?.Days || "Confirm your preferred itinerary"} TripType={original?.TripType || "Custom travel plan"} Note={original?.Note} href={item.href}/>;
})}</div></section></RoutePage>;}
