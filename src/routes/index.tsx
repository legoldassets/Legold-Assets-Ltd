import { ArrowDown, ArrowUpRight, BadgeCheck, Building2, Check, Handshake, ShieldCheck, Sprout } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";
import heroImage from "@/assets/legold-hero.jpg";
import developmentImage from "@/assets/legold-development.jpg";
import { ContactFooter } from "@/components/legold/contact-footer";
import { EstateCards } from "@/components/legold/estate-cards";
import { PackageCards } from "@/components/legold/package-cards";
import { SectionHeading } from "@/components/legold/section-heading";
import { SiteHeader } from "@/components/legold/site-header";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/legold-content";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Legold Assets | Real Estate in Edo State, Nigeria" },
      { name: "description", content: "Explore land, property-backed investment opportunities and development services with Legold Assets in Edo State, Nigeria." },
      { property: "og:title", content: "Legold Assets | Real Estate in Edo State, Nigeria" },
      { property: "og:description", content: "Explore land, property-backed investment opportunities and development services with Legold Assets in Edo State, Nigeria." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="home-hero">
          <img className="home-hero-image" src={heroImage} alt="Illustrative residential estate in a green Nigerian landscape" width={1920} height={1088} fetchPriority="high" />
          <div className="home-hero-shade" />
          <div className="container home-hero-content">
            <span className="hero-kicker"><span /> Real estate, thoughtfully delivered</span>
            <h1>Land. Investment.<br /><span>Lasting value.</span></h1>
            <p>Thoughtful real estate opportunities and development solutions in Edo State, Nigeria.</p>
            <div className="hero-actions">
              <Button asChild size="lg" className="button-yellow"><a href="#estates">Explore our properties <ArrowUpRight aria-hidden="true" /></a></Button>
              <Button asChild size="lg" variant="outline" className="button-hero-outline"><Link to="/investment-opportunities">Investment opportunities <ArrowUpRight aria-hidden="true" /></Link></Button>
            </div>
            <a className="hero-scroll" href="#achievements"><span>Discover Legold</span><ArrowDown aria-hidden="true" /></a>
          </div>
          <span className="hero-image-note">Illustrative imagery · Not a Legold Assets property</span>
        </section>

        <section className="achievement-section" id="achievements" aria-label="Legold Assets achievements">
          <div className="container achievement-grid">
            <article className="achievement-card achievement-featured"><span className="achievement-icon"><Sprout aria-hidden="true" /></span><strong>1,000<span>+</span></strong><p>People registered for Save for Land</p></article>
            <article className="achievement-card"><span className="achievement-icon"><Building2 aria-hidden="true" /></span><strong>3<span>+</span></strong><p>Estates sold out</p></article>
            <article className="achievement-card"><span className="achievement-icon"><Handshake aria-hidden="true" /></span><strong>50<span>+</span></strong><p>Happy investors</p></article>
          </div>
        </section>

        <section className="section-padding about-section">
          <div className="container about-grid">
            <div className="about-image-frame">
              <img src={developmentImage} alt="Illustrative residential construction project in Nigeria" width={1200} height={800} loading="lazy" />
              <span className="about-image-caption"><span className="caption-mark" /> A considered approach to real estate</span>
              <span className="about-image-note">Illustrative imagery</span>
            </div>
            <div className="about-copy">
              <span className="eyebrow">About Legold Assets</span>
              <h2>Real estate with a clearer path to ownership.</h2>
              <p>Legold Assets brings land acquisition, investment opportunities and development services together—helping people take a considered next step in real estate.</p>
              <p>Our focus is on clear processes, careful coordination and practical solutions shaped around the needs of each client.</p>
              <Button asChild variant="outline" className="button-outline-blue"><a href="#why-legold">Discover more <ArrowUpRight aria-hidden="true" /></a></Button>
              <div className="about-signoff"><span className="signoff-rule" /> Real estate solutions in Edo State</div>
            </div>
          </div>
        </section>

        <section className="trust-section section-padding" id="why-legold">
          <div className="container">
            <SectionHeading eyebrow="Why Legold Assets" title="Confidence, built into the process." description="Clear ownership pathways and support at every step—from your first enquiry to documentation." />
            <div className="trust-grid">
              <article className="trust-item"><span className="trust-icon"><BadgeCheck aria-hidden="true" /></span><div><h3>Registered with CAC</h3><p>Company registration details are available on request.</p></div></article>
              <article className="trust-item"><span className="trust-icon"><ShieldCheck aria-hidden="true" /></span><div><h3>Properties verified by Edo GIS</h3><p>Property verification is part of the information shared with buyers.</p></div></article>
              <article className="trust-item"><span className="trust-icon"><Handshake aria-hidden="true" /></span><div><h3>Community engagement</h3><p>Signed agreements with community leaders at every estate location.</p></div></article>
            </div>
            <div className="protection-band">
              <div><Check aria-hidden="true" /><p><strong>Community obligations</strong><span>Handled by Legold to minimise community-related disputes.</span></p></div>
              <div><Check aria-hidden="true" /><p><strong>Documentation support</strong><span>Requirements are handled through the company’s legal team.</span></p></div>
            </div>
          </div>
        </section>

        <section className="section-padding work-section">
          <div className="container">
            <SectionHeading eyebrow="How to work with us" title="A real estate path for every ambition." description="Choose the approach that makes sense for you." />
            <div className="work-grid">
              <article className="work-card"><span className="work-number">01 / OWNERSHIP</span><span className="work-icon"><Sprout aria-hidden="true" /></span><h3>Save for Land</h3><p>Affordable land acquisition through flexible payment arrangements for lower-income earners.</p><Button asChild variant="link" className="text-link"><a href={whatsappLink("Hello Legold Assets, I would like to learn about Save for Land.")} target="_blank" rel="noreferrer">Ask about Save for Land <ArrowUpRight aria-hidden="true" /></a></Button></article>
              <article className="work-card"><span className="work-number">02 / OWNERSHIP</span><span className="work-icon"><Building2 aria-hidden="true" /></span><h3>Outright Purchase</h3><p>Direct land acquisition with property and pricing information shared before you decide.</p><Button asChild variant="link" className="text-link"><a href="#estates">Explore available estates <ArrowUpRight aria-hidden="true" /></a></Button></article>
              <article className="work-card"><span className="work-number">03 / INVESTMENT</span><span className="work-icon"><ArrowUpRight aria-hidden="true" /></span><h3>Investment</h3><p>Structured, property-backed investment opportunities for considered real estate participation.</p><Button asChild variant="link" className="text-link"><Link to="/investment-opportunities">Explore investments <ArrowUpRight aria-hidden="true" /></Link></Button></article>
            </div>
          </div>
        </section>

        <section className="section-padding estates-section" id="estates">
          <div className="container">
            <div className="section-heading-row"><SectionHeading eyebrow="Golden Gate City" title="Find your place to begin." description="Explore current estate locations and plot pricing. Enquire to confirm availability." /><span className="estates-aside">Edo State, Nigeria<br />Three estate locations</span></div>
            <EstateCards />
            <p className="pricing-note">Pre-launch and regular prices shown as supplied. Availability and terms should be confirmed with Legold Assets. Property images are illustrative and are not photographs of these estates.</p>
          </div>
        </section>

        <section className="investment-preview section-padding">
          <div className="container investment-preview-grid">
            <div className="investment-copy"><span className="eyebrow eyebrow-light">Property-backed opportunities</span><h2>Make your next move with purpose.</h2><p>Explore investment opportunities secured by landed-property collateral equivalent to the investment amount.</p><div className="investor-proof"><strong>50<span>+</span></strong><span>investors<br />invested with Legold</span><span className="investor-divider" /><span className="investor-note">On-schedule payment track record, as supplied by Legold Assets.</span></div><Button asChild size="lg" className="button-yellow"><Link to="/investment-opportunities">Explore investment opportunities <ArrowUpRight aria-hidden="true" /></Link></Button></div>
            <div className="investment-preview-cards"><PackageCards /></div>
          </div>
          <p className="container investment-disclaimer">Investment terms and outcomes are subject to a written agreement. ROI is not described as guaranteed or annual. Investment carries risk; review all terms before committing.</p>
        </section>

        <section className="development-preview section-padding">
          <div className="container development-preview-grid">
            <div className="development-preview-image"><img src={developmentImage} alt="Illustrative residential construction in progress" width={1200} height={800} loading="lazy" /><span>Illustrative imagery · Not a Legold Assets project</span></div>
            <div className="development-preview-copy"><span className="eyebrow">Development & project delivery</span><h2>From a clear plan to a well-managed handover.</h2><p>Professional coordination for residential and real estate projects—planned around your brief, budget and delivery goals.</p><Button asChild size="lg" className="button-primary"><Link to="/property-development">Explore property development <ArrowUpRight aria-hidden="true" /></Link></Button></div>
          </div>
        </section>

        <section className="testimonial-section section-padding">
          <div className="container testimonial-grid"><div><span className="eyebrow">Client experiences</span><h2>Built on trust, one relationship at a time.</h2></div><blockquote><span className="quote-mark">“</span><p>Customer testimonial placeholder. Actual customer words will be added when supplied.</p><footer>— Customer name to be provided</footer><span className="testimonial-placeholder">Placeholder · Not an actual testimonial</span></blockquote></div>
        </section>
      </main>
      <ContactFooter />
    </>
  );
}