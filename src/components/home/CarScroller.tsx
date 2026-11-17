import Image from "next/image";
import { BiSolidPhoneCall } from "react-icons/bi";
import {rentalCars} from "@/data/seo-routes";
import RentalCarousel from "./RentalCarousel";
export default function CarScroller() {
 return <div className="scroller-container" id="fleet"><div className="scroller-container-header">
 <h2 className="scroller-title text-3xl font-bold"> Our Rental Service Cars</h2>
 <p className="scroller-container-p">Discover the freedom of the open road with our <span style={{fontWeight:"bolder",color:"orangered"}}>Premium Rental Cars</span> . Whether you&apos;re planning a weekend getaway, a business trip, or an adventurous road journey, we have the perfect vehicle to suit your needs. All our cars are well-maintained, fully insured, and ready to drive giving you comfort, safety, and style at the best prices. Book today and make every journey unforgettable!</p>
 </div><div className="car-cards"><RentalCarousel>        {rentalCars.map((car) => (
          <div key={car.id} className="car-card">
            <Image unoptimized width={600} height={400} src={car.img} alt={`${car.name} car rental in Kakinada`} className="car-image" />
            <h3 className="car-name font-bold text-xl">{car.name}</h3>
            <p className="car-price">{car.price}</p>
            <p className="car-desc">{car.desc}</p>
            <div className="car-card-btn">
             <button className="enqury-btn w-30 px-5 py-10"><a href={`https://wa.me/918143413999?text=${encodeURIComponent(`Hi, I would like to enquire about ${car.name} rental from Kakinada. Please confirm availability and the total fare for my route.`)}`} target="_blank">Book Now</a> </button>
            <button className="book-btn w-30 px-5 py-10"> <BiSolidPhoneCall size={20}/> <a href="tel:8143413999">Call Now</a></button>
            </div>
           
          </div>
         
        ))}</RentalCarousel></div></div>;
}
