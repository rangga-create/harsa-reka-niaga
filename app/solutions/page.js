import Link from "next/link";
export const metadata = { title: "Our Solutions", description: "Harsa Reka Niaga — Flexible sourcing and trade support designed around your product requirements, supply needs, and business objectives." };

export default function SolutionsPage() {
  return (
    <div className="pg-solutions" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      {/* ================= HERO ================= */}
      <section style={{ position: "relative", background: "#0E241D" }}>
        <img src="/images/solutions-hero.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(10,30,23,0.97) 0%, rgba(10,30,23,0.88) 52%, rgba(10,30,23,0.4) 100%)" }} />
        <div style={{
          position: "relative",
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
            padding: "20px 0",
            borderBottom: "1px solid rgba(227,201,155,0.28)",
          }}>
            <Link href="/" style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}>
              <div style={{ width: "46px", height: "46px", border: "1px solid #E3C99B", display: "flex", alignItems: "center", justifyContent: "center", color: "#E3C99B", fontFamily: "'Fraunces', serif", fontSize: "21px" }}><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div>
              <div style={{ lineHeight: "1.3" }}>
                <div style={{ color: "#FFFFFF", fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em" }}>HARSA REKA NIAGA</div>
                <div style={{ color: "#C9D4CE", fontSize: "11px", letterSpacing: "0.22em" }}>SOURCING & TRADE</div>
              </div>
            </Link>
            <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "14px", fontWeight: "500" }}> <Link href="/" style={{ color: "#FFFFFF" }}>Home</Link> <Link href="/about" style={{ color: "#FFFFFF" }}>About Us</Link> <Link href="/solutions" aria-current="page" style={{ color: "#E3C99B", borderBottom: "2px solid #E3C99B" }}>Our Solutions</Link> <Link href="/products" style={{ color: "#FFFFFF" }}>Products</Link> <Link href="/documentation" style={{ color: "#FFFFFF" }}>Documentation</Link> </nav>
            <a className="btn" href="#contact" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "14px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</a>
          </header>
          <div id="top" className="rise" style={{
            padding: "112px 0 128px",
            maxWidth: "920px",
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}><span style={{ width: "48px", height: "1px", background: "#E3C99B" }} />WHAT WE DO</div>
            <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(50px, 8.4vw, 112px)", lineHeight: "0.98", color: "#FFFFFF" }}>Solutions for <em style={{ color: "#E3C99B" }}>better connections.</em></h1>
            <p style={{ margin: "0", maxWidth: "580px", color: "#E2E9E5", fontSize: "19px" }}>Flexible sourcing and trade support designed around your product requirements, supply needs, and business objectives.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}> <a className="btn" href="#services" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "15px", padding: "16px 32px", borderRadius: "999px" }}>Explore our services ↓</a> <a className="btn" href="#contact" style={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.55)", fontWeight: "700", fontSize: "15px", padding: "15px 32px", borderRadius: "999px" }}>Send a requirement</a> </div>
          </div>
        </div>
      </section>
      {/* ================= SERVICES ================= */}
      <section id="services" style={{ background: "#122B23" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "112px 24px 96px",
          display: "flex",
          flexDirection: "column",
          gap: "56px",
        }}>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            gap: "32px",
          }}>
            <div style={{ flex: "2 1 540px", minWidth: "0" }}>
              <div style={{ color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>HOW WE SUPPORT YOUR BUSINESS</div>
              <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 5.6vw, 76px)", lineHeight: "1.06", color: "#FFFFFF" }}>Our sourcing <em style={{ color: "#E3C99B" }}>& trade solutions</em></h2>
            </div>
            <p style={{ flex: "1 1 300px", margin: "0", color: "#C9D4CE" }}>Connecting buyers and suppliers through trusted trade solutions.</p>
          </div>
          <div>
            <article className="row" style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "24px 40px",
              padding: "40px 16px",
              borderTop: "1px solid #35564A",
            }}>
              <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "72px", lineHeight: "1", color: "#E3C99B", flex: "0 0 96px" }}>01</div>
              <div style={{ flex: "1 1 340px", minWidth: "0" }}>
                <h3 style={{ margin: "0 0 10px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(28px, 3.4vw, 42px)", lineHeight: "1.12", color: "#FFFFFF" }}>Sourcing & Procurement</h3>
                <p style={{ margin: "0 0 16px", color: "#C9D4CE" }}>Identifying and connecting buyers with suitable suppliers based on quality, volume, and pricing.</p>
                <Link href="/inquiry?service=Sourcing%20%26%20Procurement" style={{ fontWeight: "700", fontSize: "14px" }}>Ask about this →</Link> <Link href="/services/sourcing-procurement" style={{ fontWeight: "700", fontSize: "14px", marginLeft: "18px" }}>View service →</Link>
              </div>
              <div className="pic" style={{ flex: "0 1 300px", minWidth: "240px", height: "190px", borderRadius: "100px 100px 16px 16px" }}><img src="/images/solutions-warehouse.jpg" alt="Warehouse aisle with stacked goods" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            </article>
            <article className="row" style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "24px 40px",
              padding: "40px 16px",
              borderTop: "1px solid #35564A",
            }}>
              <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "72px", lineHeight: "1", color: "#E3C99B", flex: "0 0 96px" }}>02</div>
              <div style={{ flex: "1 1 340px", minWidth: "0" }}>
                <h3 style={{ margin: "0 0 10px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(28px, 3.4vw, 42px)", lineHeight: "1.12", color: "#FFFFFF" }}>Trade Brokerage</h3>
                <p style={{ margin: "0 0 16px", color: "#C9D4CE" }}>Facilitating buyer-supplier introductions and supporting transparent communication.</p>
                <Link href="/inquiry?service=Trade%20Brokerage" style={{ fontWeight: "700", fontSize: "14px" }}>Ask about this →</Link>
              </div>
              <div className="pic" style={{ flex: "0 1 300px", minWidth: "240px", height: "190px", borderRadius: "100px 100px 16px 16px" }}><img src="/images/solutions-handshake.jpg" alt="Handshake" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            </article>
            <article className="row" style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "24px 40px",
              padding: "40px 16px",
              borderTop: "1px solid #35564A",
            }}>
              <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "72px", lineHeight: "1", color: "#E3C99B", flex: "0 0 96px" }}>03</div>
              <div style={{ flex: "1 1 340px", minWidth: "0" }}>
                <h3 style={{ margin: "0 0 10px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(28px, 3.4vw, 42px)", lineHeight: "1.12", color: "#FFFFFF" }}>Sales Representation</h3>
                <p style={{ margin: "0 0 16px", color: "#C9D4CE" }}>Representing suppliers to reach new markets and build business opportunities.</p>
                <Link href="/inquiry?service=Sales%20Representation" style={{ fontWeight: "700", fontSize: "14px" }}>Ask about this →</Link>
              </div>
              <div className="pic" style={{ flex: "0 1 300px", minWidth: "240px", height: "190px", borderRadius: "100px 100px 16px 16px" }}><img src="/images/solutions-meeting.jpg" alt="Team meeting" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            </article>
            <article className="row" style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "24px 40px",
              padding: "40px 16px",
              borderTop: "1px solid #35564A",
              borderBottom: "1px solid #35564A",
            }}>
              <div style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "72px", lineHeight: "1", color: "#E3C99B", flex: "0 0 96px" }}>04</div>
              <div style={{ flex: "1 1 340px", minWidth: "0" }}>
                <h3 style={{ margin: "0 0 10px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(28px, 3.4vw, 42px)", lineHeight: "1.12", color: "#FFFFFF" }}>Trade Coordination</h3>
                <p style={{ margin: "0 0 16px", color: "#C9D4CE" }}>Coordinating specifications, documentation, and delivery arrangements.</p>
                <Link href="/inquiry?service=Trade%20Coordination" style={{ fontWeight: "700", fontSize: "14px" }}>Ask about this →</Link>
              </div>
              <div className="pic" style={{ flex: "0 1 300px", minWidth: "240px", height: "190px", borderRadius: "100px 100px 16px 16px" }}><img src="/images/solutions-shipping.jpg" alt="Container ship at port" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            </article>
          </div>
        </div>
      </section>
      {/* ================= APPROACH ================= */}
      <section id="approach" style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "120px 24px 104px",
        display: "flex",
        flexDirection: "column",
        gap: "56px",
      }}>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          gap: "32px",
        }}>
          <div style={{ flex: "2 1 540px", minWidth: "0" }}>
            <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>OUR WORKING APPROACH</div>
            <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 5.6vw, 76px)", lineHeight: "1.06", color: "#122B23" }}>From requirement <em style={{ color: "#835C2E" }}>to connection</em></h2>
          </div>
          <p style={{ flex: "1 1 300px", margin: "0" }}>A simple, transparent process to help you find the right partners and solutions.</p>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "32px",
        }}>
          <div>
            <div className="pic" style={{ height: "200px", borderRadius: "20px" }}><img src="/images/solutions-checklist.jpg" alt="Reviewing requirements beside laptops" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ marginTop: "20px", paddingTop: "16px", borderTop: "2px solid #B58B58", color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.22em" }}>STEP 01</div>
            <h3 style={{ margin: "6px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "32px", color: "#122B23" }}>Understand</h3>
            <p style={{ margin: "0", fontSize: "15px" }}>We learn about your product specifications, target volume, and business needs.</p>
          </div>
          <div>
            <div className="pic" style={{ height: "200px", borderRadius: "20px" }}><img src="/images/solutions-stock.jpg" alt="Warehouse stock" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ marginTop: "20px", paddingTop: "16px", borderTop: "2px solid #B58B58", color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.22em" }}>STEP 02</div>
            <h3 style={{ margin: "6px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "32px", color: "#122B23" }}>Source</h3>
            <p style={{ margin: "0", fontSize: "15px" }}>We identify and evaluate potential suppliers that match your requirements.</p>
          </div>
          <div>
            <div className="pic" style={{ height: "200px", borderRadius: "20px" }}><img src="/images/solutions-handshake.jpg" alt="Handshake" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ marginTop: "20px", paddingTop: "16px", borderTop: "2px solid #B58B58", color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.22em" }}>STEP 03</div>
            <h3 style={{ margin: "6px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "32px", color: "#122B23" }}>Coordinate</h3>
            <p style={{ margin: "0", fontSize: "15px" }}>We facilitate communication, quotations, and agreements between parties.</p>
          </div>
          <div>
            <div className="pic" style={{ height: "200px", borderRadius: "20px" }}><img src="/images/solutions-hero.jpg" alt="Aerial view of a container port" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ marginTop: "20px", paddingTop: "16px", borderTop: "2px solid #B58B58", color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.22em" }}>STEP 04</div>
            <h3 style={{ margin: "6px 0 8px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "32px", color: "#122B23" }}>Connect</h3>
            <p style={{ margin: "0", fontSize: "15px" }}>We help establish reliable connections to support ongoing trade partnerships.</p>
          </div>
        </div>
      </section>
      {/* ================= CONTACT ================= */}
      <section id="contact" style={{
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
          height: "96px",
          overflow: "hidden",
          borderTop: "1px solid #2C473D",
        }}>
          <svg className="motif-drift" viewBox="0 0 1200 60" preserveAspectRatio="none" style={{ position: "absolute", left: "0", bottom: "8px", width: "200%", height: "26px", opacity: ".8" }}><path d="M0 34 Q75 14 150 34 T300 34 T450 34 T600 34 T750 34 T900 34 T1050 34 T1200 34 V60 H0 Z" fill="#17503F" /><path d="M0 34 Q75 14 150 34 T300 34 T450 34 T600 34 T750 34 T900 34 T1050 34 T1200 34" fill="none" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="2" /></svg>
          <svg className="motif-drift" viewBox="0 0 1200 60" preserveAspectRatio="none" style={{ position: "absolute", left: "0", bottom: "0", width: "200%", height: "22px", animationDuration: "6s" }}><defs><linearGradient id="hm-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#155243" /><stop offset="1" stopColor="#07231C" /></linearGradient></defs><path d="M0 40 Q75 20 150 40 T300 40 T450 40 T600 40 T750 40 T900 40 T1050 40 T1200 40 V60 H0 Z" fill="url(#hm-grad)" /><path d="M0 40 Q75 20 150 40 T300 40 T450 40 T600 40 T750 40 T900 40 T1050 40 T1200 40" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="2" /></svg>
          <div className="motif-sail" style={{
            position: "absolute",
            left: "0",
            bottom: "8px",
            width: "min(210px,52vw)",
            opacity: ".9",
          }}>
            <div className="motif-bob"> <svg viewBox="0 0 460 170" style={{ display: "block", width: "100%", height: "auto" }}> <defs><pattern id="hm-cont" width="7" height="24" patternUnits="userSpaceOnUse"><line x1="1" y1="0" x2="1" y2="24" stroke="rgba(0,0,0,.22)" strokeWidth="2" /></pattern></defs> <ellipse cx="250" cy="146" rx="180" ry="7" fill="#000000" opacity=".28" /> <path d="M72 138 C44 144 18 148 4 146 C22 136 46 132 72 132 Z" fill="#FFFFFF" opacity=".25" /> <path d="M70 100 H438 L392 120 H92 Z" fill="#17323E" /> <path d="M92 120 H392 L360 138 H118 Z" fill="#6E2B20" /> <path d="M88 117 H396 L392 121 H92 Z" fill="#E3C99B" opacity=".75" /> <rect x="66" y="94" width="374" height="7" fill="#0C1F28" /> <rect x="150" y="70" width="52" height="24" fill="#7A4A2B" stroke="rgba(0,0,0,.25)" /> <rect x="205" y="70" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="260" y="70" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="315" y="70" width="52" height="24" fill="#8A6D3B" stroke="rgba(0,0,0,.25)" /> <rect x="370" y="70" width="52" height="24" fill="#5B3A4A" stroke="rgba(0,0,0,.25)" /> <rect x="177" y="44" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="232" y="44" width="52" height="24" fill="#7A4A2B" stroke="rgba(0,0,0,.25)" /> <rect x="287" y="44" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="342" y="44" width="52" height="24" fill="#8A6D3B" stroke="rgba(0,0,0,.25)" /> <rect x="204" y="18" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="259" y="18" width="52" height="24" fill="#5B3A4A" stroke="rgba(0,0,0,.25)" /> <rect x="314" y="18" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="150" y="70" width="272" height="24" fill="url(#hm-cont)" /> <rect x="177" y="44" width="217" height="24" fill="url(#hm-cont)" /> <rect x="204" y="18" width="162" height="24" fill="url(#hm-cont)" /> <rect x="60" y="36" width="20" height="58" fill="#8A4B2F" /> <rect x="60" y="36" width="20" height="8" fill="#122B23" /> <rect x="82" y="50" width="56" height="44" fill="#D9D2BF" /> <rect x="72" y="44" width="76" height="8" fill="#C9C0A8" /> <rect x="82" y="58" width="56" height="9" fill="#122B23" /> <rect x="92" y="32" width="36" height="12" fill="#D9D2BF" /> <rect x="92" y="36" width="36" height="5" fill="#122B23" /> <line x1="110" y1="32" x2="110" y2="14" stroke="#D9D2BF" strokeWidth="3" /> <rect x="94" y="12" width="32" height="4" rx="2" fill="#D9D2BF" /> <line x1="424" y1="94" x2="424" y2="72" stroke="#9FB3AA" strokeWidth="3" /> <path d="M396 140 Q428 146 450 136" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="3" /> </svg> </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
