import {hubs, services} from "@/data/seo-routes";
import RoutePage from "@/components/seo/RoutePage";


import {generatePageMetadata} from "@/lib/seo";
const route=hubs.find(r=>r.href==="/about")!;
export const generateMetadata=()=>generatePageMetadata(route.title,route.description,route.href);
export default function Page() {return <RoutePage route={route} links={services}><p>We offer well-maintained vehicles, professional drivers and custom travel plans for journeys from Kakinada. Contact our team to discuss local travel, airport transfers and family trips.</p></RoutePage>;}
