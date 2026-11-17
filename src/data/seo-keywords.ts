import {brand,city} from "@/lib/site";
export const brandKeywords = [`${brand} in ${city}`, `${brand} ${city}`, `${brand} car rentals`, `${brand} cab booking`];
export const localKeywords = [
 ...brandKeywords,
 `${city} car travels`, `car travels in ${city}`, `cars in ${city}`,
 `${city} travels`, `travels in ${city}`, `${brand} ${city}`, `travel agency in ${city}`,
 `car rentals in ${city}`, `${city} car rental with driver`, `car hire ${city}`,
 `cabs in ${city}`, `${city} cab booking`, `${city} taxi service`, `local taxi ${city}`,
 `outstation cabs from ${city}`, `Rajahmundry airport taxi from ${city}`,
 `tour packages from ${city}`, `${city} sightseeing`, `temple tours from ${city}`,
 `Innova Crysta rental ${city}`, `Dzire rental ${city}`, `Ertiga rental ${city}`
];

// Match each page to its actual service intent instead of repeating every term.
const serviceKeywords:Record<string,string[]>={
 "car-rentals-kakinada":[`car rentals in ${city}`,`cars in ${city}`,`car hire ${city}`,`${city} car travels`,`car rental with driver ${city}`,`sedan rental ${city}`,`7 seater car rental ${city}`],
 "local-cabs-kakinada":[`cabs in ${city}`,`local cabs ${city}`,`${city} taxi booking`,`local taxi service ${city}`,`cab hire ${city}`],
 "airport-taxi-kakinada":[`${city} to Rajahmundry Airport cab`,`Rajahmundry Airport pickup ${city}`,`airport transfer from ${city}`,`${city} airport taxi booking`],
 "outstation-cabs-kakinada":[`outstation cabs from ${city}`,`outstation taxi ${city}`,`round trip cab ${city}`,`long distance car rental ${city}`,`multi day car hire ${city}`],
 "self-drive-cars-kakinada":[`self drive cars ${city}`,`self drive car rental ${city}`,`car rental without driver ${city}`,`self drive car hire ${city}`],
 "innova-crysta-rental-kakinada":[`Innova Crysta rental ${city}`,`Innova hire ${city}`,`family car rental ${city}`,`7 seater car hire ${city}`],
 "tempo-traveller-rental-kakinada":[`Tempo Traveller rental ${city}`,`traveller hire ${city}`,`group travel from ${city}`,`family tour vehicle ${city}`],
 "local-sightseeing-kakinada":[`${city} sightseeing cab`,`${city} local sightseeing`,`sightseeing car rental ${city}`,`${city} day trip with driver`]
};
export function keywordsForPage(path:string):string[]{
 if(path==="/") return localKeywords;
 const service=serviceKeywords[path.split("/").at(-1)||""];
 if(service) return [`${brand} ${city}`,...service];
 if(path.startsWith("/tour-packages")) return [`tour packages from ${city}`,`temple tours from ${city}`,`${city} holiday packages`,`pilgrimage tours from ${city}`];
 if(path==="/fleet") return [`rental cars ${city}`,`car rental tariff ${city}`,`Dzire rental ${city}`,`Ertiga rental ${city}`,`Innova Crysta rental ${city}`,`Tempo Traveller rental ${city}`];
 return [`${brand} ${city}`,`${city} travels`,`car rentals in ${city}`,`cabs in ${city}`];
}
export const serviceQuestions:Record<string,{question:string;answer:string}>={
 "car-rentals-kakinada":{question:"Can I hire a sedan or a 7-seater car in Kakinada?",answer:"Yes. Ask about a Dzire for a smaller group or an Ertiga or Innova Crysta for family travel. Confirm the exact seating configuration, luggage capacity and car availability before booking."},
 "local-cabs-kakinada":{question:"Can I book a local cab with multiple stops?",answer:"Yes. Send your pickup point, each stop and the expected waiting time. The team can quote for your planned local journey and explain how extra time or kilometres are charged."},
 "airport-taxi-kakinada":{question:"What details do I need for an airport taxi booking?",answer:"Provide the flight number, travel date, passenger count, luggage details and pickup address. For an arrival pickup, agree the airport meeting point and waiting-charge policy with the team."},
 "outstation-cabs-kakinada":{question:"Can I arrange a round trip or multi-day outstation cab?",answer:"Yes. Share your destinations, intermediate stops and return date. Request a complete quote covering included kilometres, driver allowance, overnight arrangements, tolls and parking."},
 "self-drive-cars-kakinada":{question:"Can I rent a car without a driver in Kakinada?",answer:"Yes. Vamsi Travels offers self-drive car enquiries. Share your dates and preferred car, and confirm licence requirements, deposit, insurance terms, kilometre allowance and fuel policy before collection."},
 "innova-crysta-rental-kakinada":{question:"Is an Innova Crysta suitable for an airport or family trip?",answer:"An Innova Crysta can be considered for family journeys and airport transfers. Tell the team your passenger and bag counts so they can confirm whether the available vehicle has enough seating and luggage space."},
 "tempo-traveller-rental-kakinada":{question:"Can we book a Tempo Traveller for a group temple tour?",answer:"Yes. Share your group size and the temples or destinations you want to visit. Confirm seating, air conditioning, luggage space, driver arrangements and the full itinerary quote."},
 "local-sightseeing-kakinada":{question:"Can I customise a sightseeing trip around Kakinada?",answer:"Yes. Send the places you want to visit, your pickup time and the hours available. Discuss the stop sequence, waiting time, parking and any entry fees before confirming your trip."}
};
