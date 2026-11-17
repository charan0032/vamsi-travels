import {brand, city} from "@/lib/site";
export default function LocalBusinessSchema({origin}: {origin: string}) {
  const schema = {"@context":"https://schema.org", "@graph":[
    {"@type":"TravelAgency", "@id":`${origin}/#business`, name:brand, url:origin,
      image:`${origin}/assets/images/logo.png`, telephone:"+91-8143413999", email:"contact@vamsitravelskakinada.com",
      address:{"@type":"PostalAddress", addressLocality:city, addressRegion:"Andhra Pradesh", addressCountry:"IN"},
      areaServed:[city,"Rajahmundry Airport","Samarlakota","Pithapuram","Annavaram","East Godavari"],
      makesOffer:["Local Cab Rentals","Airport Transfers","Outstation Cabs","Tour Packages"].map(name => ({"@type":"Offer", itemOffered:{"@type":"Service", name}}))},
    {"@type":"TaxiService", "@id":`${origin}/#taxi`, name:`${brand} Taxi Service`, provider:{"@id":`${origin}/#business`}, areaServed:city, url:origin}
  ]};
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />;
}
