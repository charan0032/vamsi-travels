import {hubs,services} from "@/data/seo-routes";
import RoutePage from "@/components/seo/RoutePage";
import {generatePageMetadata} from "@/lib/seo";
const route = hubs.find(r => r.href === "/services")!;
export const generateMetadata = () => generatePageMetadata(route.title, route.description, route.href);
export default function Page() {return <RoutePage route={route} links={services}/>;}
