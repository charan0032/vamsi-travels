import {serviceQuestions} from "@/data/seo-keywords";
import type {SeoRoute} from "@/data/seo-routes";
import {serviceContent,packageStops} from "@/data/travel-content";
export default function TravelDetails({route}:{route:SeoRoute}) {
 const content=serviceContent[route.slug || ""];
 const question=serviceQuestions[route.slug || ""];
 const stops=packageStops[route.slug || ""] || [];
 return <section><h2 className="text-2xl font-bold">{content?.heading || "Plan your tour from Kakinada"}</h2>
 {content ? content.paragraphs.map(p=><p key={p}>{p}</p>) : <><p>Discuss {stops.join(", ")} as part of your {route.title.toLowerCase()}. Choose the starting date, group size and return plan with our booking team before confirming your journey.</p><p>Temple timings, entry arrangements and the time available at each stop can affect your itinerary. Confirm these separately; a cab enquiry does not reserve darshan, accommodation or attraction tickets.</p></>}
 <h3 className="text-xl font-bold">{content ? "Before confirming your booking" : "Confirm your package inclusions"}</h3>
 <ul>{(content?.checklist || ["Agree the pickup address in Kakinada and the complete stop list.","Confirm whether the trip needs an overnight stay and who arranges it.","Request an itemised quote for the car, driver, tolls, parking and any entry fees."]).map(item=><li key={item}>{item}</li>)}</ul>
 {question && <article><h3 className="text-xl font-bold">{question.question}</h3><p>{question.answer}</p></article>}
 </section>;
}
