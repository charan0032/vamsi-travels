import Image from "next/image";
import {brand, city} from "@/lib/site";
import Link from "next/link";
import React from "react";

const seel = "/assets/appIcons/seel_1.jpeg";
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaLocationDot } from "react-icons/fa6";
import { AiFillHome } from "react-icons/ai";
import { BiSolidOffer } from "react-icons/bi";
import { FaHeadphones } from "react-icons/fa";
import { MdCarRental } from "react-icons/md";


const Navigation = () => {
  return (
    <div className="navigation">
      <div className="header">
        <div className="images">
         
          <Image unoptimized width={600} height={400} src={seel} className="seel" alt="Vamsi Travels Kakinada" />
        </div>
        <div className="title">
          <h2 className="font-bold text-2xl"><Link href="/" aria-label={`${brand} in ${city} — home`}>{brand}</Link></h2>
          <h3 className="font-bold"><FaLocationDot color="red"/> <span style={{marginLeft:"5px"}}>{city}</span></h3>
        </div>
        
      </div>
      
      <nav className="options" aria-label="Main navigation">
        <ul >
          <li><Link href="/about"> <AiFillHome size={20} /> About Us</Link></li>
          <li><Link href="/tour-packages"> <BiSolidOffer size={20}/> Offers </Link></li>
          <li><Link href="/contact"> <FaHeadphones size={20} /> Contact Us</Link></li>
          <li><Link href="/fleet"> <MdCarRental size={22} /> Rental Cars</Link></li>
        </ul>
      </nav>
      <div className="buttons">
        <ul>
          <li>
            {" "}
            <BiSolidPhoneCall size={20} /> <a href="tel:8143413999">8143413999</a>{" "}
          </li>
          <li><Link href="/contact"> Book Now </Link></li>
        </ul>
      </div>
     
    </div>
  );
};

export default Navigation;
