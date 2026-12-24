import Link from "next/link";
import HomeSearch from "../components/HomeSearch";
import HomeHero from "../components/HomeHero";
import newsData from "./insights/news-data.json";
import { PRODUCTS } from "../lib/products";

const FEATURED_SLUGS = ["shelled-corn", "soybean-meal", "palm-kernel-meal", "wood-pellet"];
const featuredProducts = FEATURED_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(Boolean);

export const metadata = { title: "Home | Harsa Reka Niaga", description: "Harsa Reka Niaga - Trusted Sourcing & Trade Partner" };

function formatNewsDate(iso) {
  try {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
  } catch {
    return "";
  }
}

function newsLabel(a) {
  const t = `${a.title} ${a.summary || ""}`.toLowerCase();
  if (/ekspor|export/.test(t) && /impor|import/.test(t)) return "EKSPOR & IMPOR";
  if (/bea cukai|kepabeanan|customs|INSW|logistik|kebijakan|perdagangan|regulas/.test(t)) return "KEBIJAKAN & LOGISTIK";
  if (/impor|import/.test(t)) return "IMPOR";
  if (/ekspor|export/.test(t)) return "EKSPOR";
  return "BERITA LAINNYA";
}

export default function HomePage() {
  return (
    <>
      <main className="pg-home">
        <HomeHero />
        <section className="rec">
          <div className="wrap">
            <div className="rec-head">
              <h2>Recommended Products to Source</h2>
              <Link className="seeall" href="/products">See All</Link>
            </div>
            <div className="rec-grid">
              {featuredProducts.map((p) => (
                <article className="rec-card" key={p.slug}>
                  <Link href={`/products#${p.slug}`} aria-label={`View ${p.name} (${p.aliasId})`} style={{ position: "absolute", inset: "0", zIndex: 1 }}>
                    <img src={p.image} alt={p.imageAlt} />
                    <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", zIndex: 2, color: "#FFFFFF", fontFamily: "'Playfair Display', serif", fontSize: "24px", lineHeight: "1.15", textShadow: "0 1px 12px rgba(0,0,0,.55), 0 1px 3px rgba(0,0,0,.65)" }}>
                      {p.name}
                      <span style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: "700", color: "#E3C99B", marginTop: "5px", textShadow: "0 1px 8px rgba(0,0,0,.7), 0 1px 3px rgba(0,0,0,.7)" }}>{p.aliasId} · View product →</span>
                    </span>
                  </Link>
                  <span className="badge">{p.status}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Marquee band horizontal — berjalan ke kiri, berlawanan arah kapal di footer */}
        <section aria-hidden="true" style={{ background: "#122B23", overflow: "hidden", padding: "20px 0" }}>
          <div className="ticker-track" style={{ animationDuration: "38s", fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "24px", color: "#E3C99B" }}>
            <span>Agriculture</span><span>✦</span><span>Animal Feed</span><span>✦</span><span>Plantation</span><span>✦</span><span>Biomass</span><span>✦</span><span>Industrial Materials</span><span>✦</span><span>Sourcing &amp; Trade</span><span>✦</span>
            <span>Agriculture</span><span>✦</span><span>Animal Feed</span><span>✦</span><span>Plantation</span><span>✦</span><span>Biomass</span><span>✦</span><span>Industrial Materials</span><span>✦</span><span>Sourcing &amp; Trade</span><span>✦</span>
          </div>
        </section>
        <section className="section white">
          <div className="wrap about-grid">
            <div className="photo-wrap"> <img className="photo" src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&amp;fit=crop&amp;w=1200&amp;q=80" alt="Trade and logistics coordination" /> </div>
            <div className="about-copy">
              <div className="kicker">About Harsa Reka Niaga</div>
              <h2>Building Connections.<br />Creating Opportunities.</h2>
              <p>We are a sourcing and trade partner focused on connecting business requirements with suitable suppliers and market opportunities. Our work is grounded in clarity, responsiveness, and practical coordination.</p>
              <ul className="check-list">
                <li>Requirement-first understanding before sourcing options</li>
                <li>Clear communication between buyers and suppliers</li>
                <li>Value-driven coordination from inquiry to connection</li>
              </ul>
              <Link className="btn btn-dark" href="/about">More About Us</Link>
            </div>
          </div>
        </section>
        <section className="section solutions" id="solutions">
          <div className="wrap">
            <div className="kicker">How We Support Your Business</div>
            <h2>Our Sourcing & Trade Solutions</h2>
            <p className="lead">Connecting buyers and suppliers through trusted trade solutions.</p>
            <div className="sol-grid">
              <article className="sol-card">
                <div className="sol-media"> <img src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Warehouse worker managing inventory" /> </div>
                <span className="sol-badge">01</span>
                <div className="sol-body">
                  <h3>Sourcing & Procurement</h3>
                  <p>Identifying and connecting buyers with suitable suppliers based on quality, volume, and pricing.</p>
                  <Link className="sol-arrow" href="/solutions" aria-label="Explore Sourcing and Procurement"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                </div>
              </article>
              <article className="sol-card">
                <div className="sol-media"> <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Business handshake at port" /> </div>
                <span className="sol-badge">02</span>
                <div className="sol-body">
                  <h3>Trade Brokerage</h3>
                  <p>Facilitating buyer-supplier introductions and supporting transparent communication.</p>
                  <Link className="sol-arrow" href="/solutions" aria-label="Explore Trade Brokerage"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                </div>
              </article>
              <article className="sol-card">
                <div className="sol-media"> <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Business presentation with market data" /> </div>
                <span className="sol-badge">03</span>
                <div className="sol-body">
                  <h3>Sales Representation</h3>
                  <p>Representing suppliers to reach new markets and build business opportunities.</p>
                  <Link className="sol-arrow" href="/solutions" aria-label="Explore Sales Representation"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                </div>
              </article>
              <article className="sol-card">
                <div className="sol-media"> <img src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Container terminal and logistics coordination" /> </div>
                <span className="sol-badge">04</span>
                <div className="sol-body">
                  <h3>Trade Coordination</h3>
                  <p>Coordinating specifications, documentation, and delivery arrangements.</p>
                  <Link className="sol-arrow" href="/solutions" aria-label="Explore Trade Coordination"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                </div>
              </article>
            </div>
            <div className="sol-cta"> <Link className="btn btn-primary" href="/solutions">Explore Our Services →</Link> </div>
          </div>
        </section>
        <section className="section approach" id="approach">
          <div className="wrap">
            <div className="kicker">Our Working Approach</div>
            <h2>From Requirement to Connection</h2>
            <p className="lead">A simple, transparent process to help you find the right partners and solutions.</p>
            <div className="approach-grid">
              <article className="approach-step">
                <div className="approach-media"> <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Understanding business requirements" /> </div>
                <span className="approach-label">Step 01</span>
                <h3>Understand</h3>
                <p>We learn about your product specifications, target volume, and business needs.</p>
              </article>
              <article className="approach-step">
                <div className="approach-media"> <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Sourcing products in warehouse" /> </div>
                <span className="approach-label">Step 02</span>
                <h3>Source</h3>
                <p>We identify and evaluate potential suppliers that match your requirements.</p>
              </article>
              <article className="approach-step">
                <div className="approach-media"> <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Coordinating trade partnership" /> </div>
                <span className="approach-label">Step 03</span>
                <h3>Coordinate</h3>
                <p>We facilitate communication, quotations, and agreements between parties.</p>
              </article>
              <article className="approach-step">
                <div className="approach-media"> <img src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Container ship connection at port" /> </div>
                <span className="approach-label">Step 04</span>
                <h3>Connect</h3>
                <p>We help establish reliable connections to support ongoing trade partnerships.</p>
              </article>
            </div>
            <div className="approach-cta">
              <div className="cta-box">
                <div className="cta-copy">
                  <div className="kicker">Let's Build a Connection</div>
                  <h2>Have a Sourcing Requirement?</h2>
                  <p>Tell us what your business needs. We'll help explore suitable sourcing and trade opportunities with clarity and care.</p>
                </div>
                <div className="actions"> <Link className="btn btn-primary" href="/contact">Contact Harsa →</Link> </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 96px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginBottom: "28px" }}>
            <div>
              <div className="kicker">Insights &amp; News</div>
              <h2>Latest Trade Headlines</h2>
              <p className="lead">Indonesian export-import headlines, fetched automatically from news sources.</p>
            </div>
            <Link className="seeall" href="/insights">See All News</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {newsData.articles.slice(0, 3).map((a) => (
              <article key={a.slug} style={{ background: "#FFFFFF", border: "1px solid #E6DFCF", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <img src={a.image || "/images/documentation-hero.jpg"} alt={a.title} style={{ width: "100%", height: "170px", objectFit: "cover", borderRadius: "12px", display: "block" }} />
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>
                  <span>{newsLabel(a)}</span>
                  <span>{formatNewsDate(a.date)}</span>
                </div>
                <h3 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "22px", lineHeight: "1.25", color: "#122B23", flex: 1 }}>
                  <Link href={`/insights/${a.slug}`} style={{ color: "inherit" }}>{a.title}</Link>
                </h3>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#835C2E" }}>{a.source}</span>
                  <Link href={`/insights/${a.slug}`} style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>READ MORE →</Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="pg-home">
        <div className="wrap footgrid">
          <div>
            <Link className="brand" href="/"> <span className="monogram"><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></span> <span>HARSA REKA NIAGA<small>SOURCING & TRADE</small></span> </Link>
            <p>Connecting business needs with relevant supply sources and trade opportunities through transparent coordination and value-driven partnerships.</p>
          </div>
          <div>
            <h4>EXPLORE</h4>
            <Link href="/about">About Us</Link>
            <Link href="/solutions">Our Solutions</Link>
            <Link href="/products">Products</Link>
            <Link href="/documentation">Documentation</Link>
            <Link href="/insights">Insights &amp; News</Link>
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
            <Link href="/contact">Contact us</Link>
            <span>Indonesia</span>
          </div>
        </div>
        <div className="wrap copyright"> <span>© 2026 Harsa Reka Niaga. All rights reserved.</span> <span>Connecting Needs, Creating Value.</span> </div>
        <div aria-hidden="true" style={{
          position: "relative",
          height: "150px",
          overflow: "hidden",
          borderTop: "1px solid #2C473D",
        }}>
          <svg className="motif-drift" viewBox="0 0 1200 60" preserveAspectRatio="none" style={{ position: "absolute", left: "0", bottom: "8px", width: "200%", height: "26px", opacity: ".8" }}><path d="M0 34 Q75 14 150 34 T300 34 T450 34 T600 34 T750 34 T900 34 T1050 34 T1200 34 V60 H0 Z" fill="#17503F" /><path d="M0 34 Q75 14 150 34 T300 34 T450 34 T600 34 T750 34 T900 34 T1050 34 T1200 34" fill="none" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="2" /></svg>
          <svg className="motif-drift" viewBox="0 0 1200 60" preserveAspectRatio="none" style={{ position: "absolute", left: "0", bottom: "0", width: "200%", height: "22px", animationDuration: "6s" }}><defs><linearGradient id="hm-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#155243" /><stop offset="1" stopColor="#07231C" /></linearGradient></defs><path d="M0 40 Q75 20 150 40 T300 40 T450 40 T600 40 T750 40 T900 40 T1050 40 T1200 40 V60 H0 Z" fill="url(#hm-grad)" /><path d="M0 40 Q75 20 150 40 T300 40 T450 40 T600 40 T750 40 T900 40 T1050 40 T1200 40" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="2" /></svg>
          <div className="motif-sail" style={{
            position: "absolute",
            left: "0",
            bottom: "8px",
            width: "min(380px,80vw)",
            opacity: ".9",
          }}>
            <div className="motif-bob"> <svg viewBox="0 0 460 170" style={{ display: "block", width: "100%", height: "auto" }}> <defs><pattern id="hm-cont" width="7" height="24" patternUnits="userSpaceOnUse"><line x1="1" y1="0" x2="1" y2="24" stroke="rgba(0,0,0,.22)" strokeWidth="2" /></pattern></defs> <ellipse cx="250" cy="146" rx="180" ry="7" fill="#000000" opacity=".28" /> <path d="M72 138 C44 144 18 148 4 146 C22 136 46 132 72 132 Z" fill="#FFFFFF" opacity=".25" /> <path d="M70 100 H438 L392 120 H92 Z" fill="#17323E" /> <path d="M92 120 H392 L360 138 H118 Z" fill="#6E2B20" /> <path d="M88 117 H396 L392 121 H92 Z" fill="#E3C99B" opacity=".75" /> <rect x="66" y="94" width="374" height="7" fill="#0C1F28" /> <rect x="150" y="70" width="52" height="24" fill="#7A4A2B" stroke="rgba(0,0,0,.25)" /> <rect x="205" y="70" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="260" y="70" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="315" y="70" width="52" height="24" fill="#8A6D3B" stroke="rgba(0,0,0,.25)" /> <rect x="370" y="70" width="52" height="24" fill="#5B3A4A" stroke="rgba(0,0,0,.25)" /> <rect x="177" y="44" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="232" y="44" width="52" height="24" fill="#7A4A2B" stroke="rgba(0,0,0,.25)" /> <rect x="287" y="44" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="342" y="44" width="52" height="24" fill="#8A6D3B" stroke="rgba(0,0,0,.25)" /> <rect x="204" y="18" width="52" height="24" fill="#2F5D5A" stroke="rgba(0,0,0,.25)" /> <rect x="259" y="18" width="52" height="24" fill="#5B3A4A" stroke="rgba(0,0,0,.25)" /> <rect x="314" y="18" width="52" height="24" fill="#33475B" stroke="rgba(0,0,0,.25)" /> <rect x="150" y="70" width="272" height="24" fill="url(#hm-cont)" /> <rect x="177" y="44" width="217" height="24" fill="url(#hm-cont)" /> <rect x="204" y="18" width="162" height="24" fill="url(#hm-cont)" /> <rect x="60" y="36" width="20" height="58" fill="#8A4B2F" /> <rect x="60" y="36" width="20" height="8" fill="#122B23" /> <rect x="82" y="50" width="56" height="44" fill="#D9D2BF" /> <rect x="72" y="44" width="76" height="8" fill="#C9C0A8" /> <rect x="82" y="58" width="56" height="9" fill="#122B23" /> <rect x="92" y="32" width="36" height="12" fill="#D9D2BF" /> <rect x="92" y="36" width="36" height="5" fill="#122B23" /> <line x1="110" y1="32" x2="110" y2="14" stroke="#D9D2BF" strokeWidth="3" /> <rect x="94" y="12" width="32" height="4" rx="2" fill="#D9D2BF" /> <line x1="424" y1="94" x2="424" y2="72" stroke="#9FB3AA" strokeWidth="3" /> <path d="M396 140 Q428 146 450 136" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="3" /> </svg> </div>
          </div>
        </div>
      </footer>
    </>
  );
}
