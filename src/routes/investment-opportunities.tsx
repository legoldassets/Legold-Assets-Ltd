import { ArrowRight, ArrowUpRight, Check, FileText, HandCoins, ShieldCheck } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import heroImage from "@/assets/legold-estate-land.jpg";
import { ContactFooter } from "@/components/legold/contact-footer";
import { PackageCards } from "@/components/legold/package-cards";
import { SectionHeading } from "@/components/legold/section-heading";
import { SiteHeader } from "@/components/legold/site-header";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/legold-content";

export const Route = createFileRoute("/investment-opportunities")({
  component: InvestmentPage,
  head: () => ({
    meta: [
      { title: "Investment Opportunities | Legold Assets" },
      { name: "description", content: "Explore Legold Assets Standard and Premium property-backed investment opportunities in Edo State, Nigeria." },
      { property: "og:title", content: "Investment Opportunities | Legold Assets" },
      { property: "og:description", content: "Explore property-backed investment opportunities with Legold Assets." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/investment-opportunities" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/investment-opportunities" }],
  }),
});

const investmentFaqs = [
  {
    question: "What secures an investment?",
    answer: "Each investment is secured by landed-property collateral equivalent to the investment amount, as supplied by Legold Assets. The collateral description, valuation, documentation and enforcement terms should be confirmed in the written agreement before you commit.",
  },
  {
    question: "How are the Standard and Premium packages different?",
    answer: "Standard ROI is distributed monthly throughout the investment period. Premium ROI is paid at the end of the investment period. Both packages have a stated duration of 1–3 years.",
  },
  {
    question: "Are the stated ROI ranges guaranteed or annual?",
    answer: "No guarantee or annual basis is stated here. The displayed ranges are supplied package terms, not a promise of performance. Actual terms, risks and timing must be confirmed in a written agreement.",
  },
  {
    question: "What should I review before investing?",
    answer: "Request and review the written agreement, collateral and land documentation, investment amount, ROI calculation, distribution dates, duration, fees, risks and any exit or default provisions. Seek independent legal or financial advice if needed.",
  },
  {
    question: "How do I learn about availability?",
    answer: "Send an enquiry to the Legold Assets team to discuss current package availability and the applicable written terms. Availability is not confirmed by this page.",
  },
];

function InvestmentPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="inner-hero investment-hero">
          <img src={heroImage} alt="Illustrative Nigerian land and residential landscape" width={1200} height={800} fetchPriority="high" />
          <div className="inner-hero-shade" />
          <div className="container inner-hero-content">
            <span className="hero-kicker"><span /> Legold Assets · Investment</span>
            <h1>Property-backed investment opportunities.</h1>
            <p>Explore structured opportunities supported by landed-property collateral. Review the terms, understand the risks and decide with care.</p>
            <Button asChild size="lg" className="button-yellow"><a href="#packages">View investment packages <ArrowUpRight aria-hidden="true" /></a></Button>
            <span className="hero-image-note">Illustrative imagery · Not an investment asset depiction</span>
          </div>
        </section>

        <section className="investment-proof-section">
          <div className="container investment-proof-grid">
            <div className="proof-lead"><strong>50<span>+</span></strong><span>investors</span></div>
            <div className="proof-copy"><span className="eyebrow">A considered approach</span><h2>Clarity around the terms matters.</h2><p>Legold Assets reports 50+ investors and an on-schedule payment track record. Enquire for the details and supporting documentation that apply to your investment.</p></div>
            <div className="proof-note"><Check aria-hidden="true" /><span>On-schedule payment track record, as supplied by Legold Assets.</span></div>
          </div>
        </section>

        <section className="section-padding security-section">
          <div className="container security-grid">
            <div className="security-intro"><span className="eyebrow">Investment security</span><h2>Collateral you can review before you commit.</h2><p>Every investment is secured by landed-property collateral equivalent to the investment amount, as supplied by Legold Assets. The agreement should identify the collateral and explain the terms clearly.</p><div className="security-checks"><p><ShieldCheck aria-hidden="true" /><span>Request the collateral details and land documentation.</span></p><p><FileText aria-hidden="true" /><span>Review the written agreement, conditions and risks.</span></p><p><HandCoins aria-hidden="true" /><span>Confirm the amount, ROI calculation and payment dates.</span></p></div></div>
            <aside className="security-caution"><span className="caution-mark">!</span><h3>Read the agreement carefully.</h3><p>Collateral does not remove investment risk. Independently review the property documents, valuation, rights and enforceability. Consider independent legal and financial advice before making a decision.</p></aside>
          </div>
        </section>

        <section className="section-padding package-section" id="packages">
          <div className="container">
            <SectionHeading eyebrow="Investment packages" title="Two ways to participate." description="Compare the stated package terms, then ask the team for current availability and the written agreement." />
            <PackageCards />
            <p className="pricing-note">ROI ranges are supplied package terms. They are not described as guaranteed or annual. Actual terms, risks, collateral documents and conditions are governed by the written agreement.</p>
          </div>
        </section>

        <section className="investment-process-section section-padding">
          <div className="container">
            <SectionHeading eyebrow="The process" title="Make an informed decision, step by step." description="The exact process and requirements must be confirmed with Legold Assets in writing." />
            <div className="process-grid">
              <article><span>01</span><ArrowRight aria-hidden="true" /><h3>Start a conversation</h3><p>Share your questions and the package you would like to understand.</p></article>
              <article><span>02</span><ArrowRight aria-hidden="true" /><h3>Review the terms</h3><p>Request the agreement, ROI calculation, dates, collateral details and documentation.</p></article>
              <article><span>03</span><ArrowRight aria-hidden="true" /><h3>Complete due diligence</h3><p>Check the property records, legal rights, risks and agreement conditions.</p></article>
              <article><span>04</span><HandCoins aria-hidden="true" /><h3>Decide with clarity</h3><p>Proceed only when the written terms are clear and meet your requirements.</p></article>
            </div>
          </div>
        </section>

        <section className="section-padding faq-section">
          <div className="container faq-grid">
            <div><span className="eyebrow">Questions & answers</span><h2>Before you invest.</h2><p>For anything not covered here, request current information and written terms from Legold Assets.</p><Button asChild variant="outline" className="button-outline-blue"><a href={whatsappLink("Hello Legold Assets, I have questions about your investment opportunities.")} target="_blank" rel="noreferrer">Ask an investment question <ArrowUpRight aria-hidden="true" /></a></Button></div>
            <div className="faq-list">{investmentFaqs.map((faq, index) => <details className="faq-item" key={faq.question} open={index === 0}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
          </div>
        </section>

        <section className="investment-cta-band"><div className="container investment-cta-content"><div><span className="eyebrow eyebrow-light">Investment enquiries</span><h2>Ask for the details behind the numbers.</h2><p>Speak with Legold Assets about current availability, collateral documentation and written terms.</p></div><Button asChild size="lg" className="button-yellow"><a href={whatsappLink("Hello Legold Assets, I would like to discuss an investment opportunity. Please share current availability, collateral details and the written terms.")} target="_blank" rel="noreferrer">Enquire about investing <ArrowUpRight aria-hidden="true" /></a></Button></div></section>

        <p className="container page-risk-disclaimer">Investment involves risk, including possible loss or delay. ROI ranges and payment history are supplied information, not guarantees or regulatory approvals. No annual return basis is stated. Confirm all terms and conditions in a signed written agreement and seek independent advice before investing.</p>
      </main>
      <ContactFooter />
    </>
  );
}