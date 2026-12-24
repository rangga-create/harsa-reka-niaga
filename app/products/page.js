import Link from "next/link";
import { PRODUCT_CATEGORIES, productsByCategory, inquiryProductParam } from "../../lib/products";
export const metadata = { title: "Products", description: "Harsa Reka Niaga — Available products that may be sourced through our supplier network: shelled corn, corn flour, garlic, soybean meal, palm kernel meal, wood pellets, and biomass. Availability, specifications, and volumes are confirmed per inquiry." };

export default function ProductsPage() {
  return (
    <div className="pg-products" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      {/* ================= HERO ================= */}
      <section style={{ position: "relative", background: "#0E241D" }}>
        <img src="/images/products-hero.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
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
            <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "14px", fontWeight: "500" }}> <Link href="/" style={{ color: "#FFFFFF" }}>Home</Link> <Link href="/about" style={{ color: "#FFFFFF" }}>About Us</Link> <Link href="/solutions" style={{ color: "#FFFFFF" }}>Our Solutions</Link> <Link href="/products" aria-current="page" style={{ color: "#E3C99B", borderBottom: "2px solid #E3C99B" }}>Products</Link> <Link href="/documentation" style={{ color: "#FFFFFF" }}>Documentation</Link> </nav>
            <a className="btn" href="#inquiry" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "14px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</a>
          </header>
          <div id="top" className="rise" style={{
            padding: "112px 0 128px",
            maxWidth: "920px",
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}><span style={{ width: "48px", height: "1px", background: "#E3C99B" }} />OUR PRODUCT CATEGORIES</div>
            <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(50px, 8.4vw, 112px)", lineHeight: "0.98", color: "#FFFFFF" }}>Supply categories <em style={{ color: "#E3C99B" }}>across markets.</em></h1>
            <p style={{ margin: "0", maxWidth: "560px", color: "#E2E9E5", fontSize: "19px" }}>See the products currently available through our supplier network — from shelled corn and feed ingredients to wood pellets and biomass. Availability, specifications, and volumes are confirmed per inquiry.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}> <a className="btn" href="#available" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "15px", padding: "16px 32px", borderRadius: "999px" }}>See available products ↓</a> <a className="btn" href="#inquiry" style={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.55)", fontWeight: "700", fontSize: "15px", padding: "15px 32px", borderRadius: "999px" }}>Send a requirement</a> </div>
          </div>
        </div>
      </section>
      {/* ================= TICKER ================= */}
      <section style={{ background: "#E3C99B" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto", padding: "28px 24px", overflow: "hidden", fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "28px", color: "#122B23" }}>
          <div className="ticker-track">
            <span>Shelled Corn</span><span aria-hidden="true">✦</span><span>Corn Flour</span><span aria-hidden="true">✦</span><span>Garlic</span><span aria-hidden="true">✦</span><span>Soybean Meal</span><span aria-hidden="true">✦</span><span>Palm Kernel Meal</span><span aria-hidden="true">✦</span><span>Wood Pellet</span><span aria-hidden="true">✦</span><span>Biomass</span><span aria-hidden="true">✦</span>
            <span aria-hidden="true">Shelled Corn</span><span aria-hidden="true">✦</span><span aria-hidden="true">Corn Flour</span><span aria-hidden="true">✦</span><span aria-hidden="true">Garlic</span><span aria-hidden="true">✦</span><span aria-hidden="true">Soybean Meal</span><span aria-hidden="true">✦</span><span aria-hidden="true">Palm Kernel Meal</span><span aria-hidden="true">✦</span><span aria-hidden="true">Wood Pellet</span><span aria-hidden="true">✦</span><span aria-hidden="true">Biomass</span><span aria-hidden="true">✦</span>
          </div>
        </div>
      </section>
      {/* ================= AVAILABLE PRODUCTS ================= */}
      <section id="available" style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "96px 24px 0",
      }}>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          gap: "32px",
        }}>
          <div style={{ flex: "2 1 540px", minWidth: "0" }}>
            <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>AVAILABLE PRODUCTS</div>
            <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 5.6vw, 76px)", lineHeight: "1.06", color: "#122B23" }}>What you can <em style={{ color: "#835C2E" }}>source now</em></h2>
          </div>
          <p style={{ flex: "1 1 300px", margin: "0" }}>Products below can be sourced through our supplier network. The status confirms the product is available to inquire — specifications, volumes, and pricing are confirmed per inquiry.</p>
        </div>
        {PRODUCT_CATEGORIES.map((cat) => (
          <div key={cat.key} style={{ marginTop: "64px" }}>
            <h3 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "32px", lineHeight: "1.15", color: "#122B23" }}>{cat.label} <span style={{ color: "#835C2E", fontSize: "18px" }}>· {productsByCategory(cat.key).length} products</span></h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
              marginTop: "24px",
            }}>
              {productsByCategory(cat.key).map((p) => (
                <article key={p.slug} id={p.slug} style={{
                  background: "#FFFFFF",
                  border: "1px solid #E6DFCF",
                  borderRadius: "20px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}>
                  <div className="pic" style={{ height: "210px", position: "relative" }}>
                    <img src={p.image} alt={p.imageAlt} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
                    <span style={{ position: "absolute", top: "16px", left: "16px", background: "#122B23", color: "#E3C99B", fontSize: "11px", fontWeight: "700", letterSpacing: "0.14em", padding: "7px 14px", borderRadius: "999px" }}>● {p.status.toUpperCase()}</span>
                  </div>
                  <div style={{
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    flex: "1",
                  }}>
                    <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>{cat.label.toUpperCase()}</div>
                    <h4 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.15", color: "#122B23" }}>{p.name} <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", fontWeight: "500", color: "#7A857E" }}>/ {p.aliasId}</span></h4>
                    <p style={{ margin: "0 0 18px", fontSize: "15px", flex: "1" }}>{p.description}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "22px", fontSize: "12px", fontWeight: "700", color: "#122B23" }}>
                      {p.highlights.map((h) => (<span key={h} style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "5px 13px" }}>{h}</span>))}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                      <Link href={`/inquiry?product=${inquiryProductParam(p)}`} style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>ASK ABOUT THIS →</Link>
                      {p.detailHref && (<Link href={p.detailHref} style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#835C2E" }}>VIEW DETAIL →</Link>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>
      {/* ================= CATEGORIES ================= */}
      <section id="categories" style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "120px 24px 104px",
        display: "flex",
        flexDirection: "column",
        gap: "96px",
      }}>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          gap: "32px",
        }}>
          <div style={{ flex: "2 1 540px", minWidth: "0" }}>
            <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>PRODUCT PORTFOLIO</div>
            <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 5.6vw, 76px)", lineHeight: "1.06", color: "#122B23" }}>Explore our <em style={{ color: "#835C2E" }}>categories</em></h2>
          </div>
          <p style={{ flex: "1 1 300px", margin: "0" }}>Five core categories, plus custom sourcing for requirements that fall outside them.</p>
        </div>
        <article style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "64px",
        }}>
          <div className="pic cat-pic" style={{ flex: "1 1 440px", minWidth: "0", height: "420px", borderRadius: "240px 240px 20px 20px" }}><img src="/images/products-agricultural.jpg" alt="Fresh corn" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
          <div style={{ flex: "1 1 440px", minWidth: "0" }}>
            <div className="cat-num" style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "88px", lineHeight: "1", color: "#B58B58" }}>01</div>
            <h3 style={{ margin: "12px 0 16px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.1", color: "#122B23" }}>Agricultural Products</h3>
            <p style={{ margin: "0 0 20px" }}>Shelled corn, corn flour, garlic, and selected agricultural commodities.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "28px", fontSize: "13px", fontWeight: "700", color: "#122B23" }}><span style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px" }}>Shelled Corn · Jagung Pipil</span><span style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px" }}>Corn Flour · Tepung Jagung</span><span style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px" }}>Garlic · Bawang Putih</span></div>
            <Link href="/inquiry?product=Agricultural%20Products" style={{ fontWeight: "700", color: "#122B23", borderBottom: "2px solid #B58B58", paddingBottom: "4px" }}>Ask about this →</Link> <Link href="/products/agricultural" style={{ fontWeight: "700", color: "#122B23", borderBottom: "2px solid #B58B58", paddingBottom: "4px", marginLeft: "18px" }}>View category →</Link>
          </div>
        </article>
        <article style={{
          display: "flex",
          flexWrap: "wrap-reverse",
          alignItems: "center",
          gap: "64px",
        }}>
          <div style={{ flex: "1 1 440px", minWidth: "0" }}>
            <div className="cat-num" style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "88px", lineHeight: "1", color: "#B58B58" }}>02</div>
            <h3 style={{ margin: "12px 0 16px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.1", color: "#122B23" }}>Feed Ingredients</h3>
            <p style={{ margin: "0 0 20px" }}>Soybean meal (bungkil kedelai) and palm kernel meal (bungkil sawit), subject to specification and availability.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "28px", fontSize: "13px", fontWeight: "700", color: "#122B23" }}><span style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px" }}>Soybean meal</span><span style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px" }}>Palm kernel meal</span></div>
            <Link href="/inquiry?product=Feed%20Ingredients" style={{ fontWeight: "700", color: "#122B23", borderBottom: "2px solid #B58B58", paddingBottom: "4px" }}>Ask about this →</Link>
          </div>
          <div className="pic cat-pic" style={{ flex: "1 1 440px", minWidth: "0", height: "420px", borderRadius: "240px 240px 20px 20px" }}><img src="/images/products-feed.jpg" alt="Workers harvesting in a field" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
        </article>
        <article style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "64px",
        }}>
          <div className="pic cat-pic" style={{ flex: "1 1 440px", minWidth: "0", height: "420px", borderRadius: "240px 240px 20px 20px" }}><img src="/images/products-plantation.jpg" alt="Field at sunset" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
          <div style={{ flex: "1 1 440px", minWidth: "0" }}>
            <div className="cat-num" style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "88px", lineHeight: "1", color: "#B58B58" }}>03</div>
            <h3 style={{ margin: "12px 0 16px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.1", color: "#122B23" }}>Plantation Products</h3>
            <p style={{ margin: "0 0 28px" }}>Palm-derived products and other plantation-related commodities.</p>
            <Link href="/inquiry?product=Plantation%20Products" style={{ fontWeight: "700", color: "#122B23", borderBottom: "2px solid #B58B58", paddingBottom: "4px" }}>Ask about this →</Link>
          </div>
        </article>
        <article style={{
          display: "flex",
          flexWrap: "wrap-reverse",
          alignItems: "center",
          gap: "64px",
        }}>
          <div style={{ flex: "1 1 440px", minWidth: "0" }}>
            <div className="cat-num" style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "88px", lineHeight: "1", color: "#B58B58" }}>04</div>
            <h3 style={{ margin: "12px 0 16px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.1", color: "#122B23" }}>Biomass & By-products</h3>
            <p style={{ margin: "0 0 28px" }}>Wood pellets and selected biomass materials, based on buyer requirements.</p>
            <Link href="/inquiry?product=Biomass" style={{ fontWeight: "700", color: "#122B23", borderBottom: "2px solid #B58B58", paddingBottom: "4px" }}>Ask about this →</Link>
          </div>
          <div className="pic cat-pic" style={{ flex: "1 1 440px", minWidth: "0", height: "420px", borderRadius: "240px 240px 20px 20px" }}><img src="/images/products-biomass.jpg" alt="Warehouse stock" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
        </article>
        <article style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "64px",
        }}>
          <div className="pic cat-pic" style={{ flex: "1 1 440px", minWidth: "0", height: "420px", borderRadius: "240px 240px 20px 20px" }}><img src="/images/products-industrial.jpg" alt="Industrial plant" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
          <div style={{ flex: "1 1 440px", minWidth: "0" }}>
            <div className="cat-num" style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "88px", lineHeight: "1", color: "#B58B58" }}>05</div>
            <h3 style={{ margin: "12px 0 16px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.1", color: "#122B23" }}>Industrial Materials</h3>
            <p style={{ margin: "0 0 28px" }}>Raw materials and industrial supply requirements through sourcing coordination.</p>
            <Link href="/inquiry?product=Industrial%20Materials" style={{ fontWeight: "700", color: "#122B23", borderBottom: "2px solid #B58B58", paddingBottom: "4px" }}>Ask about this →</Link>
          </div>
        </article>
        <p style={{ margin: "0", paddingTop: "24px", borderTop: "1px solid #E0D4BA", fontSize: "15px" }}>Note: Products listed under &ldquo;What you can source now&rdquo; above can be sourced through our supplier network. This page is not a live stock list — every inquiry is subject to supplier confirmation, product verification, specifications, volumes, and agreed commercial terms.</p>
      </section>
      {/* ================= INQUIRY ================= */}
      <section id="inquiry" style={{ background: "#122B23" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "112px 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "64px",
          alignItems: "center",
        }}>
          <div style={{
            flex: "1 1 460px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "22px",
          }}>
            <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em", color: "#E3C99B" }}>OTHER REQUIREMENTS</div>
            <h2 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(38px, 5vw, 68px)", lineHeight: "1.08", color: "#FFFFFF" }}>Looking for <em style={{ color: "#E3C99B" }}>something else?</em></h2>
            <p style={{ margin: "0", color: "#C9D4CE" }}>Share the details and we can explore possible sources.</p>
            <Link className="btn" href="/inquiry?service=A%20product%20requirement" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "15px", padding: "16px 32px", borderRadius: "999px" }}>Send your requirement →</Link>
          </div>
          <div style={{
            flex: "1 1 380px",
            minWidth: "0",
            color: "#FFFFFF",
            fontFamily: "'Fraunces', serif",
            fontSize: "23px",
          }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: "700", color: "#E3C99B", paddingBottom: "12px" }}>Helpful to include</div>
            <div style={{ padding: "18px 0", borderTop: "1px solid #35564A" }}>Commodity or product name</div>
            <div style={{ padding: "18px 0", borderTop: "1px solid #35564A" }}>Specification or grade</div>
            <div style={{ padding: "18px 0", borderTop: "1px solid #35564A" }}>Estimated volume and frequency</div>
            <div style={{ padding: "18px 0", borderTop: "1px solid #35564A", borderBottom: "1px solid #35564A" }}>Delivery destination and timeline</div>
          </div>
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
