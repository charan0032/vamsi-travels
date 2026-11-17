import LocalTravelInfo from "@/components/home/LocalTravelInfo";
import Hero from "@/components/home/Hero";
import WhyToChooseUS from "@/components/home/WhyToChooseUS";
import CarScroller from "@/components/home/CarScroller";
import PopularJourney from "@/components/home/PopularJourney";
import ContactUs from "@/components/home/ContactUs";
import {generatePageMetadata} from "@/lib/seo";
import {brand, city} from "@/lib/site";
export const generateMetadata = () => generatePageMetadata(`${city} Travels | ${brand} - Cab, Car Rental & Tour Packages in ${city}`, `Best ${city} travels & car rentals by ${brand}. Book 24/7 local cabs, Rajahmundry airport taxis, outstation cars, and temple tour packages in ${city} at best prices.`);
export default function Home() {return <main><Hero/><WhyToChooseUS/><CarScroller/><PopularJourney/><ContactUs/><LocalTravelInfo/></main>;}
