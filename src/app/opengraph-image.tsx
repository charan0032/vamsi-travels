import {ImageResponse} from "next/og";
import {brand,city} from "@/lib/site";
export const alt="Vamsi Travels — Kakinada cab, car rental and tour packages";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function Image(){return new ImageResponse(<div style={{display:"flex",flexDirection:"column",justifyContent:"center",width:"100%",height:"100%",padding:80,background:"#fff0e6",color:"#171717",fontFamily:"sans-serif",borderBottom:"20px solid #ff4500"}}><div style={{display:"flex",fontSize:34,color:"#c93600",marginBottom:32}}>{brand}</div><div style={{display:"flex",fontSize:76,fontWeight:700}}>{city} Travels</div><div style={{display:"flex",fontSize:34,marginTop:28}}>Cabs • Car Rentals • Tour Packages</div><div style={{display:"flex",fontSize:28,marginTop:48}}>8143413999 | 9966238008</div></div>,size)}
