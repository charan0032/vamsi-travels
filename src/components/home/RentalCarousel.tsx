"use client";
import {Children,isValidElement,useCallback,useEffect,useRef,useState} from "react";
export default function RentalCarousel({children,arrows=true,autoplay=false}:{children:React.ReactNode;arrows?:boolean;autoplay?:boolean}){
 const track=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0);
 const [paused,setPaused]=useState(false);
 const interacting=useRef(false);
 const hovering=useRef(false);
 const focused=useRef(false);
 const resumeAfter=useRef(0);
 const cards=Children.toArray(children).filter(isValidElement);
 const goTo=useCallback((index:number)=>{
  const element=track.current;
  if(!element)return;
  const slide=element.firstElementChild as HTMLElement|null;
  if(!slide)return;
  const max=element.scrollWidth-element.clientWidth;
  const position=index<0?max:index*slide.getBoundingClientRect().width;
  element.scrollTo({left:position>max+1?0:position,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 },[]);
 useEffect(()=>{
  if(!autoplay)return;
  const element=track.current;
  if(!element)return;
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible=true;
  const observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting ?? false;},{threshold:0.25});
  observer.observe(element);
  const timer=window.setInterval(()=>{
   if(paused || motion.matches || !visible || document.hidden || interacting.current || hovering.current || focused.current || Date.now()<resumeAfter.current)return;
   const width=element.firstElementChild?.getBoundingClientRect().width;
   if(!width)return;
   const atEnd=element.scrollLeft+element.clientWidth>=element.scrollWidth-2;
   goTo(atEnd?0:Math.round(element.scrollLeft/width)+1);
  },4500);
  return ()=>{window.clearInterval(timer);observer.disconnect();};
 },[autoplay,paused,goTo]);
 function deferRotation(){resumeAfter.current=Date.now()+9000;}
 return <div className="rental-carousel" role="region" aria-label="Rental cars" aria-roledescription="carousel"
 onPointerEnter={event=>{if(event.pointerType==="mouse")hovering.current=true;}}
 onPointerLeave={()=>{hovering.current=false;interacting.current=false;}}
 onPointerDown={()=>{interacting.current=true;deferRotation();}}
 onPointerUp={()=>{interacting.current=false;deferRotation();}}
 onPointerCancel={()=>{interacting.current=false;deferRotation();}}
 onFocus={()=>{focused.current=true;}}
 onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))focused.current=false;}}
 >
 <div className="rental-track" ref={track} onScroll={()=>{
  const element=track.current;const slide=element?.firstElementChild;
  if(element && slide)setActive(Math.round(element.scrollLeft/slide.getBoundingClientRect().width));
 }}>{cards.map((card,index)=><div className="rental-slide" key={index} role="group" aria-label={`Car ${index+1} of ${cards.length}`}>{card}</div>)}</div>
 {arrows && <><button type="button" aria-label="Previous rental cars" className="arrow-btn prev" onClick={()=>{deferRotation();goTo(active-1);}}><span aria-hidden="true">‹</span></button>
 <button type="button" aria-label="Next rental cars" className="arrow-btn next" onClick={()=>{deferRotation();goTo(active+1);}}><span aria-hidden="true">›</span></button></>}
 <div className="rental-dots" aria-label="Choose rental car">{cards.map((_,index)=><button type="button" key={index} aria-label={`Show rental car ${index+1}`} aria-current={active===index?"true":undefined} onClick={()=>{deferRotation();goTo(index);}}><span/></button>)}</div>
 {autoplay && <button type="button" className="carousel-rotation-toggle" aria-label={paused?"Resume automatic car rotation":"Pause automatic car rotation"} aria-pressed={paused} onClick={()=>setPaused(value=>!value)}>{paused?"Play":"Pause"}</button>}
 </div>;
}

