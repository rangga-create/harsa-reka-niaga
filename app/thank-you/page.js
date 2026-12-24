import Link from "next/link";
import DcHeader from "../../components/DcHeader";
import DcFooter from "../../components/DcFooter";

export const metadata = {
  title: "Thank You",
  description: "Harsa Reka Niaga — We've received your inquiry and will review it. Expect a reply at [estimasi waktu respons].",
};

const STEPS = [
  "We review your requirement.",
  "We check availability with suppliers.",
  "We get back to you with next steps.",
];

export default function ThankYouPage() {
  return (
    <div className="pg-thank-you" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      <DcHeader />

      <section style={{ maxWidth: "760px", margin: "0 auto", padding: "96px 24px 112px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "26px" }}>
        <div style={{ width: "84px", height: "84px", borderRadius: "999px", background: "#122B23", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#E3C99B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </div>
        <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>MESSAGE RECEIVED</div>
        <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(46px, 7vw, 88px)", lineHeight: "1", color: "#122B23" }}>Thank <em style={{ color: "#835C2E" }}>you.</em></h1>
        <p style={{ margin: "0", maxWidth: "520px" }}>We&apos;ve received your inquiry and will review it. Expect a reply at [estimasi waktu respons].</p>
        <div style={{ width: "100%", maxWidth: "520px", textAlign: "left", borderTop: "1px solid #D9CCAE", marginTop: "8px" }}>
          {STEPS.map((step, i) => (
            <div key={step} style={{ padding: "14px 0", borderBottom: "1px solid #D9CCAE", display: "flex", gap: "18px" }}>
              <span style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "28px", color: "#B58B58", lineHeight: "1" }}>0{i + 1}</span>
              <span>{step}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px", paddingTop: "10px" }}>
          <Link className="btn" href="/" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", padding: "16px 32px", borderRadius: "999px" }}>Back to home</Link>
          <Link className="btn" href="/documentation" style={{ color: "#122B23", border: "1px solid #122B23", fontWeight: "700", padding: "15px 32px", borderRadius: "999px" }}>See documentation</Link>
        </div>
      </section>

      <DcFooter />
    </div>
  );
}
