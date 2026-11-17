import OfferCard from "./OfferCard";
import PackageFilter from "./PackageFilter";
import {homePackages} from "@/data/seo-routes";
export default function PopularJourney(){return <div className="popularJourney" id="packages">      <div className="popularJourney-header">
        <h2 className="text-3xl font-bold">Popular Journey</h2>
        <p>
          Discover our most sought-after travel routes, designed for comfort and
          delight. From sacred pilgrimages to breathtaking escapes, every trip
          is a story worth telling. Travel in style, arrive refreshed, and make
          memories that last a lifetime
        </p>
      </div>
<PackageFilter items={homePackages.map(item=>({category:item.category,card:<OfferCard {...item}/>}))}/></div>;}
