import Link from "next/link";
export const metadata = { title: "Agricultural Products", description: "Harsa Reka Niaga — Shelled corn (jagung pipil), corn flour (tepung jagung), and garlic (bawang putih), sourced through our supplier network and confirmed per inquiry." };

export default function ProductCategoryAgriculturalPage() {
  return (
    <div className="pg-agricultural" style={{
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
          <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "14px", fontWeight: "500" }}> <Link href="/" style={{ color: "#FFFFFF" }}>Home</Link> <Link href="/about" style={{ color: "#FFFFFF" }}>About Us</Link> <Link href="/solutions" style={{ color: "#FFFFFF" }}>Our Solutions</Link> <Link href="/products" aria-current="page" style={{ color: "#E3C99B", borderBottom: "2px solid #E3C99B" }}>Products</Link> <Link href="/documentation" style={{ color: "#FFFFFF" }}>Documentation</Link> </nav>
          <Link className="btn" href="/inquiry" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "14px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</Link>
        </div>
      </header>
      {/* ================= HERO ================= */}
      <section style={{ background: "#F2EBDD" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "56px 24px 72px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "48px",
        }}>
          <div style={{
            flex: "1 1 460px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: "14px" }}><Link href="/products">Products</Link> <span aria-hidden="true">/</span> <span style={{ color: "#122B23", fontWeight: "700" }}>Agricultural Products</span></nav>
            <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>AGRICULTURE</div>
            <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(44px, 6vw, 80px)", lineHeight: "1.02", color: "#122B23" }}>Agricultural <em style={{ color: "#835C2E" }}>products</em></h1>
            <p style={{ margin: "0", maxWidth: "520px" }}>Shelled corn (jagung pipil), corn flour (tepung jagung), and garlic (bawang putih), sourced through our supplier network and confirmed per inquiry.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", fontSize: "13px", fontWeight: "700", color: "#122B23" }}><Link href="/products/agricultural/corn" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px", color: "#122B23" }}>Shelled Corn</Link><Link href="/products#corn-flour" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px", color: "#122B23" }}>Corn Flour</Link><Link href="/products#garlic" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px", color: "#122B23" }}>Garlic</Link></div>
          </div>
          <div className="pic" style={{ flex: "1 1 460px", minWidth: "0", height: "420px", borderRadius: "240px 240px 20px 20px" }}><img src="/images/products-agricultural.jpg" alt="Fresh corn" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
        </div>
      </section>
      {/* ================= PRODUCTS IN THIS CATEGORY ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "96px 24px 104px",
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
            <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>IN THIS CATEGORY</div>
            <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(36px, 5vw, 64px)", lineHeight: "1.06", color: "#122B23" }}>Products <em style={{ color: "#835C2E" }}>to explore</em></h2>
          </div>
          <p style={{ flex: "1 1 300px", margin: "0" }}>Availability, specifications, and volumes are confirmed individually for every requirement.</p>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
        }}>
          <article style={{
            background: "#FFFFFF",
            border: "1px solid #E6DFCF",
            borderRadius: "20px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}>
            <div className="pic" style={{ height: "210px" }}><img src="/media/documentation/poster-08.jpg" alt="Shelled corn kernels in a warehouse" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              flex: "1",
            }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>AGRICULTURAL PRODUCTS</div>
              <h3 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.15", color: "#122B23" }}>Shelled Corn <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", fontWeight: "500", color: "#7A857E" }}>/ Jagung Pipil</span></h3>
              <p style={{ margin: "0 0 22px", fontSize: "15px", flex: "1" }}>Corn kernels that may be sourced through our supplier network, subject to specification and availability.</p>
              <Link href="/products/agricultural/corn" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>VIEW DETAIL →</Link>
            </div>
          </article>
          <article id="corn-flour" style={{
            background: "#FFFFFF",
            border: "1px solid #E6DFCF",
            borderRadius: "20px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}>
            <div className="pic" style={{ height: "210px" }}><img src="/media/documentation/poster-04.jpg" alt="Corn flour being poured into a sack" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              flex: "1",
            }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>AGRICULTURAL PRODUCTS</div>
              <h3 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.15", color: "#122B23" }}>Corn Flour <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", fontWeight: "500", color: "#7A857E" }}>/ Tepung Jagung</span></h3>
              <p style={{ margin: "0 0 22px", fontSize: "15px", flex: "1" }}>Ground corn flour based on buyer requirements, confirmed individually per inquiry.</p>
              <Link href="/inquiry?product=Corn%20Flour%20%28Tepung%20Jagung%29" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>ASK ABOUT THIS →</Link>
            </div>
          </article>
          <article id="garlic" style={{
            background: "#FFFFFF",
            border: "1px solid #E6DFCF",
            borderRadius: "20px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}>
            <div className="pic" style={{ height: "210px" }}><img src="/images/products-garlic.jpg" alt="Garlic bulb and clove" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              flex: "1",
            }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>AGRICULTURAL PRODUCTS</div>
              <h3 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.15", color: "#122B23" }}>Garlic <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", fontWeight: "500", color: "#7A857E" }}>/ Bawang Putih</span></h3>
              <p style={{ margin: "0 0 22px", fontSize: "15px", flex: "1" }}>Garlic bulbs based on buyer requirements, confirmed individually per inquiry.</p>
              <Link href="/inquiry?product=Garlic%20%28Bawang%20Putih%29" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>ASK ABOUT THIS →</Link>
            </div>
          </article>
        </div>
      </section>
      {/* ================= INQUIRY ================= */}
      <section id="inquiry" style={{ background: "#122B23" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "96px 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "48px",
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
            <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em", color: "#E3C99B" }}>AGRICULTURAL REQUIREMENTS</div>
            <h2 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(36px, 5vw, 64px)", lineHeight: "1.08", color: "#FFFFFF" }}>Looking for <em style={{ color: "#E3C99B" }}>something else?</em></h2>
            <p style={{ margin: "0", color: "#C9D4CE" }}>Share the details of your agricultural requirement and we can explore possible sources.</p>
            <Link className="btn" href="/inquiry?product=Agricultural%20Products" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "15px", padding: "16px 32px", borderRadius: "999px" }}>Send your requirement →</Link>
          </div>
          <div style={{
            flex: "1 1 380px",
            minWidth: "0",
            color: "#FFFFFF",
            fontFamily: "'Fraunces', serif",
            fontSize: "23px",
          }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: "700", color: "#E3C99B", paddingBottom: "12px" }}>Helpful to include</div>
            <div style={{ padding: "18px 0", borderTop: "1px solid #35564A" }}>Product or commodity name</div>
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
      </footer>
    </div>
  );
}
