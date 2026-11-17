import Image from "next/image";
import Link from "next/link";
export default function Message(){return <div className="message"><Image priority unoptimized width={600} height={400} src="/assets/images/message.jpg" alt="Vamsi Travels car rental and cab service in Kakinada"/><div className="info">
 <p className="travel-eyebrow">Vamsi Travels · Kakinada</p>
 <h1 className="text-3xl font-bold">Car Rentals &amp; Cabs in Kakinada</h1>
 <p>Book a car with a driver for local travel, Rajahmundry Airport transfers, outstation trips and temple tours. Share your route and travel date for availability and a clear quote.</p>
 <div className="lead-actions"><a className="lead-call" href="tel:+918143413999">Call 8143413999</a><a className="lead-whatsapp" href="https://wa.me/918143413999?text=Hi%2C%20I%20need%20a%20cab%20from%20Kakinada.%20Please%20help%20with%20availability%20and%20a%20quote.">Get a WhatsApp quote</a></div>
 <Link href="/services">Explore cab &amp; car rental services →</Link>
 </div></div>}
