"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
const links=[{href:"/",label:"Home"},{href:"/tour-packages",label:"Offers"},{href:"/services",label:"Services"},{href:"/fleet",label:"Rental cars"},{href:"/about",label:"About"},{href:"/contact",label:"Contact"}];
export default function HeaderNavigation(){
 const path=usePathname();
 const [open,setOpen]=useState(false);
 function isActive(href:string){return href==="/"?path==="/":path===href||path.startsWith(href+"/");}
 return <div className="masthead-navigation" onKeyDown={event=>{if(event.key==="Escape")setOpen(false);}}>
 <nav className="masthead-links" aria-label="Main navigation">{links.map(link=><Link key={link.href} href={link.href} aria-current={isActive(link.href)?"page":undefined}>{link.label}</Link>)}</nav>
 <div className="masthead-actions"><a className="masthead-call" href="tel:+918143413999" aria-label="Call Vamsi Travels on 8143413999"><span className="masthead-desktop-phone">81434 13999</span><span className="masthead-mobile-phone">Call</span></a><Link className="masthead-book" href="/contact" onClick={()=>setOpen(false)}>Book a car</Link><button className="masthead-toggle" type="button" aria-label={open?"Close menu":"Open menu"} aria-controls="mobile-site-menu" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>{open?"Close":"Menu"}</button></div>
 <nav id="mobile-site-menu" className="masthead-mobile-links" aria-label="Mobile navigation" hidden={!open}>{links.map(link=><Link key={link.href} href={link.href} aria-current={isActive(link.href)?"page":undefined} onClick={()=>setOpen(false)}>{link.label}</Link>)}<div className="masthead-menu-contact"><span>Let’s plan your next journey</span><a href="tel:+918143413999">81434 13999</a><a href="tel:+919966238008">99662 38008</a></div></nav>
 </div>;
}
