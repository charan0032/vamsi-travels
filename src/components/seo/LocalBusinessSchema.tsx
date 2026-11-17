import {brand, city} from "@/lib/site";
export default function LocalBusinessSchema({origin}: {origin: string}) {
  const schema = {"@context":"https://schema.org", "@graph":[
    {"@type":"WebSite","@id":`${origin}/#website`,url:origin,name:brand,alternateName:`${brand} ${city}`,publisher:{"@id":`${origin}/#business`},inLanguage:"en-IN"},
    {"@type":"TravelAgency", "@id":`${origin}/#business`, name:brand, alternateName:`${brand} ${city}`, url:origin,
      logo:`${origin}/assets/images/logo.png`, description:`${brand} in ${city} provides car rentals, self-drive cars, local cabs, airport transfers, outstation travel and tour packages.`,
      contactPoint:[{"@type":"ContactPoint",telephone:"+91-8143413999",contactType:"reservations"},{"@type":"ContactPoint",telephone:"+91-9966238008",contactType:"reservations"}],
      image:`${origin}/assets/images/logo.png`, telephone:"+91-8143413999", email:"contact@vamsitravelskakinada.com",
      address:{"@type":"PostalAddress", addressLocality:city, addressRegion:"Andhra Pradesh", addressCountry:"IN"},
      areaServed:[city,"Rajahmundry Airport","Samarlakota","Pithapuram","Annavaram","East Godavari"],
      makesOffer:["Local Cab Rentals","Self Drive Car Rentals","Airport Transfers","Outstation Cabs","Tempo Traveller Rentals","Tour Packages"].map(name => ({"@type":"Offer", itemOffered:{"@type":"Service", name}}))},
    {"@type":"TaxiService", "@id":`${origin}/#taxi`, name:`${brand} Taxi Service`, provider:{"@id":`${origin}/#business`}, areaServed:city, url:origin}
  ]};
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />;
}
