import Link from "next/link";
export const metadata = { title: "Shelled Corn (Jagung Pipil)", description: "Harsa Reka Niaga — Shelled corn kernels (jagung pipil) that may be sourced through our supplier network. Specifications, volume, and terms are confirmed per inquiry." };

export default function ProductDetailCornPage() {
  return (
    <div className="pg-corn" style={{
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
      {/* ================= BREADCRUMB ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "40px 24px 0",
      }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: "14px" }}><Link href="/products">Products</Link> <span aria-hidden="true">/</span> <Link href="/products/agricultural">Agricultural Products</Link> <span aria-hidden="true">/</span> <span style={{ color: "#122B23", fontWeight: "700" }}>Shelled Corn</span></nav>
      </section>
      {/* ================= DETAIL ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "32px 24px 80px",
        display: "flex",
        flexWrap: "wrap",
        gap: "56px",
        alignItems: "flex-start",
      }}>
        <div style={{
          flex: "1 1 460px",
          minWidth: "0",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}>
          <div className="pic" style={{ height: "460px", borderRadius: "240px 240px 20px 20px" }}><img src="/media/documentation/poster-08.jpg" alt="Shelled corn kernels being poured in a warehouse" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "12px",
          }}>
            <div data-picture-slot="" style={{ width: "100%", aspectRatio: "4 / 3", borderRadius: "12px", background: "#E4DCCB", display: "flex", alignItems: "center", justifyContent: "center", color: "#4F4A3C", fontSize: "13px" }}>Foto 2</div>
            <div data-picture-slot="" style={{ width: "100%", aspectRatio: "4 / 3", borderRadius: "12px", background: "#E4DCCB", display: "flex", alignItems: "center", justifyContent: "center", color: "#4F4A3C", fontSize: "13px" }}>Foto 3</div>
            <div data-picture-slot="" style={{ width: "100%", aspectRatio: "4 / 3", borderRadius: "12px", background: "#E4DCCB", display: "flex", alignItems: "center", justifyContent: "center", color: "#4F4A3C", fontSize: "13px" }}>Foto 4</div>
          </div>
        </div>
        <div style={{
          flex: "1 1 460px",
          minWidth: "0",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "24px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}><span style={{ width: "48px", height: "1px", background: "#835C2E" }} />AGRICULTURAL PRODUCTS</div>
          <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(44px, 6vw, 72px)", lineHeight: "1.02", color: "#122B23" }}>Shelled Corn <span style={{ fontSize: "22px", color: "#835C2E" }}>/ Jagung Pipil</span></h1>
          <p style={{ margin: "0", fontSize: "17px" }}>Corn kernels that may be sourced through our supplier network. Specifications, volume, packaging, and delivery terms are confirmed individually for each requirement.</p>
          <div style={{ width: "100%", fontSize: "15px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "24px", padding: "14px 0", borderTop: "1px solid #E6DFCF" }}><span style={{ color: "#835C2E", fontWeight: "700", fontSize: "12px", letterSpacing: "0.16em" }}>SPECIFICATION / GRADE</span><span style={{ textAlign: "right" }}>Confirmed per inquiry</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "24px", padding: "14px 0", borderTop: "1px solid #E6DFCF" }}><span style={{ color: "#835C2E", fontWeight: "700", fontSize: "12px", letterSpacing: "0.16em" }}>MOISTURE & QUALITY</span><span style={{ textAlign: "right" }}>As agreed in quotation / COA</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "24px", padding: "14px 0", borderTop: "1px solid #E6DFCF" }}><span style={{ color: "#835C2E", fontWeight: "700", fontSize: "12px", letterSpacing: "0.16em" }}>PACKAGING</span><span style={{ textAlign: "right" }}>Per buyer requirement</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "24px", padding: "14px 0", borderTop: "1px solid #E6DFCF" }}><span style={{ color: "#835C2E", fontWeight: "700", fontSize: "12px", letterSpacing: "0.16em" }}>VOLUME / MOQ</span><span style={{ textAlign: "right" }}>Per inquiry</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "24px", padding: "14px 0", borderTop: "1px solid #E6DFCF" }}><span style={{ color: "#835C2E", fontWeight: "700", fontSize: "12px", letterSpacing: "0.16em" }}>ORIGIN & LOADING PORT</span><span style={{ textAlign: "right" }}>Confirmed per inquiry</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "24px", padding: "14px 0", borderTop: "1px solid #E6DFCF", borderBottom: "1px solid #E6DFCF" }}><span style={{ color: "#835C2E", fontWeight: "700", fontSize: "12px", letterSpacing: "0.16em" }}>LEAD TIME</span><span style={{ textAlign: "right" }}>Confirmed per inquiry</span></div>
          </div>
          <div id="inquiry" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}> <Link className="btn" href="/inquiry?product=Shelled%20Corn%20%28Jagung%20Pipil%29" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "16px 32px", borderRadius: "999px" }}>Ask about this →</Link> <Link className="btn" href="/documentation" style={{ color: "#122B23", border: "1px solid #122B23", fontWeight: "700", fontSize: "15px", padding: "15px 32px", borderRadius: "999px" }}>View documentation</Link> </div>
          <p style={{ margin: "0", fontSize: "14px" }}>Note: Available on inquiry — this is a product overview, not a live stock list. Every inquiry is subject to supplier confirmation, product verification, and agreed commercial terms.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", fontSize: "13px", fontWeight: "700", color: "#122B23" }}> <span style={{ color: "#45524C" }}>Related in Agricultural Products:</span> <Link href="/products#corn-flour" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px", color: "#122B23" }}>Corn Flour</Link> <Link href="/products#garlic" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px", color: "#122B23" }}>Garlic</Link> </div>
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
