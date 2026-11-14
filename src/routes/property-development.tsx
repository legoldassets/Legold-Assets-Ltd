import { ArrowRight, ArrowUpRight, ClipboardCheck, HardHat, Ruler, ShieldCheck } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import developmentImage from "@/assets/legold-development.jpg";
import homesImage from "@/assets/legold-estate-homes.jpg";
import { ContactFooter } from "@/components/legold/contact-footer";
import { SectionHeading } from "@/components/legold/section-heading";
import { SiteHeader } from "@/components/legold/site-header";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/legold-content";

export const Route = createFileRoute("/property-development")({
  component: DevelopmentPage,
  head: () => ({
    meta: [
      { title: "Property Development | Legold Assets" },
      { name: "description", content: "Explore full development management, construction management and project management services from Legold Assets." },
      { property: "og:title", content: "Property Development | Legold Assets" },
      { property: "og:description", content: "Professional project coordination and property development services from Legold Assets." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/property-development" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/property-development" }],
  }),
});

const services = [
  {
    title: "Full Development Management",
    description: "End-to-end planning, professional coordination, budgeting, procurement, construction supervision and handover.",
    icon: Ruler,
    number: "01",
  },
  {
    title: "Construction Management",
    description: "Managing construction based on your existing designs, approvals and funding.",
    icon: HardHat,
    number: "02",
  },
  {
    title: "Project Management",
    description: "Coordinating professionals, contractors, timelines, costs and quality on your behalf.",
    icon: ClipboardCheck,
    number: "03",
  },
];

const deliveryStages = [
  { title: "Understand your brief", text: "Discuss the project goals, site, requirements and priorities." },
  { title: "Plan the delivery", text: "Agree scope, responsibilities, budget and an appropriate project plan." },
  { title: "Coordinate the work", text: "Manage the agreed professionals, contractors, procurement and site progress." },
  { title: "Review & hand over", text: "Check agreed quality and close out the project for handover." },
];

function DevelopmentPage() {
  const enquiry = whatsappLink("Hello Legold Assets, I would like to request a property development consultation. Please contact me to discuss my project.");

  return (
    <>
      <SiteHeader />
      <main>
        <section className="inner-hero development-hero">
          <img src={developmentImage} alt="Illustrative residential construction in progress" width={1200} height={800} fetchPriority="high" />
          <div className="inner-hero-shade" />
          <div className="container inner-hero-content">
            <span className="hero-kicker"><span /> Legold Assets · Development</span>
            <h1>Projects delivered with clarity and care.</h1>
            <p>Professional property development and project delivery support—coordinated around your brief, budget and objectives.</p>
            <Button asChild size="lg" className="button-yellow"><a href={enquiry} target="_blank" rel="noreferrer">Request a consultation <ArrowUpRight aria-hidden="true" /></a></Button>
            <span className="hero-image-note">Illustrative imagery · Not a Legold Assets project</span>
          </div>
        </section>

        <section className="development-intro section-padding"><div className="container development-intro-grid"><div><span className="eyebrow">Development services</span><h2>One accountable partner for the work ahead.</h2></div><p>From early planning through construction and handover, Legold Assets can coordinate the people, process and decisions that move a property project forward. The scope is shaped to each client’s brief and agreed in writing.</p></div></section>

        <section className="services-section section-padding">
          <div className="container"><SectionHeading eyebrow="What we do" title="The right level of support for your project." description="Choose comprehensive oversight or focused management for the work already underway." />
            <div className="development-services-grid">{services.map((service) => { const Icon = service.icon; return <article className="development-service-card" key={service.title}><div className="service-card-top"><span>{service.number} / SERVICE</span><Icon aria-hidden="true" /></div><h3>{service.title}</h3><p>{service.description}</p><a href={whatsappLink(`Hello Legold Assets, I would like to enquire about ${service.title}.`)} target="_blank" rel="noreferrer">Discuss this service <ArrowUpRight aria-hidden="true" /></a></article>; })}</div>
          </div>
        </section>

        <section className="development-benefits-section"><div className="container development-benefits-grid"><div><span className="eyebrow eyebrow-light">Why work with Legold?</span><h2>Bring structure to every stage.</h2><p>A clear point of coordination can help you keep project priorities visible from planning through handover.</p></div><div className="benefits-list"><p><ShieldCheck aria-hidden="true" /><span><strong>Coordinated delivery</strong>Professionals and contractors aligned around the agreed brief.</span></p><p><ShieldCheck aria-hidden="true" /><span><strong>Visible project decisions</strong>Budget, procurement and timeline considerations kept in view.</span></p><p><ShieldCheck aria-hidden="true" /><span><strong>Quality oversight</strong>Construction supervision against the scope and expectations agreed for the project.</span></p></div></div></section>

        <section className="process-section section-padding"><div className="container"><SectionHeading eyebrow="Our approach" title="A clear process, from brief to handover." description="The exact scope, deliverables and responsibilities are agreed for each project." /><div className="development-process-grid">{deliveryStages.map((stage, index) => <article key={stage.title}><span className="process-count">0{index + 1}</span>{index < deliveryStages.length - 1 && <ArrowRight className="process-arrow" aria-hidden="true" />}<h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div></div></section>

        <section className="portfolio-section section-padding"><div className="container"><div className="section-heading-row"><SectionHeading eyebrow="Project portfolio" title="A gallery of work in progress." description="Portfolio photographs and project details will be added when actual Legold Assets projects are supplied." /><span className="portfolio-placeholder-label">Portfolio images not yet supplied</span></div><div className="portfolio-grid"><figure className="portfolio-figure"><img src={developmentImage} alt="Illustrative residential construction project, not a Legold Assets project" width={1200} height={800} loading="lazy" /><figcaption><span>Illustrative construction image</span><strong>Project portfolio placeholder</strong></figcaption></figure><figure className="portfolio-figure"><img src={homesImage} alt="Illustrative residential neighborhood, not a Legold Assets project" width={1200} height={800} loading="lazy" /><figcaption><span>Illustrative residential image</span><strong>Project portfolio placeholder</strong></figcaption></figure></div></div></section>

        <section className="consultation-section"><div className="container consultation-grid"><div><span className="eyebrow eyebrow-light">Request a development consultation</span><h2>Let’s talk about your project.</h2><p>Share your brief and the kind of support you need. Legold Assets can help you explore the next steps.</p></div><Button asChild size="lg" className="button-yellow"><a href={enquiry} target="_blank" rel="noreferrer">Request a development consultation <ArrowUpRight aria-hidden="true" /></a></Button></div></section>
      </main>
      <ContactFooter />
    </>
  );
}