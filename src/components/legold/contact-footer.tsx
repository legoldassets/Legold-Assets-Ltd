import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { contactDetails, whatsappLink } from "@/lib/legold-content";
import logoAsset from "@/assets/legold-logo-white.png.asset.json";

export function ContactFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-contact-band">
        <div className="container footer-contact-grid">
          <div>
            <span className="eyebrow eyebrow-light">Start a conversation</span>
            <h2>Let’s find the right way forward.</h2>
            <p>Tell us what you have in mind. Our team is ready to help you explore your next step.</p>
          </div>
          <Button asChild size="lg" variant="secondary" className="button-yellow">
            <a href={whatsappLink("Hello Legold Assets, I would like to speak with your team.")} target="_blank" rel="noreferrer">
              Contact us on WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
      <div className="footer-main">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link to="/" className="wordmark wordmark-footer" aria-label="Legold Assets home">
              <img className="wordmark-image" src={logoAsset.url} alt="Legold Assets logo" width={1280} height={1086} />
            </Link>
            <p>Real estate opportunities and development solutions in Edo State, Nigeria.</p>
            <span className="image-disclaimer">Illustrative imagery. Not photographs of Legold Assets properties.</span>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <a href="/#estates">Our estates</a>
            <Link to="/investment-opportunities">Investment opportunities</Link>
            <Link to="/property-development">Property development</Link>
          </div>
          <div className="footer-column footer-contact-details">
            <h3>Contact</h3>
            <p><Phone aria-hidden="true" /> {contactDetails.phone}</p>
            <a href={whatsappLink("Hello Legold Assets, please share your WhatsApp contact details.")} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> WhatsApp: message our team</a>
            <p><Mail aria-hidden="true" /> {contactDetails.email}</p>
            <p><MapPin aria-hidden="true" /> {contactDetails.address}</p>
          </div>
          <div className="footer-column">
            <h3>Social</h3>
            <p>{contactDetails.instagram}</p>
            <p>{contactDetails.facebook}</p>
            <p>{contactDetails.linkedin}</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Legold Assets. All rights reserved.</span>
          <a href={whatsappLink("Hello Legold Assets, please share your contact information.")} target="_blank" rel="noreferrer">
            WhatsApp <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}