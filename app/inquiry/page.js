import Link from "next/link";
import InquiryForm from "../../components/InquiryForm";
export const metadata = { title: "Inquiry / RFQ", description: "Harsa Reka Niaga — Share your sourcing or trade requirement. Product, volume, specification, packaging, destination, and timeline help us respond with relevant options." };

export default function InquiryPage() {
  return (
    <div className="pg-inquiry" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      {/* ================= HEADER ================= */}
      <header style={{ background: "#122B23" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "18px 24px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px" }}> <span style={{ width: "44px", height: "44px", border: "1px solid #E3C99B", display: "flex", alignItems: "center", justifyContent: "center", color: "#E3C99B", fontFamily: "'Fraunces', serif", fontSize: "20px" }}><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></span> <span style={{ lineHeight: "1.3" }}><span style={{ display: "block", color: "#FFFFFF", fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em" }}>HARSA REKA NIAGA</span><span style={{ display: "block", color: "#C9D4CE", fontSize: "11px", letterSpacing: "0.22em" }}>SOURCING & TRADE</span></span> </Link>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "14px", fontWeight: "500" }}> <Link href="/" style={{ color: "#FFFFFF" }}>Home</Link> <Link href="/about" style={{ color: "#FFFFFF" }}>About Us</Link> <Link href="/solutions" style={{ color: "#FFFFFF" }}>Our Solutions</Link> <Link href="/products" style={{ color: "#FFFFFF" }}>Products</Link> <Link href="/documentation" style={{ color: "#FFFFFF" }}>Documentation</Link> </nav>
          <Link className="btn" href="/inquiry" aria-current="page" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "14px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</Link>
        </div>
      </header>
      {/* ================= INQUIRY / RFQ ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "72px 24px 96px",
        display: "flex",
        flexWrap: "wrap",
        gap: "64px",
        alignItems: "flex-start",
      }}>
        <div style={{
          flex: "1 1 360px",
          minWidth: "0",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
        }}>
          <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>INQUIRY / RFQ</div>
          <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(44px, 6vw, 76px)", lineHeight: "1.02", color: "#122B23" }}>Tell us what <em style={{ color: "#835C2E" }}>you need.</em></h1>
          <p style={{ margin: "0" }}>Share your requirement and we'll help explore suitable sourcing and trade opportunities with clarity and care.</p>
          <div style={{ borderTop: "1px solid #D9CCAE" }}>
            <div style={{ padding: "18px 0", borderBottom: "1px solid #D9CCAE" }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>CONTACT</div>
              <div style={{ fontWeight: "700", color: "#122B23" }}>Use the form — we reply to the email address you provide.</div>
            </div>
            <div style={{ padding: "18px 0", borderBottom: "1px solid #D9CCAE" }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>LOCATION</div>
              <div style={{ fontWeight: "700", color: "#122B23" }}>Indonesia</div>
            </div>
            <div style={{ padding: "18px 0", borderBottom: "1px solid #D9CCAE" }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>HELPFUL TO INCLUDE</div>
              <div>Product name, specification or grade, estimated volume, packaging, delivery destination, and timeline.</div>
            </div>
          </div>
        </div>
        <InquiryForm />
      </section>
      {/* ================= FOOTER ================= */}
      <footer style={{
        background: "#0E241D",
        color: "#C9D4CE",
        fontSize: "14px",
      }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "72px 24px 40px",
        }}>
          <div style={{ fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 8vw, 104px)", lineHeight: "1.1", color: "#E3C99B" }}>Harsa Reka Niaga</div>
          <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #2C473D", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px" }}> <span>Sourcing & Procurement · Trade Brokerage · Sales Representation · Trade Coordination</span> <span><Link href="/case-studies">Case Studies</Link> · <Link href="/faq">FAQ</Link> · <Link href="/search">Search</Link> · <Link href="/sitemap">Sitemap</Link></span> <span><Link href="/contact">Contact us</Link> · Indonesia</span> <span>© 2026 Harsa Reka Niaga</span> </div>
        </div>
      </footer>
    </div>
  );
}
