"use client";
import {useEffect,useRef} from "react";
export default function HeroBannerScroller({children}:{children:React.ReactNode}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const element=ref.current;
  if(!element)return;
  let previous:{x:number;y:number}|null=null;
  function start(event:TouchEvent){
   const touch=event.touches[0];
   previous=event.touches.length===1?{x:touch.clientX,y:touch.clientY}:null;
  }
  function move(event:TouchEvent){
   if(!previous || event.touches.length!==1 || !element)return;
   const touch=event.touches[0];
   const delta=previous.y-touch.clientY;
   const horizontal=Math.abs(previous.x-touch.clientX);
   previous={x:touch.clientX,y:touch.clientY};
   if(horizontal>Math.abs(delta))return;
   const atBottom=element.scrollTop+element.clientHeight>=element.scrollHeight-2;
   const atTop=element.scrollTop<=1;
   // Continue the same swipe on the document when the banners reach an edge.
   if(((delta>0 && atBottom)||(delta<0 && atTop)) && event.cancelable){
    event.preventDefault();
    window.scrollBy({top:delta,behavior:"instant"});
   }
  }
  function end(){previous=null;}
  element.addEventListener("touchstart",start,{passive:true});
  element.addEventListener("touchmove",move,{passive:false});
  element.addEventListener("touchend",end);
  element.addEventListener("touchcancel",end);
  return ()=>{
   element.removeEventListener("touchstart",start);
   element.removeEventListener("touchmove",move);
   element.removeEventListener("touchend",end);
   element.removeEventListener("touchcancel",end);
  };
 },[]);
 return <div ref={ref} className="hero-banner-scroller carousel carousel-vertical rounded-box h-80 w-160 max-md:h-45 max-md:w-90" role="region" aria-label="Vamsi Travels offers" tabIndex={0}>{children}</div>;
}
