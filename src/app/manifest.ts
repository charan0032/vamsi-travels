import type {MetadataRoute} from "next";
import {brand,city} from "@/lib/site";
export default function manifest():MetadataRoute.Manifest {return {name:`${brand} ${city}`,short_name:brand,start_url:"/",display:"standalone",background_color:"#ffffff",theme_color:"#ff4500",icons:[{src:"/android-chrome-192x192.png",sizes:"192x192",type:"image/png"},{src:"/android-chrome-512x512.png",sizes:"512x512",type:"image/png"}]};}
