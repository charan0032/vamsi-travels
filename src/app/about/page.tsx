import {hubs, services} from "@/data/seo-routes";
import RoutePage from "@/components/seo/RoutePage";


import {generatePageMetadata} from "@/lib/seo";
const route=hubs.find(r=>r.href==="/about")!;
export const generateMetadata=()=>generatePageMetadata(route.title,route.description,route.href);
export default function Page() {return <RoutePage route={route} links={services}><section><h2 className="text-2xl font-bold">Vamsi Travels in Kakinada</h2><p>Vamsi Travels is a travel and car rental business in Kakinada, Andhra Pradesh. We arrange local cabs, cars with drivers, self-drive rentals, airport transfers, outstation trips and group travel.</p><p>Our listed fleet includes the Dzire, Ertiga and Innova Crysta, with Tempo Traveller enquiries for larger groups. Choose a vehicle based on passenger count, luggage, dates and your planned route.</p></section><section><h2 className="text-2xl font-bold">Local journeys and tours from Kakinada</h2><p>Contact the team for travel towards Samarlakota, Pithapuram, Annavaram and Rajahmundry Airport, or explore our listed temple and holiday tour packages. Discuss the full itinerary before confirming a booking.</p></section><section><h2 className="text-2xl font-bold">Speak directly with our booking team</h2><p>Call <a href="tel:+918143413999">8143413999</a> or <a href="tel:+919966238008">9966238008</a> with your pickup location, travel dates and group size. Ask for the total fare, included distance and any additional charges before booking.</p></section></RoutePage>;}
