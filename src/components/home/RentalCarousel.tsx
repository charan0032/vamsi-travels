"use client";
import {Children,isValidElement,useRef,useState} from "react";
import {FaChevronCircleRight} from "react-icons/fa";
import {FaCircleChevronLeft} from "react-icons/fa6";
export default function RentalCarousel({children}:{children:React.ReactNode}){
 const track=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0);
 const cards=Children.toArray(children).filter(isValidElement);
 function goTo(index:number){
  const element=track.current;
  if(!element)return;
  const slide=element.firstElementChild as HTMLElement|null;
  if(!slide)return;
  const max=element.scrollWidth-element.clientWidth;
  const position=index<0?max:index*slide.getBoundingClientRect().width;
  element.scrollTo({left:position>max+1?0:position,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 }
 return <div className="rental-carousel" role="region" aria-label="Rental cars" aria-roledescription="carousel">
 <div className="rental-track" ref={track} onScroll={()=>{
  const element=track.current;const slide=element?.firstElementChild;
  if(element && slide)setActive(Math.round(element.scrollLeft/slide.getBoundingClientRect().width));
 }}>{cards.map((card,index)=><div className="rental-slide" key={index} role="group" aria-label={`Car ${index+1} of ${cards.length}`}>{card}</div>)}</div>
 <button type="button" aria-label="Previous rental cars" className="arrow-btn prev" onClick={()=>goTo(active-1)}><FaCircleChevronLeft color="black" size={50}/></button>
 <button type="button" aria-label="Next rental cars" className="arrow-btn next" onClick={()=>goTo(active+1)}><FaChevronCircleRight color="black" size={50}/></button>
 <div className="rental-dots" aria-label="Choose rental car">{cards.map((_,index)=><button type="button" key={index} aria-label={`Show rental car ${index+1}`} aria-current={active===index?"true":undefined} onClick={()=>goTo(index)}><span/></button>)}</div>
 </div>;
}

