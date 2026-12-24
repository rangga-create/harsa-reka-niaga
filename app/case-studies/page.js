import Link from "next/link";
import DcHeader from "../../components/DcHeader";
import DcFooter from "../../components/DcFooter";
import CaseExplorer from "../../components/CaseExplorer";

export const metadata = { title: "Case Studies", description: "Harsa Reka Niaga — A look at how requirements became deliveries, from first inquiry to arrival. Approved shipment examples will be added here." };

export default function CaseStudiesPage() {
  return (
    <div className="pg-case-studies" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      <DcHeader />
      <CaseExplorer />

      {/* ================= CTA (.dc) ================= */}
      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 96px" }}>
        <div style={{ background: "#E3C99B", borderRadius: "28px", padding: "56px 48px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ flex: "1 1 420px", margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: "1.1", color: "#122B23" }}>Your shipment could be <em>next.</em></h2>
          <Link className="btn" href="/inquiry" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", padding: "18px 36px", borderRadius: "999px" }}>Send a requirement →</Link>
        </div>
      </section>

      <DcFooter />
    </div>
  );
}
