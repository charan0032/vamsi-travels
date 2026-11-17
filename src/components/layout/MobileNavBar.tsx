"use client";
import Link from "next/link";
import React, { useState } from "react";
import { ImMenu } from "react-icons/im";
import { BiSolidPhoneCall } from "react-icons/bi";
import { AiFillCloseCircle } from "react-icons/ai";

const MobileNavBar = () => {
  const [nav, setNav] = useState(false);

  const navToggle = () => {
    setNav((e) => !e);
  };

  return (
    <div className="mobileNavBar-con">
      <div className="mobileNavBar">
        <h2>
          <BiSolidPhoneCall size={20} />
          <a href="tel:8143413999">8143413999</a>
        </h2>
          <h2>
          <BiSolidPhoneCall size={20} />
          <a href="tel:9966238008">9966238008</a>
        </h2>

        {!nav ? (
          <button aria-label="Open menu" aria-expanded={nav} onClick={navToggle}><ImMenu size={30} /></button>
        ) : (
          <button aria-label="Close menu" aria-expanded={nav} onClick={navToggle}><AiFillCloseCircle size={30} /></button>
        )}
      </div>

      {/* animate with class instead of display none */}
      <div className={`Nav-list ${nav ? "open" : ""}`}>
        <ul>
          <li><Link href="/" onClick={() => setNav(false)}>Home</Link></li>
          <li><Link href="/tour-packages" onClick={() => setNav(false)}>Offers</Link></li>
          <li><Link href="/services" onClick={() => setNav(false)}>Services</Link></li>
          <li><Link href="/contact" onClick={() => setNav(false)}>Contact Us</Link></li>
          <li><Link href="/fleet" onClick={() => setNav(false)}>Rental Cars</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default MobileNavBar;
