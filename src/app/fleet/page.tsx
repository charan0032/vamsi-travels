import {hubs, services, fleet} from "@/data/seo-routes";
import RoutePage from "@/components/seo/RoutePage";

import CarScroller from "@/components/home/CarScroller";
import {generatePageMetadata} from "@/lib/seo";
const route=hubs.find(r=>r.href==="/fleet")!;
export const generateMetadata=()=>generatePageMetadata(route.title,route.description,route.href);
export default function Page() {return <RoutePage route={route} links={services}><CarScroller/><section><h2 className="text-2xl font-bold">Fleet &amp; tariff guide</h2>{fleet.map(car => <p key={car.name}>{car.name}: {car.tariff}</p>)}<p>Listed rates come from the existing rental guide. Confirm current availability, included kilometres, fuel, driver allowance, tolls and extra charges before booking.</p></section></RoutePage>;}
