import {hubs} from "@/data/seo-routes";
import RoutePage from "@/components/seo/RoutePage";
import ContactUs from "@/components/home/ContactUs";

import {generatePageMetadata} from "@/lib/seo";
const route=hubs.find(r=>r.href==="/contact")!;
export const generateMetadata=()=>generatePageMetadata(route.title,route.description,route.href);
export default function Page() {return <RoutePage route={route}><ContactUs/></RoutePage>;}
