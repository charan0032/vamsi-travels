"use client";
import Slider from "react-slick";
import {FaChevronCircleRight} from "react-icons/fa";
import {FaCircleChevronLeft} from "react-icons/fa6";
import type {CustomArrowProps} from "react-slick";
function NextArrow({onClick}:CustomArrowProps){return <button aria-label="Next rental cars" className="arrow-btn next" onClick={onClick}><FaChevronCircleRight color="black" size={50}/></button>}
function PrevArrow({onClick}:CustomArrowProps){return <button aria-label="Previous rental cars" className="arrow-btn prev" onClick={onClick}><FaCircleChevronLeft color="black" size={50}/></button>}
export default function RentalCarousel({children}:{children:React.ReactNode}){
 return <Slider dots infinite speed={500} slidesToShow={3} slidesToScroll={1} responsive={[{breakpoint:768,settings:{slidesToShow:1}}]} nextArrow={<NextArrow/>} prevArrow={<PrevArrow/>}>{children}</Slider>;
}
