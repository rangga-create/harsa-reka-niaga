import Link from "next/link";
import DcHeader from "../../components/DcHeader";
import DcFooter from "../../components/DcFooter";

export const metadata = {
  title: "Frequently Asked Questions",
  description: "Harsa Reka Niaga — Quick answers about how we work, from requesting a quote to documents and response times.",
};

const FAQS = [
  {
    q: "What does Harsa Reka Niaga do?",
    a: "We connect buyers with suitable suppliers across agriculture, animal feed, plantation, biomass, and industrial materials, supporting the process from inquiry to delivery.",
  },
  {
    q: "How do I request a quote?",
    a: "Send a requirement through the inquiry form with product, specification, volume, and destination. We review it, check with suppliers, then come back with options.",
  },
  {
    q: "Do you hold stock?",
    a: "We work through a supplier network. Availability is confirmed individually for each inquiry, so listings are category overviews, not live stock.",
  },
  {
    q: "What documents can I get?",
    a: "Related documents are shared on request, such as the Product Requirement Checklist and shipping documentation basics. See the Documentation page.",
  },
  {
    q: "What are the minimum order quantities?",
    a: "[Isi sesuai kebijakan perusahaan.]",
  },
  {
    q: "Which countries do you serve?",
    a: "[Isi daftar negara atau wilayah tujuan.]",
  },
  {
    q: "How long does a response take?",
    a: "[Isi estimasi waktu respons, mis. 1–2 hari kerja.]",
  },
];

const ROOT_STYLE = {
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  background: "#FBF7EE",
  color: "#45524C",
  fontSize: "17px",
  lineHeight: "1.75",
  overflow: "hidden",
};

export default function FaqPage() {
  return (
    <div className="pg-faq" style={ROOT_STYLE}>
      <DcHeader />

      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "80px 24px 56px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>FAQ</div>
        <h1 style={{ margin: "0", maxWidth: "900px", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(46px, 7vw, 92px)", lineHeight: "1", color: "#122B23" }}>Questions, <em style={{ color: "#835C2E" }}>answered.</em></h1>
        <p style={{ margin: "0", maxWidth: "580px" }}>Quick answers about how we work. Can&apos;t find yours? Just ask.</p>
      </section>

      <section style={{ maxWidth: "860px", margin: "0 auto", padding: "0 24px 80px" }}>
        {FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 96px" }}>
        <div style={{ background: "#122B23", borderRadius: "28px", padding: "56px 48px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ flex: "1 1 420px", margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(30px, 4vw, 48px)", lineHeight: "1.1", color: "#FFFFFF" }}>Still have <em style={{ color: "#E3C99B" }}>a question?</em></h2>
          <Link className="btn" href="/inquiry" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", padding: "16px 32px", borderRadius: "999px" }}>Contact Harsa →</Link>
        </div>
      </section>

      <DcFooter />
    </div>
  );
}
