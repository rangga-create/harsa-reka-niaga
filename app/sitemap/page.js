import Link from "next/link";
import DcHeader from "../../components/DcHeader";
import DcFooter from "../../components/DcFooter";

export const metadata = {
  title: "Sitemap",
  description: "Every page on the Harsa Reka Niaga website, in one place.",
};

// Careers ada di file .dc asli, tetapi halamannya belum ada sehingga tidak ditautkan.
const COLUMNS = [
  {
    title: "Company",
    links: [
      ["About Us", "/about"],
      ["Partners", "/partners"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["Our Solutions", "/solutions"],
      ["Sourcing & Procurement", "/services/sourcing-procurement"],
      ["Case Studies", "/case-studies"],
    ],
  },
  {
    title: "Products",
    links: [
      ["All Products", "/products"],
      ["Available Products", "/products#available"],
      ["Shelled Corn (Jagung Pipil)", "/products/agricultural/corn"],
      ["Agricultural Products", "/products/agricultural"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Documentation", "/documentation"],
      ["Insights & News", "/insights"],
      ["Article", "/article-detail"],
      ["FAQ", "/faq"],
      ["Search", "/search"],
    ],
  },
  {
    title: "Contact",
    links: [["Inquiry / RFQ", "/inquiry"]],
  },
  {
    title: "Legal",
    links: [
      ["Terms & Conditions", "/terms"],
      ["Privacy Policy", "/privacy"],
      ["Sitemap", "/sitemap"],
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="pg-sitemap" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      <DcHeader />

      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "80px 24px 56px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>SITEMAP</div>
        <h1 style={{ margin: "0", maxWidth: "900px", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(46px, 7vw, 92px)", lineHeight: "1", color: "#122B23" }}>Everything, <em style={{ color: "#835C2E" }}>in one place.</em></h1>
        <p style={{ margin: "0", maxWidth: "580px" }}>Every page on the Harsa Reka Niaga website.</p>
      </section>

      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 96px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "48px 40px" }}>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 style={{ margin: "0 0 12px", paddingBottom: "12px", borderBottom: "1px solid #D9CCAE", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "28px", color: "#122B23" }}>{col.title}</h2>
            {col.links.map(([label, href]) => (
              <Link key={href} href={href} style={{ display: "block", padding: "7px 0", fontSize: "16px", fontWeight: "500", color: "#45524C" }}>{label}</Link>
            ))}
          </div>
        ))}
      </section>

      <DcFooter />
    </div>
  );
}
