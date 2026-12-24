import Link from "next/link";
export const metadata = { title: "Sourcing & Procurement", description: "Harsa Reka Niaga — Sourcing & Procurement: identifying and connecting buyers with suitable suppliers based on quality, volume, and pricing." };

export default function ServiceSourcingProcurementPage() {
  return (
    <div className="pg-service" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      {/* ================= HERO ================= */}
      <section style={{ background: "#122B23" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "0 24px",
        }}>
          <header style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            padding: "18px 0",
            borderBottom: "1px solid rgba(227,201,155,0.28)",
          }}>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px" }}> <span style={{ width: "44px", height: "44px", border: "1px solid #E3C99B", display: "flex", alignItems: "center", justifyContent: "center", color: "#E3C99B", fontFamily: "'Fraunces', serif", fontSize: "20px" }}><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></span> <span style={{ lineHeight: "1.3" }}><span style={{ display: "block", color: "#FFFFFF", fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em" }}>HARSA REKA NIAGA</span><span style={{ display: "block", color: "#C9D4CE", fontSize: "11px", letterSpacing: "0.22em" }}>SOURCING & TRADE</span></span> </Link>
            <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "14px", fontWeight: "500" }}> <Link href="/" style={{ color: "#FFFFFF" }}>Home</Link> <Link href="/about" style={{ color: "#FFFFFF" }}>About Us</Link> <Link href="/solutions" aria-current="page" style={{ color: "#E3C99B", borderBottom: "2px solid #E3C99B" }}>Our Solutions</Link> <Link href="/products" style={{ color: "#FFFFFF" }}>Products</Link> <Link href="/documentation" style={{ color: "#FFFFFF" }}>Documentation</Link> </nav>
            <Link className="btn" href="/inquiry" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "14px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</Link>
          </header>
          <div style={{
            padding: "64px 0 88px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "56px",
          }}>
            <div style={{
              flex: "1 1 480px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}>
              <nav aria-label="Breadcrumb" style={{ fontSize: "14px" }}><Link href="/solutions" style={{ color: "#E3C99B" }}>Our Solutions</Link> <span aria-hidden="true" style={{ color: "#C9D4CE" }}>/</span> <span style={{ color: "#FFFFFF", fontWeight: "700" }}>Sourcing & Procurement</span></nav>
              <div style={{ display: "flex", alignItems: "center", gap: "14px", color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}><span style={{ width: "48px", height: "1px", background: "#E3C99B" }} />SERVICE 01</div>
              <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(46px, 6.6vw, 90px)", lineHeight: "1", color: "#FFFFFF" }}>Sourcing <em style={{ color: "#E3C99B" }}>& procurement</em></h1>
              <p style={{ margin: "0", maxWidth: "520px", color: "#E2E9E5", fontSize: "19px" }}>Identifying and connecting buyers with suitable suppliers based on quality, volume, and pricing.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}> <Link className="btn" href="/inquiry?service=Sourcing%20%26%20Procurement" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "15px", padding: "16px 32px", borderRadius: "999px" }}>Ask about this service →</Link> <Link className="btn" href="/solutions#services" style={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.55)", fontWeight: "700", fontSize: "15px", padding: "15px 32px", borderRadius: "999px" }}>View all solutions</Link> </div>
            </div>
            <div className="pic" style={{ flex: "1 1 480px", minWidth: "0", height: "400px", borderRadius: "240px 240px 20px 20px" }}><img src="/images/solutions-warehouse.jpg" alt="Warehouse aisle with stacked goods" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
          </div>
        </div>
      </section>
      {/* ================= WHAT'S INCLUDED ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "104px 24px",
        display: "flex",
        flexWrap: "wrap",
        gap: "56px",
        alignItems: "flex-start",
      }}>
        <div style={{
          flex: "1 1 440px",
          minWidth: "0",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}>
          <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>WHAT'S INCLUDED</div>
          <h2 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(36px, 5vw, 64px)", lineHeight: "1.06", color: "#122B23" }}>Built around <em style={{ color: "#835C2E" }}>your requirement</em></h2>
          <p style={{ margin: "0" }}>Sourcing starts from your product specifications, target volume, and business needs — then we look for suppliers that match on quality, volume, and pricing.</p>
          <Link href="/products" style={{ fontWeight: "700", color: "#122B23", borderBottom: "2px solid #B58B58", paddingBottom: "4px" }}>Explore product categories →</Link>
        </div>
        <div style={{
          flex: "1 1 440px",
          minWidth: "0",
          fontSize: "16px",
        }}>
          <div style={{ padding: "20px 0", borderTop: "1px solid #E6DFCF" }}><span style={{ color: "#835C2E", fontWeight: "700", fontSize: "12px", letterSpacing: "0.16em" }}>01 ·</span>Understanding your product type, quality, volume, packaging, and delivery terms</div>
          <div style={{ padding: "20px 0", borderTop: "1px solid #E6DFCF" }}><span style={{ color: "#835C2E", fontWeight: "700", fontSize: "12px", letterSpacing: "0.16em" }}>02 ·</span>Identifying and evaluating potential suppliers that match the requirement</div>
          <div style={{ padding: "20px 0", borderTop: "1px solid #E6DFCF" }}><span style={{ color: "#835C2E", fontWeight: "700", fontSize: "12px", letterSpacing: "0.16em" }}>03 ·</span>Facilitating quotations and clear communication between buyer and supplier</div>
          <div style={{ padding: "20px 0", borderTop: "1px solid #E6DFCF", borderBottom: "1px solid #E6DFCF" }}><span style={{ color: "#835C2E", fontWeight: "700", fontSize: "12px", letterSpacing: "0.16em" }}>04 ·</span>Supporting the connection toward agreed specifications and terms</div>
        </div>
      </section>
      {/* ================= HOW IT WORKS ================= */}
      <section style={{ background: "#F2EBDD" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "104px 24px",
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
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>HOW IT WORKS</div>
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
      {/* ================= OTHER SERVICES ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "96px 24px",
        display: "flex",
        flexDirection: "column",
        gap: "40px",
      }}>
        <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>OTHER SERVICES</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}> <Link href="/solutions#services" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "10px 22px", fontWeight: "700", fontSize: "14px", color: "#122B23" }}>02 · Trade Brokerage</Link> <Link href="/solutions#services" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "10px 22px", fontWeight: "700", fontSize: "14px", color: "#122B23" }}>03 · Sales Representation</Link> <Link href="/solutions#services" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "10px 22px", fontWeight: "700", fontSize: "14px", color: "#122B23" }}>04 · Trade Coordination</Link> </div>
      </section>
      {/* ================= INQUIRY ================= */}
      <section id="inquiry" style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "0 24px 104px",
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
            <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em", color: "#4A3415" }}>LET'S BUILD A CONNECTION</div>
            <h2 style={{ margin: "14px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(34px, 4.4vw, 56px)", lineHeight: "1.1", color: "#122B23" }}>Have a sourcing requirement?</h2>
            <p style={{ margin: "0", color: "#263B33" }}>Tell us what your business needs. We'll help explore suitable sourcing and trade opportunities with clarity and care.</p>
          </div>
          <Link className="btn" href="/inquiry?service=A%20product%20requirement" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "18px 36px", borderRadius: "999px" }}>Contact Harsa →</Link>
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
          <div style={{ fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 8vw, 104px)", lineHeight: "1.1", color: "#E3C99B" }}>Harsa Reka Niaga</div>
          <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #2C473D", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px" }}> <span>Sourcing & Procurement · Trade Brokerage · Sales Representation · Trade Coordination</span> <span><Link href="/case-studies">Case Studies</Link> · <Link href="/faq">FAQ</Link> · <Link href="/search">Search</Link> · <Link href="/sitemap">Sitemap</Link></span> <span><Link href="/contact">Contact us</Link> · Indonesia</span> <span>© 2026 Harsa Reka Niaga</span> </div>
        </div>
        <div aria-hidden="true" style={{
          position: "relative",
          height: "110px",
          overflow: "hidden",
          borderTop: "1px solid #2C473D",
        }}>
          <svg viewBox="0 0 1200 110" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}> <path d="M-40 30 Q320 -20 660 22 T1240 16" fill="none" stroke="#1E4D3E" strokeWidth="2" /> <path d="M-20 40 C300 16 620 50 900 28 C1020 20 1120 26 1220 20" fill="none" stroke="#000000" strokeOpacity=".3" strokeWidth="6" strokeDasharray="12 10" transform="translate(0,3)" /> <path className="motif-dash" d="M-20 40 C300 16 620 50 900 28 C1020 20 1120 26 1220 20" fill="none" stroke="#E3C99B" strokeWidth="3" strokeDasharray="12 10" opacity=".8" /> <circle cx="300" cy="32" r="4" fill="#E3C99B" opacity=".8" /> <circle cx="620" cy="38" r="5" fill="#E3C99B" /> <circle cx="900" cy="28" r="4" fill="#E3C99B" opacity=".8" /> </svg>
          <svg className="motif-drift" viewBox="0 0 1200 60" preserveAspectRatio="none" style={{ position: "absolute", left: "0", bottom: "8px", width: "200%", height: "26px", opacity: ".8" }}><path d="M0 34 Q75 14 150 34 T300 34 T450 34 T600 34 T750 34 T900 34 T1050 34 T1200 34 V60 H0 Z" fill="#17503F" /><path d="M0 34 Q75 14 150 34 T300 34 T450 34 T600 34 T750 34 T900 34 T1050 34 T1200 34" fill="none" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="2" /></svg>
          <svg className="motif-drift" viewBox="0 0 1200 60" preserveAspectRatio="none" style={{ position: "absolute", left: "0", bottom: "0", width: "200%", height: "22px", animationDuration: "6s" }}><defs><linearGradient id="svc-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#155243" /><stop offset="1" stopColor="#07231C" /></linearGradient></defs><path d="M0 40 Q75 20 150 40 T300 40 T450 40 T600 40 T750 40 T900 40 T1050 40 T1200 40 V60 H0 Z" fill="url(#svc-grad)" /><path d="M0 40 Q75 20 150 40 T300 40 T450 40 T600 40 T750 40 T900 40 T1050 40 T1200 40" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="2" /></svg>
          <div className="motif-sail" style={{
            position: "absolute",
            left: "0",
            bottom: "8px",
            width: "min(210px,52vw)",
            opacity: ".9",
          }}>
            <div className="motif-bob"> <svg viewBox="0 0 460 170" style={{ display: "block", width: "100%", height: "auto" }}> <defs><pattern id="svc-cont" width="7" height="24" patternUnits="userSpaceOnUse"><line x1="1" y1="0" x2="1" y2="24" stroke="rgba(0,0,0,.22)" strokeWidth="2" /></pattern></defs> <ellipse cx="250" cy="146" rx="180" ry="7" fill="#000000" opacity=".28" /> <path d="M72 138 C44 144 18 148 4 146 C22 136 46 132 72 132 Z" fill="#FFFFFF" opacity=".25" /> <path d="M70 100 H438 L392 120 H92 Z" fill="#17323E" /> <path d="M92 120 H392 L360 138 H118 Z" fill="#6E2B20" /> <path d="M88 117 H396 L392 121 H92 Z" fill="#E3C99B" opacity=".75" /> <rect x="66" y="94" width="374" height="7" fill="#0C1F28" /> <rect x="150" y="70" width="52" height="24" fill="#7A4A2B" stroke="rgba(0,0,0,.25)" /> <rect x="205" y="70" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="260" y="70" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="315" y="70" width="52" height="24" fill="#8A6D3B" stroke="rgba(0,0,0,.25)" /> <rect x="370" y="70" width="52" height="24" fill="#5B3A4A" stroke="rgba(0,0,0,.25)" /> <rect x="177" y="44" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="232" y="44" width="52" height="24" fill="#7A4A2B" stroke="rgba(0,0,0,.25)" /> <rect x="287" y="44" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="342" y="44" width="52" height="24" fill="#8A6D3B" stroke="rgba(0,0,0,.25)" /> <rect x="204" y="18" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="259" y="18" width="52" height="24" fill="#5B3A4A" stroke="rgba(0,0,0,.25)" /> <rect x="314" y="18" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="150" y="70" width="272" height="24" fill="url(#svc-cont)" /> <rect x="177" y="44" width="217" height="24" fill="url(#svc-cont)" /> <rect x="204" y="18" width="162" height="24" fill="url(#svc-cont)" /> <rect x="60" y="36" width="20" height="58" fill="#8A4B2F" /> <rect x="60" y="36" width="20" height="8" fill="#122B23" /> <rect x="82" y="50" width="56" height="44" fill="#D9D2BF" /> <rect x="72" y="44" width="76" height="8" fill="#C9C0A8" /> <rect x="82" y="58" width="56" height="9" fill="#122B23" /> <rect x="92" y="32" width="36" height="12" fill="#D9D2BF" /> <rect x="92" y="36" width="36" height="5" fill="#122B23" /> <line x1="110" y1="32" x2="110" y2="14" stroke="#D9D2BF" strokeWidth="3" /> <rect x="94" y="12" width="32" height="4" rx="2" fill="#D9D2BF" /> <line x1="424" y1="94" x2="424" y2="72" stroke="#9FB3AA" strokeWidth="3" /> <path d="M396 140 Q428 146 450 136" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="3" /> </svg> </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
