import {brand,city} from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import {hubs, services, packages} from "@/data/seo-routes";
import React from "react";
const logo = "/assets/images/logo.png";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="address-info">
          <Image unoptimized width={600} height={400} src={logo} alt="Vamsi Travels Kakinada logo" />
          <div className="info">
            <h2 className="text-2xl font-bold text-orange-600">{brand} in {city}</h2>
            <p>Car rentals, cabs &amp; tour packages</p>
            <p>{city}, Andhra Pradesh</p>
            <p><a href="mailto:contact@vamsitravelskakinada.com">contact@vamsitravelskakinada.com</a></p>
            <p><a href="tel:+918143413999">8143413999</a> || <a href="tel:+919966238008">9966238008</a></p>
          </div>
        </div>
        <div className="our-offeres">
          <ul>
            <li><Link href="/tour-packages/kakinada-to-srisailam">Srisailam Tour</Link></li>
            <li><Link href="/tour-packages/kakinada-to-tirupathi">Tirupathi Trip</Link></li>
            <li><Link href="/tour-packages/kakinada-to-araku">Aruku Package</Link></li>
            <li><Link href="/tour-packages/kakinada-to-annavaram">Annavaram Temple</Link></li>
            <li><Link href="/tour-packages/kakinada-to-bhadrachalam">Bhadrachalam </Link></li>
            <li><Link href="/tour-packages/kakinada-to-vijayawada">Vijayawada Plan</Link></li>
          </ul>
        </div>
        <div className="our-keyword">
          <ul>
            <li><Link href="/services">Best Travel Service in Kakinada</Link></li>
            <li><Link href="/fleet">Best Car Rentals in Kakinada</Link></li>
            <li><Link href="/tour-packages">Best Travelling Offers</Link></li>
            <li><Link href="/services/local-sightseeing-kakinada">Cab Services in Kakinada</Link></li>
            <li><Link href="/services/airport-taxi-kakinada">Taxi Services in Kakinada</Link></li>
          </ul>
        </div>
      </div>

      <nav className="seo-links" aria-label="Services and tour packages">{[...hubs, ...services, ...packages].map(route => <Link key={route.href} href={route.href}>{route.title}</Link>)}</nav>
      <div className="footer-copyright">
        <p>
          Copyright 2025 Vamsi Travels. All Rights Reserved. Developed By <span style={{color:"orangered",opacity:"0.8"}}><a href="https://innosify.com/">Innosify Pvt Ltd</a></span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
