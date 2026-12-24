import Link from "next/link";

// Header standar halaman-halaman .dc (FAQ, Search, Privacy, Terms, Sitemap, Thank You, 404).
export default function DcHeader() {
  return (
    <header style={{ background: "#122B23" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto", padding: "18px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ width: "44px", height: "44px", border: "1px solid #E3C99B", display: "flex", alignItems: "center", justifyContent: "center", color: "#E3C99B", fontFamily: "'Fraunces', serif", fontSize: "20px" }}><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></span>
          <span style={{ lineHeight: "1.3" }}>
            <span style={{ display: "block", color: "#FFFFFF", fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em" }}>HARSA REKA NIAGA</span>
            <span style={{ display: "block", color: "#C9D4CE", fontSize: "11px", letterSpacing: "0.22em" }}>SOURCING &amp; TRADE</span>
          </span>
        </Link>
        <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "14px", fontWeight: "500" }}>
          <Link href="/" style={{ color: "#FFFFFF" }}>Home</Link>
          <Link href="/about" style={{ color: "#FFFFFF" }}>About Us</Link>
          <Link href="/solutions" style={{ color: "#FFFFFF" }}>Our Solutions</Link>
          <Link href="/products" style={{ color: "#FFFFFF" }}>Products</Link>
          <Link href="/documentation" style={{ color: "#FFFFFF" }}>Documentation</Link>
        </nav>
        <Link className="btn" href="/inquiry" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "14px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</Link>
      </div>
    </header>
  );
}
