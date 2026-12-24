import Link from "next/link";
import DcHeader from "../../components/DcHeader";
import DcFooter from "../../components/DcFooter";

export const metadata = {
  title: "Terms and Conditions",
  description: "Harsa Reka Niaga — The terms governing use of this website, inquiries, quotations, and product information.",
};

const SECTIONS = [
  "Use of this website",
  "Our role",
  "Inquiries and quotations",
  "Product information",
  "Intellectual property",
  "Limitation of liability",
  "Governing law",
  "Changes to these terms",
];
const CLAUSE = "[Isi klausul. Teks hukum final harus disusun atau ditinjau oleh penasihat hukum.]";

export default function TermsPage() {
  return (
    <div className="pg-terms" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      <DcHeader />

      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "80px 24px 56px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>TERMS &amp; CONDITIONS</div>
        <h1 style={{ margin: "0", maxWidth: "900px", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(46px, 7vw, 92px)", lineHeight: "1", color: "#122B23" }}>Terms <em style={{ color: "#835C2E" }}>&amp; conditions.</em></h1>
        <p style={{ margin: "0", maxWidth: "580px" }}>Last updated: [tanggal]. This page is a layout only; the wording still needs to be written and reviewed.</p>
      </section>

      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 96px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-start" }}>
        <aside style={{ flex: "1 1 240px", maxWidth: "300px", minWidth: "220px", borderTop: "2px solid #122B23", paddingTop: "16px" }}>
          <div style={{ fontWeight: "700", color: "#122B23", marginBottom: "8px" }}>On this page</div>
          {SECTIONS.map((title, i) => (
            <a key={title} href={`#s${i}`} style={{ display: "block", padding: "6px 0", fontSize: "15px", color: "#45524C" }}>{i + 1}. {title}</a>
          ))}
        </aside>
        <div style={{ flex: "3 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "32px", maxWidth: "760px" }}>
          {SECTIONS.map((title, i) => (
            <div key={title} id={`s${i}`} style={{ paddingTop: "8px" }}>
              <h2 style={{ margin: "0 0 10px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "32px", lineHeight: "1.15", color: "#122B23" }}>{i + 1}. {title}</h2>
              <p style={{ margin: "0" }}>{CLAUSE}</p>
            </div>
          ))}
          <p style={{ margin: "0", paddingTop: "20px", borderTop: "1px solid #D9CCAE", fontSize: "15px" }}>Questions about this page? <Link href="/contact" style={{ fontWeight: "700", color: "#122B23", borderBottom: "2px solid #B58B58" }}>Contact us</Link></p>
        </div>
      </section>

      <DcFooter />
    </div>
  );
}
