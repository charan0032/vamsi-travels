import Image from "next/image";
import Link from "next/link";
import {brand,city} from "@/lib/site";
import HeaderNavigation from "./MobileNavBar";
export default function Navbar(){return <header className="masthead"><div className="masthead-inner"><Link className="masthead-brand" href="/" aria-label={`${brand} in ${city} — home`}><Image className="masthead-logo" unoptimized priority width={48} height={48} src="/assets/appIcons/seel_1.jpeg" alt="Vamsi Travels logo"/><span className="masthead-brand-copy"><span className="masthead-brand-name">{brand}</span><span className="masthead-brand-location">{city}, Andhra Pradesh</span></span></Link><HeaderNavigation/></div><div className="masthead-mobile-phones" aria-label="Booking phone numbers"><a href="tel:+918143413999">81434 13999</a><a href="tel:+919966238008">99662 38008</a></div></header>}
