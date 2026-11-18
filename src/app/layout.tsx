import MobileBookingBar from "@/components/layout/MobileBookingBar";
/* eslint-disable @next/next/no-page-custom-font -- Preserve the existing external font stylesheet in the shared App Router shell. */
import {primary} from "@/lib/site";
import type { Metadata } from "next";
import "../index.css";
import "../professional.css";
import Navbar from "@/components/layout/Navbar";
import MobileNavBar from "@/components/layout/MobileNavBar";
import Footer from "@/components/layout/Footer";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import {siteOrigin} from "@/lib/seo";
export const metadata: Metadata = {metadataBase:new URL(primary), verification:{google:"zQPAuid2HHgwYAUPVBlMxq_awwpajXIWess8xDTd0yU"}, icons:{icon:"/favicon.ico", apple:"/apple-touch-icon.png"}, manifest:"/manifest.webmanifest"};
export default async function RootLayout({children}: {children: React.ReactNode}) {
 const origin = await siteOrigin();
 return <html lang="en" data-theme="light" style={{color:"black",backgroundColor:"white"}}><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,200..1000;1,200..1000&display=swap" /></head><body><LocalBusinessSchema origin={origin}/><Navbar/><MobileNavBar/><div className="line-height"/>{children}<Footer/><MobileBookingBar/></body></html>;
}
