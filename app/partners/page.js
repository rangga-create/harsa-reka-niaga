import Link from "next/link";
export const metadata = { title: "Partners", description: "Harsa Reka Niaga — We work with suppliers, buyers, and trade partners to build practical, transparent, and mutually beneficial relationships." };

export default function PartnersPage() {
  return (
    <div className="pg-partners" style={{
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
          <Link className="btn" href="/inquiry" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "14px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</Link>
        </div>
      </header>
      {/* ================= TITLE ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "80px 24px 64px",
        display: "flex",
        flexDirection: "column",
        gap: "28px",
      }}>
        <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>PARTNERS</div>
        <h1 style={{ margin: "0", maxWidth: "900px", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(46px, 7vw, 96px)", lineHeight: "1", color: "#122B23" }}>Better trade, <em style={{ color: "#835C2E" }}>together.</em></h1>
        <p style={{ margin: "0", maxWidth: "580px" }}>We work with suppliers, buyers, and trade partners to build practical, transparent, and mutually beneficial relationships.</p>
      </section>
      {/* ================= PARTNER TYPES ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "0 24px 88px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "24px",
      }}>
        <div style={{
          background: "#FFFFFF",
          border: "1px solid #E6DFCF",
          borderRadius: "24px",
          padding: "36px",
        }}>
          <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "44px", color: "#B58B58", lineHeight: "1" }}>01</div>
          <h3 style={{ margin: "14px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "28px", color: "#122B23" }}>Suppliers</h3>
          <p style={{ margin: "0", fontSize: "16px" }}>Producers and traders who want to reach new markets and build business opportunities.</p>
        </div>
        <div style={{
          background: "#FFFFFF",
          border: "1px solid #E6DFCF",
          borderRadius: "24px",
          padding: "36px",
        }}>
          <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "44px", color: "#B58B58", lineHeight: "1" }}>02</div>
          <h3 style={{ margin: "14px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "28px", color: "#122B23" }}>Buyers</h3>
          <p style={{ margin: "0", fontSize: "16px" }}>Businesses looking for suitable suppliers based on quality, volume, and pricing.</p>
        </div>
        <div style={{
          background: "#FFFFFF",
          border: "1px solid #E6DFCF",
          borderRadius: "24px",
          padding: "36px",
        }}>
          <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "44px", color: "#B58B58", lineHeight: "1" }}>03</div>
          <h3 style={{ margin: "14px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "28px", color: "#122B23" }}>Trade Partners</h3>
          <p style={{ margin: "0", fontSize: "16px" }}>Partners who support clear, transparent coordination from inquiry to delivery.</p>
        </div>
      </section>
      {/* ================= HOW IT WORKS ================= */}
      <section style={{ background: "#F2EBDD" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "96px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "48px",
        }}>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            gap: "32px",
          }}>
            <div style={{ flex: "2 1 540px", minWidth: "0" }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>HOW PARTNERSHIP WORKS</div>
              <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(36px, 5vw, 64px)", lineHeight: "1.06", color: "#122B23" }}>From inquiry <em style={{ color: "#835C2E" }}>to connection</em></h2>
            </div>
            <p style={{ flex: "1 1 300px", margin: "0" }}>A simple, transparent process to help you find the right partners and solutions.</p>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "32px",
          }}>
            <div>
              <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "56px", lineHeight: "1", color: "#B58B58" }}>01</div>
              <h3 style={{ margin: "12px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "26px", color: "#122B23" }}>Understand</h3>
              <p style={{ margin: "0", fontSize: "15px" }}>We learn about your product specifications, target volume, and business needs.</p>
            </div>
            <div>
              <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "56px", lineHeight: "1", color: "#B58B58" }}>02</div>
              <h3 style={{ margin: "12px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "26px", color: "#122B23" }}>Source</h3>
              <p style={{ margin: "0", fontSize: "15px" }}>We identify and evaluate potential suppliers that match your requirements.</p>
            </div>
            <div>
              <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "56px", lineHeight: "1", color: "#B58B58" }}>03</div>
              <h3 style={{ margin: "12px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "26px", color: "#122B23" }}>Coordinate</h3>
              <p style={{ margin: "0", fontSize: "15px" }}>We facilitate communication, quotations, and agreements between parties.</p>
            </div>
            <div>
              <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "56px", lineHeight: "1", color: "#B58B58" }}>04</div>
              <h3 style={{ margin: "12px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "26px", color: "#122B23" }}>Connect</h3>
              <p style={{ margin: "0", fontSize: "15px" }}>We help establish reliable connections to support ongoing trade partnerships.</p>
            </div>
          </div>
        </div>
      </section>
      {/* ================= INQUIRY CTA ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "88px 24px 104px",
      }}>
        <div style={{
          background: "#E3C99B",
          borderRadius: "28px",
          padding: "64px 48px",
          display: "flex",
          flexWrap: "wrap",
          gap: "32px",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <div style={{ flex: "1 1 480px" }}>
            <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em", color: "#4A3415" }}>BECOME A PARTNER</div>
            <h2 style={{ margin: "14px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(34px, 4.4vw, 56px)", lineHeight: "1.1", color: "#122B23" }}>Let's build a connection.</h2>
            <p style={{ margin: "0", color: "#263B33" }}>Tell us what your business needs. We'll help explore suitable sourcing and trade opportunities with clarity and care.</p>
          </div>
          <Link className="btn" href="/inquiry" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "18px 36px", borderRadius: "999px" }}>Partner with us →</Link>
        </div>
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
          <div aria-hidden="true" style={{
            position: "relative",
            height: "230px",
            overflow: "hidden",
            width: "100vw",
            marginLeft: "calc(50% - 50vw)",
          }}>
            <div style={{ position: "absolute", left: "16%", top: "0", width: "560px", maxWidth: "70vw", height: "180px", background: "radial-gradient(ellipse at center, rgba(227,201,155,.20), transparent 65%)", pointerEvents: "none" }} />
            <svg className="sea-wave sea-wave-back" viewBox="0 0 1200 60" preserveAspectRatio="none"><path d="M0 34 Q75 14 150 34 T300 34 T450 34 T600 34 T750 34 T900 34 T1050 34 T1200 34 V60 H0 Z" fill="#17503F" /><path d="M0 34 Q75 14 150 34 T300 34 T450 34 T600 34 T750 34 T900 34 T1050 34 T1200 34" fill="none" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="2" /></svg>
            <div className="sea-distant"> <svg viewBox="0 0 180 72" style={{ display: "block", width: "100%", height: "auto" }}> <rect x="34" y="40" width="24" height="13" fill="#0A1F1A" /> <rect x="60" y="40" width="24" height="13" fill="#0A1F1A" /> <rect x="86" y="40" width="24" height="13" fill="#0A1F1A" /> <rect x="47" y="27" width="24" height="13" fill="#0A1F1A" /> <rect x="73" y="27" width="24" height="13" fill="#0A1F1A" /> <rect x="140" y="24" width="16" height="29" fill="#0A1F1A" /> <path d="M6 54 L26 68 H152 L172 54 Z" fill="#0A1F1A" /> </svg> </div>
            <svg className="sea-wave sea-wave-front" viewBox="0 0 1200 60" preserveAspectRatio="none"><defs><linearGradient id="sea-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#155243" /><stop offset="1" stopColor="#07231C" /></linearGradient></defs><path d="M0 40 Q75 20 150 40 T300 40 T450 40 T600 40 T750 40 T900 40 T1050 40 T1200 40 V60 H0 Z" fill="url(#sea-grad)" /><path d="M0 40 Q75 20 150 40 T300 40 T450 40 T600 40 T750 40 T900 40 T1050 40 T1200 40" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="2" /></svg>
            <div className="sea-ship">
              <div className="sea-ship-inner"> <svg viewBox="0 0 460 170" style={{ display: "block", width: "100%", height: "auto" }}> <defs><pattern id="sea-cont" width="7" height="24" patternUnits="userSpaceOnUse"><line x1="1" y1="0" x2="1" y2="24" stroke="rgba(0,0,0,.22)" strokeWidth="2" /></pattern></defs> <ellipse cx="250" cy="146" rx="180" ry="7" fill="#000000" opacity=".28" /> <path d="M72 138 C44 144 18 148 4 146 C22 136 46 132 72 132 Z" fill="#FFFFFF" opacity=".25" /> <ellipse cx="40" cy="142" rx="16" ry="4" fill="#FFFFFF" opacity=".35" /> <ellipse cx="18" cy="144" rx="10" ry="3" fill="#FFFFFF" opacity=".3" /> <path d="M70 100 H438 L392 120 H92 Z" fill="#17323E" /> <path d="M92 120 H392 L360 138 H118 Z" fill="#6E2B20" /> <path d="M88 117 H396 L392 121 H92 Z" fill="#E3C99B" opacity=".75" /> <rect x="66" y="94" width="374" height="7" fill="#0C1F28" /> <rect x="150" y="70" width="52" height="24" fill="#7A4A2B" stroke="rgba(0,0,0,.25)" /> <rect x="205" y="70" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="260" y="70" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="315" y="70" width="52" height="24" fill="#8A6D3B" stroke="rgba(0,0,0,.25)" /> <rect x="370" y="70" width="52" height="24" fill="#5B3A4A" stroke="rgba(0,0,0,.25)" /> <rect x="177" y="44" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="232" y="44" width="52" height="24" fill="#7A4A2B" stroke="rgba(0,0,0,.25)" /> <rect x="287" y="44" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="342" y="44" width="52" height="24" fill="#8A6D3B" stroke="rgba(0,0,0,.25)" /> <rect x="204" y="18" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="259" y="18" width="52" height="24" fill="#5B3A4A" stroke="rgba(0,0,0,.25)" /> <rect x="314" y="18" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="150" y="70" width="272" height="24" fill="url(#sea-cont)" /> <rect x="177" y="44" width="217" height="24" fill="url(#sea-cont)" /> <rect x="204" y="18" width="162" height="24" fill="url(#sea-cont)" /> <rect x="60" y="36" width="20" height="58" fill="#8A4B2F" /> <rect x="60" y="36" width="20" height="8" fill="#122B23" /> <rect x="82" y="50" width="56" height="44" fill="#D9D2BF" /> <rect x="72" y="44" width="76" height="8" fill="#C9C0A8" /> <rect x="82" y="58" width="56" height="9" fill="#122B23" /> <rect x="92" y="32" width="36" height="12" fill="#D9D2BF" /> <rect x="92" y="36" width="36" height="5" fill="#122B23" /> <line x1="110" y1="32" x2="110" y2="14" stroke="#D9D2BF" strokeWidth="3" /> <rect x="94" y="12" width="32" height="4" rx="2" fill="#D9D2BF" /> <circle cx="110" cy="9" r="2.5" fill="#E3C99B" /> <line x1="424" y1="94" x2="424" y2="72" stroke="#9FB3AA" strokeWidth="3" /> <rect x="414" y="70" width="20" height="3" fill="#9FB3AA" /> <circle cx="120" cy="110" r="2.5" fill="#E3C99B" opacity=".8" /> <circle cx="160" cy="110" r="2.5" fill="#E3C99B" opacity=".8" /> <circle cx="200" cy="110" r="2.5" fill="#E3C99B" opacity=".8" /> <circle cx="240" cy="110" r="2.5" fill="#E3C99B" opacity=".8" /> <circle cx="280" cy="110" r="2.5" fill="#E3C99B" opacity=".8" /> <circle cx="320" cy="110" r="2.5" fill="#E3C99B" opacity=".8" /> <circle cx="360" cy="110" r="2.5" fill="#E3C99B" opacity=".8" /> <path d="M396 140 Q428 146 450 136" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="3" /> <path d="M408 146 Q430 150 446 144" fill="none" stroke="#FFFFFF" strokeOpacity=".3" strokeWidth="2" /> </svg> </div>
            </div>
          </div>
          <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #2C473D", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px" }}> <span>Sourcing & Procurement · Trade Brokerage · Sales Representation · Trade Coordination</span> <span><Link href="/case-studies">Case Studies</Link> · <Link href="/faq">FAQ</Link> · <Link href="/search">Search</Link> · <Link href="/sitemap">Sitemap</Link></span> <span><Link href="/contact">Contact us</Link> · Indonesia</span> <span>© 2026 Harsa Reka Niaga</span> </div>
        </div>
      </footer>
    </div>
  );
}
