import Link from "next/link";
import ContactForm from "../../components/ContactForm";
export const metadata = { title: "Contact", description: "Harsa Reka Niaga — Trusted Sourcing & Trade Partner" };

export default function ContactPage() {
  return (
    <>
      <main className="pg-contact">
        <header className="pagehero">
          <nav className="topbar">
            <div className="wrap nav-in">
              <div className="nav-left">
                <Link className="brand" href="/"> <span className="monogram"><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></span> <span className="brand-name">HARSA REKA NIAGA<small>SOURCING & TRADE</small></span> </Link>
                <button className="nav-drop">Explore <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></button>
              </div>
              <div className="nav-center"> <Link href="/">Home</Link> <Link href="/about">About Us</Link> <Link href="/solutions">Our Solutions</Link> <Link href="/products">Products</Link> <Link href="/documentation">Documentation</Link> </div>
              <div className="nav-right">
                <Link className="partner" href="/contact">Partner with us</Link>
                <button className="icon-btn" aria-label="Language"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" /></svg></button>
                <div className="pill">
                  <button className="icon-btn" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></button>
                  <span className="divider" />
                  <button className="icon-btn" aria-label="Account"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2" /><path d="M5 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5" /></svg></button>
                </div>
              </div>
            </div>
          </nav>
          <div className="wrap">
            <div className="kicker">Let's Connect</div>
            <h1>Start a Business<br /><em>Conversation.</em></h1>
            <p>Tell us about your sourcing requirement, product offering, or potential trade collaboration.</p>
          </div>
        </header>
        <section className="section white">
          <div className="wrap about-grid">
            <div className="about-copy">
              <div className="kicker">Business Inquiries</div>
              <h2>How Can We Help?</h2>
              <p>Share the product, specification, volume, destination, and preferred delivery terms. Our team can review the requirement and explore possible sourcing connections.</p>
              <div className="contact-info">
                <div> <strong>Contact</strong> <Link href="/inquiry">Send an inquiry via the form</Link> </div>
                <div> <strong>Location</strong> <span>Indonesia</span> </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap footgrid">
          <div>
            <Link className="brand" href="/"> <span className="monogram"><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></span> <span className="brand-name">HARSA REKA NIAGA<small>SOURCING & TRADE</small></span> </Link>
            <p>Connecting business needs with relevant supply sources and trade opportunities through transparent coordination and value-driven partnerships.</p>
          </div>
          <div>
            <h4>EXPLORE</h4>
            <Link href="/about">About Us</Link>
            <Link href="/solutions">Our Solutions</Link>
            <Link href="/products">Products</Link>
            <Link href="/documentation">Documentation</Link>
          </div>
          <div>
            <h4>SOLUTIONS</h4>
            <Link href="/solutions">Sourcing & Procurement</Link>
            <Link href="/solutions">Trade Brokerage</Link>
            <Link href="/solutions">Sales Representation</Link>
            <Link href="/solutions">Trade Coordination</Link>
          </div>
          <div>
            <h4>CONTACT</h4>
            <Link href="/contact">Business Inquiry</Link>
            <span>Indonesia</span>
          </div>
        </div>
        <div className="wrap copyright"> <span>© 2026 Harsa Reka Niaga. All rights reserved.</span> <span>Connecting Needs, Creating Value.</span> </div>
      </footer>
    </>
  );
}
