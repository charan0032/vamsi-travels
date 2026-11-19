import LocalTravelInfo from "@/components/home/LocalTravelInfo";
import Hero from "@/components/home/Hero";
import WhyToChooseUS from "@/components/home/WhyToChooseUS";
import PopularJourney from "@/components/home/PopularJourney";
import ContactUs from "@/components/home/ContactUs";
import {generatePageMetadata} from "@/lib/seo";
import {brand, city} from "@/lib/site";
export const generateMetadata = () => generatePageMetadata(`${city} Travels & Car Rentals | ${brand}`, `Car travels in ${city} with ${brand}: cars with driver, self-drive rentals, local cabs, airport transfers and tours. Call 8143413999 for a quote.`);
export default function Home() {return <main><Hero/><WhyToChooseUS/><PopularJourney/><ContactUs/><LocalTravelInfo/></main>;}
