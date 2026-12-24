import Link from "next/link";
export const metadata = { title: "About Us", description: "Harsa Reka Niaga — Connecting needs, creating value. A sourcing and trade partner linking business needs with supply sources and trade opportunities." };

export default function AboutPage() {
  return (
    <div className="pg-about" style={{
      fontFamily: "'DM Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.7",
      overflow: "hidden",
    }}>
      {/* ================= HERO ================= */}
      <section style={{ position: "relative", background: "#0E241D" }}>
        <img src="/images/about-hero.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(10,30,23,0.96) 0%, rgba(10,30,23,0.86) 48%, rgba(10,30,23,0.35) 100%)" }} />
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
              <div style={{ width: "46px", height: "46px", border: "1px solid #E3C99B", display: "flex", alignItems: "center", justifyContent: "center", color: "#E3C99B", fontFamily: "'Playfair Display', serif", fontSize: "21px" }}><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div>
              <div style={{ lineHeight: "1.3" }}>
                <div style={{ color: "#FFFFFF", fontWeight: "700", fontSize: "15px", letterSpacing: "0.08em" }}>HARSA REKA NIAGA</div>
                <div style={{ color: "#C9D4CE", fontSize: "12px", letterSpacing: "0.2em" }}>SOURCING & TRADE</div>
              </div>
            </Link>
            <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "15px" }}> <Link href="/" style={{ color: "#FFFFFF" }}>Home</Link> <Link href="/about" aria-current="page" style={{ color: "#E3C99B", borderBottom: "2px solid #E3C99B" }}>About Us</Link> <Link href="/solutions" style={{ color: "#FFFFFF" }}>Our Solutions</Link> <Link href="/products" style={{ color: "#FFFFFF" }}>Products</Link> <Link href="/documentation" style={{ color: "#FFFFFF" }}>Documentation</Link> </nav>
            <Link className="btn" href="/contact" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "15px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</Link>
          </header>
          <div className="rise hero-pad" style={{
            padding: "112px 0 184px",
            maxWidth: "760px",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", color: "#E3C99B", fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em" }}><span style={{ width: "48px", height: "1px", background: "#E3C99B" }} />ABOUT US</div>
            <h1 style={{ margin: "0", fontFamily: "'Playfair Display', serif", fontWeight: "400", fontSize: "clamp(46px, 7vw, 92px)", lineHeight: "1.04", color: "#FFFFFF" }}>Connecting needs,<br /><em style={{ color: "#E3C99B" }}>creating value.</em></h1>
            <p style={{ margin: "0", maxWidth: "560px", color: "#E2E9E5", fontSize: "20px" }}>Harsa Reka Niaga links business needs with supply sources and trade opportunities through integrity, transparency, and collaboration.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}> <Link className="btn" href="/contact" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", padding: "16px 32px", borderRadius: "999px" }}>Start a conversation →</Link> <a className="btn" href="#how" style={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.55)", fontWeight: "700", padding: "15px 32px", borderRadius: "999px" }}>See how we work</a> </div>
          </div>
        </div>
      </section>
      {/* ================= STEPS (overlapping card) ================= */}
      <section id="how" style={{
        position: "relative",
        maxWidth: "1160px",
        margin: "-80px auto 0",
        padding: "0 24px",
      }}>
        <div style={{
          background: "#FFFFFF",
          borderRadius: "20px",
          boxShadow: "0 30px 60px rgba(18,43,35,0.16)",
          padding: "40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "32px",
        }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "38px", color: "#835C2E", lineHeight: "1" }}>01</div>
            <h3 style={{ margin: "14px 0 4px", fontSize: "18px", color: "#122B23" }}>Understand</h3>
            <p style={{ margin: "0", fontSize: "15px" }}>We learn each requirement first.</p>
          </div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "38px", color: "#835C2E", lineHeight: "1" }}>02</div>
            <h3 style={{ margin: "14px 0 4px", fontSize: "18px", color: "#122B23" }}>Source</h3>
            <p style={{ margin: "0", fontSize: "15px" }}>We propose suitable supply options.</p>
          </div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "38px", color: "#835C2E", lineHeight: "1" }}>03</div>
            <h3 style={{ margin: "14px 0 4px", fontSize: "18px", color: "#122B23" }}>Coordinate</h3>
            <p style={{ margin: "0", fontSize: "15px" }}>We align product information and terms.</p>
          </div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "38px", color: "#835C2E", lineHeight: "1" }}>04</div>
            <h3 style={{ margin: "14px 0 4px", fontSize: "18px", color: "#122B23" }}>Connect</h3>
            <p style={{ margin: "0", fontSize: "15px" }}>We link buyers and suppliers clearly.</p>
          </div>
        </div>
      </section>
      {/* ================= WHO WE ARE ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "128px 24px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "64px",
      }}>
        <div style={{
          flex: "1 1 440px",
          minWidth: "0",
          position: "relative",
        }}>
          <div style={{ position: "absolute", left: "-14px", top: "-14px", width: "110px", height: "110px", borderLeft: "1px solid #B58B58", borderTop: "1px solid #B58B58" }} />
          <img src="/images/about-hero.jpg" alt="Aerial view of a container port" style={{ display: "block", width: "100%", height: "460px", objectFit: "cover" }} />
          <div style={{
            position: "absolute",
            left: "22px",
            bottom: "22px",
            background: "#FFFDF8",
            borderRadius: "8px",
            padding: "16px 22px",
            display: "flex",
            alignItems: "center",
            gap: "14px",
            boxShadow: "0 18px 36px rgba(18,43,35,0.25)",
          }}>
            <div style={{ width: "50px", height: "50px", borderRadius: "6px", background: "#1A3D32", color: "#E3C99B", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display', serif", fontSize: "22px" }}><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", borderRadius: "6px" }} /></div>
            <div style={{ lineHeight: "1.4" }}>
              <div style={{ color: "#122B23", fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em" }}>HARSA REKA NIAGA</div>
              <div style={{ color: "#5C6963", fontSize: "12px", letterSpacing: "0.18em" }}>SOURCING & TRADE</div>
            </div>
          </div>
        </div>
        <div style={{
          flex: "1 1 440px",
          minWidth: "0",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "20px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", color: "#835C2E", fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em" }}><span style={{ width: "32px", height: "1px", background: "#835C2E" }} />WHO WE ARE</div>
          <h2 style={{ margin: "0 0 4px", fontFamily: "'Playfair Display', serif", fontWeight: "500", fontSize: "clamp(34px, 4vw, 48px)", lineHeight: "1.16", color: "#122B23", textWrap: "balance" }}>A Partner in Sourcing & Trade.</h2>
          <p style={{ margin: "0" }}>Harsa Reka Niaga is a sourcing and trade partner focused on connecting buyers with suitable suppliers and facilitating trade opportunities. We support the process through supplier coordination, product information alignment, and clear communication.</p>
          <p style={{ margin: "0" }}>Our approach is grounded in understanding each requirement before proposing potential supply options. We aim to build relationships that are practical, transparent, and mutually beneficial.</p>
          <ul style={{
            listStyle: "none",
            margin: "0",
            padding: "0",
            color: "#122B23",
            fontSize: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}>
            <li style={{ display: "flex", gap: "14px" }}><span style={{ color: "#B58B58" }}>—</span>Requirement-first understanding before sourcing options</li>
            <li style={{ display: "flex", gap: "14px" }}><span style={{ color: "#B58B58" }}>—</span>Clear communication between buyers and suppliers</li>
            <li style={{ display: "flex", gap: "14px" }}><span style={{ color: "#B58B58" }}>—</span>Value-driven coordination from inquiry to connection</li>
          </ul>
          <Link className="btn" href="/contact" style={{ marginTop: "8px", background: "#1A3D32", color: "#FFFFFF", fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em", padding: "15px 28px" }}>LET'S CONNECT</Link>
        </div>
      </section>
      {/* ================= PRINCIPLES ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "0 24px 128px",
      }}>
        <h2 style={{ margin: "0 0 40px", fontFamily: "'Playfair Display', serif", fontWeight: "400", fontSize: "46px", lineHeight: "1.2", color: "#122B23" }}>What guides our work</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: "24px",
        }}>
          <div className="card" style={{
            position: "relative",
            height: "420px",
            borderRadius: "20px",
            overflow: "hidden",
            background: "#122B23",
          }}>
            <img src="/images/about-integrity.jpg" alt="Handshake" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(10,30,23,0) 25%, rgba(10,30,23,0.95) 78%)" }} />
            <div style={{
              position: "absolute",
              left: "28px",
              right: "28px",
              bottom: "28px",
            }}>
              <div style={{ color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>INTEGRITY</div>
              <h3 style={{ margin: "8px 0", fontFamily: "'Playfair Display', serif", fontWeight: "500", fontSize: "27px", lineHeight: "1.25", color: "#FFFFFF" }}>Honest Communication</h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#E2E9E5" }}>Communicating honestly and respecting agreed terms.</p>
            </div>
          </div>
          <div className="card" style={{
            position: "relative",
            height: "420px",
            borderRadius: "20px",
            overflow: "hidden",
            background: "#122B23",
          }}>
            <img src="/images/about-transparency.jpg" alt="Reviewing documents" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(10,30,23,0) 25%, rgba(10,30,23,0.95) 78%)" }} />
            <div style={{
              position: "absolute",
              left: "28px",
              right: "28px",
              bottom: "28px",
            }}>
              <div style={{ color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>TRANSPARENCY</div>
              <h3 style={{ margin: "8px 0", fontFamily: "'Playfair Display', serif", fontWeight: "500", fontSize: "27px", lineHeight: "1.25", color: "#FFFFFF" }}>Clear Processes</h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#E2E9E5" }}>Making product information, pricing basis, and transactions clear.</p>
            </div>
          </div>
          <div className="card" style={{
            position: "relative",
            height: "420px",
            borderRadius: "20px",
            overflow: "hidden",
            background: "#122B23",
          }}>
            <img src="/images/about-collaboration.jpg" alt="Team meeting" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(10,30,23,0) 25%, rgba(10,30,23,0.95) 78%)" }} />
            <div style={{
              position: "absolute",
              left: "28px",
              right: "28px",
              bottom: "28px",
            }}>
              <div style={{ color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>COLLABORATION</div>
              <h3 style={{ margin: "8px 0", fontFamily: "'Playfair Display', serif", fontWeight: "500", fontSize: "27px", lineHeight: "1.25", color: "#FFFFFF" }}>Productive Connections</h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#E2E9E5" }}>Linking buyers, suppliers, and trade partners.</p>
            </div>
          </div>
        </div>
      </section>
      {/* ================= LEADERSHIP ================= */}
      <section style={{ background: "#122B23" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "112px 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "48px",
        }}>
          <div style={{
            flex: "1 1 280px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}>
            <div style={{ color: "#E3C99B", fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em" }}>OUR LEADERSHIP</div>
            <h2 style={{ margin: "0", fontFamily: "'Playfair Display', serif", fontWeight: "400", fontSize: "52px", lineHeight: "1.12", color: "#FFFFFF" }}>Meet our <em style={{ color: "#E3C99B" }}>founders</em></h2>
            <p style={{ margin: "0", color: "#C9D4CE" }}>The people behind Harsa Reka Niaga, bringing together sourcing experience and trade coordination.</p>
          </div>
          <div style={{
            flex: "3 1 600px",
            minWidth: "0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "28px",
          }}>
            <div>
              <div style={{ width: "100%", aspectRatio: "4 / 5", borderRadius: "200px 200px 16px 16px", background: "#21453A", overflow: "hidden" }}>
                <img src="/images/ceo.jpg" alt="Foto CEO Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", display: "block" }} />
              </div>
              <h3 style={{ margin: "22px 0 2px", fontFamily: "'Playfair Display', serif", fontWeight: "500", fontSize: "28px", color: "#FFFFFF" }}>Nama CEO</h3>
              <div style={{ color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.18em" }}>CO-FOUNDER & CEO</div>
            </div>
            <div className="founder-offset" style={{ paddingTop: "56px" }}>
              <div style={{ width: "100%", aspectRatio: "4 / 5", borderRadius: "200px 200px 16px 16px", background: "#21453A", overflow: "hidden" }}>
                <img src="/images/coo.jpg" alt="Foto COO Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%", display: "block" }} />
              </div>
              <h3 style={{ margin: "22px 0 2px", fontFamily: "'Playfair Display', serif", fontWeight: "500", fontSize: "28px", color: "#FFFFFF" }}>Nama COO</h3>
              <div style={{ color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.18em" }}>CO-FOUNDER & COO</div>
            </div>
          </div>
        </div>
      </section>
      {/* ================= LONG-TERM VALUE ================= */}
      <section style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "120px 24px",
        textAlign: "center",
      }}>
        <div style={{ color: "#835C2E", fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em" }}>CREATING LONG-TERM VALUE</div>
        <p style={{ margin: "28px 0 0", fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "clamp(26px, 3.4vw, 38px)", lineHeight: "1.45", color: "#122B23", textWrap: "balance" }}>We aim to grow as a dependable sourcing and trade partner, supporting responsible domestic and international trade.</p>
      </section>
      {/* ================= CTA ================= */}
      <section id="contact" style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "0 24px 96px",
      }}>
        <div className="cta-box" style={{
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
            <h2 style={{ margin: "0 0 10px", fontFamily: "'Playfair Display', serif", fontWeight: "500", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: "1.18", color: "#122B23" }}>Ready to start a conversation?</h2>
            <p style={{ margin: "0", color: "#263B33" }}>Tell us what your business needs.</p>
          </div>
          <Link className="btn" href="/contact" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", padding: "18px 36px", borderRadius: "999px" }}>Contact Harsa →</Link>
        </div>
      </section>
      {/* ================= FOOTER ================= */}
      <footer style={{
        background: "#0E241D",
        color: "#C9D4CE",
        fontSize: "15px",
      }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "56px 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "32px",
          justifyContent: "space-between",
        }}>
          <div>
            <Link href="/" style={{ color: "#FFFFFF", fontFamily: "'Playfair Display', serif", fontSize: "24px" }}>Harsa Reka Niaga</Link>
            <div>Sourcing & Trade</div>
          </div>
          <div>
            <div style={{ color: "#E3C99B", fontWeight: "700" }}>Solutions</div>
            <div><Link href="/solutions">Sourcing & Procurement</Link></div>
            <div><Link href="/solutions">Trade Brokerage</Link></div>
            <div><Link href="/solutions">Sales Representation</Link></div>
            <div><Link href="/solutions">Trade Coordination</Link></div>
          </div>
          <div>
            <div style={{ color: "#E3C99B", fontWeight: "700" }}>Contact</div>
            <div><Link href="/contact">Contact us</Link></div>
            <div><Link href="/contact">Business Inquiry</Link></div>
            <div>Indonesia</div>
          </div>
          <div>© 2026 Harsa Reka Niaga</div>
        </div>
      </footer>
    </div>
  );
}
