import {hubs, services} from "@/data/seo-routes";
import RoutePage from "@/components/seo/RoutePage";
import ContactUs from "@/components/home/ContactUs";

import {generatePageMetadata} from "@/lib/seo";
const route=hubs.find(r=>r.href==="/contact")!;
export const generateMetadata=()=>generatePageMetadata(route.title,route.description,route.href);
export default function Page() {return <RoutePage route={route} links={services}><address>Vamsi Travels, Kakinada, Andhra Pradesh<br/><a href="tel:+918143413999">8143413999</a> / <a href="tel:+919966238008">9966238008</a><br/><a href="mailto:contact@vamsitravelskakinada.com">contact@vamsitravelskakinada.com</a></address><ContactUs/></RoutePage>;}
