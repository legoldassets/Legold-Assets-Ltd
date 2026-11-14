import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { investmentPackages, whatsappLink } from "@/lib/legold-content";

export function PackageCards() {
  return (
    <div className="package-grid">
      {investmentPackages.map((item, index) => (
        <article key={item.name} className={`package-card${index === 1 ? " package-card-featured" : ""}`}>
          <div className="package-card-top">
            <span className="package-number">0{index + 1}</span>
            {index === 1 && <span className="package-label">Premium option</span>}
          </div>
          <h3>{item.name}</h3>
          <p className="package-intro">A property-backed investment opportunity.</p>
          <div className="package-roi"><strong>{item.roi}</strong><span>ROI</span></div>
          <dl className="package-details">
            <div><dt>Duration</dt><dd>{item.duration}</dd></div>
            <div><dt>Distribution</dt><dd>{item.payout}</dd></div>
          </dl>
          <div className="package-security"><Check aria-hidden="true" /><span>Land-property collateral equivalent to the investment amount</span></div>
          <Button asChild variant={index === 1 ? "default" : "outline"} className={index === 1 ? "button-primary package-action" : "package-action"}>
            <a href={whatsappLink(`Hello Legold Assets, I would like to enquire about the ${item.name} investment package.`)} target="_blank" rel="noreferrer">
              Enquire about {item.name} <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </article>
      ))}
    </div>
  );
}