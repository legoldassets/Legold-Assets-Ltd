import { ArrowUpRight, MapPin } from "lucide-react";
import landPhoto from "@/assets/legold-estate-land.jpg";
import homesPhoto from "@/assets/legold-estate-homes.jpg";
import { Button } from "@/components/ui/button";
import { estates, formatNaira, whatsappLink } from "@/lib/legold-content";

export function EstateCards() {
  return (
    <div className="estate-grid">
      {estates.map((estate, index) => {
        const message = `Hello Legold Assets, I am interested in ${estate.name} at ${estate.location}. Please share current availability and details.`;
        return (
          <article key={estate.name} className="estate-card">
            <div className="estate-photo-wrap">
              <img
                src={estate.image === "homes" ? homesPhoto : landPhoto}
                alt="Illustrative Nigerian residential property imagery"
                width={1200}
                height={800}
                loading="lazy"
              />
              <span className="estate-index">0{index + 1}</span>
              <span className="estate-brand-tag">Golden Gate City</span>
            </div>
            <div className="estate-card-content">
              <span className="estate-location"><MapPin aria-hidden="true" /> {estate.location}</span>
              <h3>{estate.name}</h3>
              <div className="estate-pricing-head"><span>Plot size</span><span>Pre-launch</span><span>Regular</span></div>
              {estate.prices.map((price) => (
                <div className="estate-price-row" key={price.plotSize}>
                  <span>{price.plotSize}</span>
                  <strong>{formatNaira(price.preLaunch)}</strong>
                  <span className="regular-price">{formatNaira(price.regular)}</span>
                </div>
              ))}
              <div className="estate-availability"><span className="availability-dot" /> Availability to be confirmed</div>
              <Button asChild variant="outline" className="estate-enquire">
                <a href={whatsappLink(message)} target="_blank" rel="noreferrer">
                  Enquire about this estate <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </article>
        );
      })}
    </div>
  );
}