import Image from "next/image";
import Link from "next/link";
import React from 'react'

import { BiSolidPhoneCall } from "react-icons/bi";
import { FaMapLocationDot } from "react-icons/fa6";
import { RiLoginBoxFill } from "react-icons/ri";
const OfferCard = ({TravelRoute,image,CoveredAreas,Days,TripType,Note,href,description}: {TravelRoute:string;image:string;CoveredAreas:string;Days:string;TripType:string;Note?:string;href?:string;description?:string}) => {
  return (
    <div className='offerCard'>
        <div className="image">
            <p style={{display:"flex",alignItems:"center",justifyContent:"center",columnGap:"10px"}}> <FaMapLocationDot size={30} color='var(--accent)'/>   {href ? <Link href={href}>{TravelRoute}</Link> : TravelRoute}</p>
            <Image unoptimized width={600} height={400} src={image} alt={`${TravelRoute} tour package from Kakinada`} />        
        </div>
        <div className="info">
            {description && <p>{description}</p>}
            <p><b>Area Covered</b> : {CoveredAreas}</p>
            <p><b>Days</b> : {Days}</p>
            <p><b>Trip</b> :{TripType}</p>
            {Note && <p><b>Note : {Note} - <span style={{color:"var(--accent)",fontWeight:"900"}}> Free</span></b></p>}
        </div>
        {href && <Link className="journey-details-link" href={href}>View itinerary &amp; booking details →</Link>}
        <div className="buttons">
            <button> <BiSolidPhoneCall size={20}/><a href="tel:8143413999">Call Now</a></button>
            <Link className="enquiry-link" href="/contact"> <RiLoginBoxFill size={20} />Enquiry</Link>
        </div>
    </div>
  )
}

export default OfferCard
