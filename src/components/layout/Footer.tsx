import {brand,city} from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import {hubs,services,packages} from "@/data/seo-routes";
export default function Footer(){return <footer className="site-footer"><div className="footer-grid"><div className="footer-brand"><Link href="/" className="footer-logo"><Image unoptimized width={64} height={64} src="/assets/images/logo.png" alt="Vamsi Travels logo"/><span>{brand}<small>{city}, Andhra Pradesh</small></span></Link><p>Car rentals, local cabs and tours from Kakinada. Let’s make your next journey simple.</p><a href="tel:+918143413999">81434 13999</a><a href="tel:+919966238008">99662 38008</a><a className="footer-email" href="mailto:contact@vamsitravelskakinada.com">contact@vamsitravelskakinada.com</a></div>
 <nav aria-label="Explore"><h2>Explore</h2>{hubs.map(r=><Link key={r.href} href={r.href}>{r.href==="/services"?"Our services":r.href==="/tour-packages"?"Tours & offers":r.href==="/fleet"?"Fleet & tariffs":r.href==="/about"?"About Vamsi Travels":"Contact & booking"}</Link>)}</nav>
 <nav aria-label="Travel services"><h2>Travel services</h2>{services.map(r=><Link key={r.href} href={r.href}>{r.title}</Link>)}</nav>
 <nav aria-label="Popular journeys"><h2>Popular journeys</h2>{packages.map(r=><Link key={r.href} href={r.href}>{r.title}</Link>)}</nav></div><div className="footer-bottom"><p>© {new Date().getFullYear()} {brand}. All rights reserved.</p><p>Developed by <a href="https://innosify.com/">Innosify Pvt Ltd</a></p></div></footer>}
