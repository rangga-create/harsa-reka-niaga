import Link from "next/link";

// Footer versi file .dc. Careers tidak ditautkan karena halamannya belum ada.
export default function DcFooter() {
  return (
    <footer style={{ background: "#0E241D", color: "#C9D4CE", fontSize: "14px" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto", padding: "64px 24px 36px" }}>
        <div style={{ fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 8vw, 96px)", lineHeight: "1.1", color: "#E3C99B" }}>Harsa Reka Niaga</div>
        <div style={{ marginTop: "28px", paddingTop: "24px", borderTop: "1px solid #2C473D", display: "flex", flexWrap: "wrap", gap: "12px 28px", fontWeight: "500" }}>
          <Link href="/faq">FAQ</Link>
          <Link href="/partners">Partners</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/sitemap">Sitemap</Link>
        </div>
        <div style={{ marginTop: "16px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px" }}>
          <span><Link href="/contact">Contact us</Link> · Indonesia</span>
          <span>© 2026 Harsa Reka Niaga</span>
        </div>
      </div>
    </footer>
  );
}
