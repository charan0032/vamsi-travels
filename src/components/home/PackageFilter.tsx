"use client";
import {useState} from "react";
export default function PackageFilter({items}:{items:{category:number;card:React.ReactNode}[]}) {
 const [category,setCategory]=useState(0);
 return <>      <div className="journey-buttons">
        <ul>
          <li onClick={()=>setCategory(0)} style={{background:category==0?"orangered":""}}>See All</li>
          <li onClick={()=>setCategory(1)} style={{background:category==1?"orangered":""}}>Temples</li>
          <li onClick={()=>setCategory(2)} style={{background:category==2?"orangered":""}}>Droping</li>
          <li onClick={()=>setCategory(3)} style={{background:category==3?"orangered":""}}>Tourist Place</li>
          <li onClick={()=>setCategory(0)} style={{background:category==4?"orangered":""}}>Custom Plan</li>
        </ul>
      </div>
    
<div className="popularJourney-cards">{items.map((item,index)=><div key={index} hidden={category!==0 && item.category!==category}>{item.card}</div>)}</div></>;
}
