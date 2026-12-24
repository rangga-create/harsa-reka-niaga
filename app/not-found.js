import Link from "next/link";
import DcHeader from "../components/DcHeader";
import DcFooter from "../components/DcFooter";

export const metadata = {
  title: "Page Not Found",
  description: "The page may have moved or the address may be wrong. Try a search, or head to one of these.",
};

export default function NotFound() {
  return (
    <div className="pg-not-found" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      <DcHeader />

      <section style={{ maxWidth: "900px", margin: "0 auto", padding: "88px 24px 112px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "22px" }}>
        <div aria-hidden="true" style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: "300", fontSize: "clamp(120px, 24vw, 280px)", lineHeight: "0.9", color: "#E3C99B" }}>404</div>
        <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>PAGE NOT FOUND</div>
        <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(38px, 5.4vw, 64px)", lineHeight: "1.05", color: "#122B23" }}>This route <em style={{ color: "#835C2E" }}>doesn&apos;t exist.</em></h1>
        <p style={{ margin: "0", maxWidth: "480px" }}>The page may have moved or the address may be wrong. Try a search, or head to one of these.</p>
        <form action="/search" method="get" style={{ display: "flex", flexWrap: "wrap", gap: "12px", width: "100%", maxWidth: "520px", justifyContent: "center" }}>
          <div style={{ flex: "1 1 260px" }}>
            <label htmlFor="q" style={{ position: "absolute", left: "-9999px" }}>Search</label>
            <input className="fld" id="q" name="q" type="search" placeholder="Search the site" />
          </div>
          <button className="btn" type="submit" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", padding: "13px 30px", borderRadius: "999px", border: "0", cursor: "pointer", fontFamily: "inherit" }}>Search</button>
        </form>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", paddingTop: "6px" }}>
          <Link className="btn" href="/" style={{ color: "#122B23", border: "1px solid #BFAE88", fontWeight: "700", fontSize: "14px", padding: "9px 22px", borderRadius: "999px" }}>Home</Link>
          <Link className="btn" href="/products" style={{ color: "#122B23", border: "1px solid #BFAE88", fontWeight: "700", fontSize: "14px", padding: "9px 22px", borderRadius: "999px" }}>Products</Link>
          <Link className="btn" href="/solutions" style={{ color: "#122B23", border: "1px solid #BFAE88", fontWeight: "700", fontSize: "14px", padding: "9px 22px", borderRadius: "999px" }}>Solutions</Link>
          <Link className="btn" href="/sitemap" style={{ color: "#122B23", border: "1px solid #BFAE88", fontWeight: "700", fontSize: "14px", padding: "9px 22px", borderRadius: "999px" }}>Sitemap</Link>
        </div>
      </section>

      <DcFooter />
    </div>
  );
}
