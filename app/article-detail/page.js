import Link from "next/link";
export const metadata = { title: "[Judul artikel]", description: "Harsa Reka Niaga — [Paragraf pembuka singkat yang merangkum isi artikel dalam dua kalimat.]" };

export default function ArticleDetailPage() {
  return (
    <div className="pg-article-detail" style={{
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
          <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "14px", fontWeight: "500" }}> <Link href="/" style={{ color: "#FFFFFF" }}>Home</Link> <Link href="/about" style={{ color: "#FFFFFF" }}>About Us</Link> <Link href="/solutions" style={{ color: "#FFFFFF" }}>Our Solutions</Link> <Link href="/products" style={{ color: "#FFFFFF" }}>Products</Link> <Link href="/documentation" style={{ color: "#FFFFFF" }}>Documentation</Link> </nav>
          <Link className="btn" href="/inquiry" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "14px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</Link>
        </div>
      </header>
      <article>
        {/* ================= ARTICLE HEAD ================= */}
        <section style={{
          maxWidth: "860px",
          margin: "0 auto",
          padding: "56px 24px 40px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px" }}><Link href="/insights">Insights</Link> <span aria-hidden="true">/</span> <span style={{ color: "#122B23", fontWeight: "700" }}>[Kategori]</span></nav>
          <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 5.8vw, 72px)", lineHeight: "1.05", color: "#122B23" }}>[Judul artikel yang jelas dan menarik]</h1>
          <p style={{ margin: "0", fontSize: "20px", color: "#45524C" }}>[Paragraf pembuka singkat yang merangkum isi artikel dalam dua kalimat.]</p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 24px", paddingTop: "20px", borderTop: "1px solid #D9CCAE", fontSize: "14px" }}> <span style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "40px", height: "40px", borderRadius: "999px", background: "#1A3D32", color: "#E3C99B", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Fraunces', serif" }}>HR</span><b style={{ color: "#122B23" }}>[Nama penulis]</b></span> <span>[Tanggal terbit]</span><span>[X] min read</span> </div>
        </section>
        {/* ================= HERO IMAGE ================= */}
        <section style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 24px 56px",
        }}>
          <div data-picture-slot="" style={{ width: "100%", aspectRatio: "16 / 9", borderRadius: "20px", background: "#E4DCCB", display: "flex", alignItems: "center", justifyContent: "center", color: "#4F4A3C" }}>Foto artikel</div>
        </section>
        {/* ================= ARTICLE BODY ================= */}
        <section style={{
          maxWidth: "860px",
          margin: "0 auto",
          padding: "0 24px 56px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          fontSize: "18px",
        }}>
          <p style={{ margin: "0" }}>[Paragraf isi artikel. Ceritakan konteks atau masalah yang dibahas di artikel ini secara jelas dan berurutan.]</p>
          <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(28px, 4vw, 40px)", lineHeight: "1.15", color: "#122B23" }}>[Subjudul bagian pertama]</h2>
          <p style={{ margin: "0" }}>[Paragraf isi artikel pada bagian ini, menjelaskan poin utama pertama yang ingin disampaikan kepada pembaca.]</p>
          <p style={{ margin: "0" }}>[Paragraf lanjutan yang memberi contoh, data, atau langkah praktis terkait poin di atas.]</p>
          <blockquote style={{ margin: "8px 0", padding: "4px 0 4px 28px", borderLeft: "3px solid #B58B58", fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "26px", lineHeight: "1.45", color: "#122B23" }}>[Kutipan penting dari artikel ini yang merangkum pesan utamanya dalam satu kalimat.]</blockquote>
          <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(28px, 4vw, 40px)", lineHeight: "1.15", color: "#122B23" }}>[Subjudul bagian kedua]</h2>
          <p style={{ margin: "0" }}>[Paragraf isi artikel pada bagian ini, menjelaskan poin utama kedua atau cara menerapkannya.]</p>
          <p style={{ margin: "0" }}>[Paragraf penutup yang merangkum kembali isi artikel dan langkah berikutnya bagi pembaca.]</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", paddingTop: "24px", borderTop: "1px solid #D9CCAE", fontSize: "13px", fontWeight: "700", color: "#122B23" }}> <span style={{ color: "#45524C" }}>Tags:</span> <Link href="/insights" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px", color: "#122B23" }}>[Tag 1]</Link> <Link href="/insights" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px", color: "#122B23" }}>[Tag 2]</Link> <Link href="/insights" style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px", color: "#122B23" }}>[Tag 3]</Link> </div>
          <Link href="/insights" style={{ fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em", color: "#122B23" }}>← BACK TO INSIGHTS</Link>
        </section>
      </article>
      {/* ================= RELATED ARTICLES ================= */}
      <section style={{ background: "#F2EBDD" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "88px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}>
          <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>RELATED ARTICLES</div>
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
              <div data-picture-slot="" style={{ height: "190px", background: "#E4DCCB", display: "flex", alignItems: "center", justifyContent: "center", color: "#4F4A3C" }}>Foto artikel</div>
              <div style={{
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                flex: "1",
              }}>
                <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>[KATEGORI]</div>
                <h3 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "24px", lineHeight: "1.2", color: "#122B23" }}>[Judul artikel terkait pertama]</h3>
                <p style={{ margin: "0 0 20px", fontSize: "15px", flex: "1" }}>[Ringkasan singkat artikel terkait ini.]</p>
                <Link href="/article-detail" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>READ ARTICLE →</Link>
              </div>
            </article>
            <article style={{
              background: "#FFFFFF",
              border: "1px solid #E6DFCF",
              borderRadius: "20px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}>
              <div data-picture-slot="" style={{ height: "190px", background: "#E4DCCB", display: "flex", alignItems: "center", justifyContent: "center", color: "#4F4A3C" }}>Foto artikel</div>
              <div style={{
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                flex: "1",
              }}>
                <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>[KATEGORI]</div>
                <h3 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "24px", lineHeight: "1.2", color: "#122B23" }}>[Judul artikel terkait kedua]</h3>
                <p style={{ margin: "0 0 20px", fontSize: "15px", flex: "1" }}>[Ringkasan singkat artikel terkait ini.]</p>
                <Link href="/article-detail" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>READ ARTICLE →</Link>
              </div>
            </article>
            <article style={{
              background: "#FFFFFF",
              border: "1px solid #E6DFCF",
              borderRadius: "20px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}>
              <div data-picture-slot="" style={{ height: "190px", background: "#E4DCCB", display: "flex", alignItems: "center", justifyContent: "center", color: "#4F4A3C" }}>Foto artikel</div>
              <div style={{
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                flex: "1",
              }}>
                <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>[KATEGORI]</div>
                <h3 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "24px", lineHeight: "1.2", color: "#122B23" }}>[Judul artikel terkait ketiga]</h3>
                <p style={{ margin: "0 0 20px", fontSize: "15px", flex: "1" }}>[Ringkasan singkat artikel terkait ini.]</p>
                <Link href="/article-detail" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>READ ARTICLE →</Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      {/* ================= INQUIRY CTA ================= */}
      <section style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "88px 24px 104px",
      }}>
        <div style={{
          background: "#E3C99B",
          borderRadius: "28px",
          padding: "64px 48px",
          display: "flex",
          flexWrap: "wrap",
          gap: "32px",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <div style={{ flex: "1 1 480px" }}>
            <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em", color: "#4A3415" }}>HAVE A REQUIREMENT?</div>
            <h2 style={{ margin: "14px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(34px, 4.4vw, 56px)", lineHeight: "1.1", color: "#122B23" }}>Have a requirement to coordinate?</h2>
            <p style={{ margin: "0", color: "#263B33" }}>Tell us what your business needs. We'll help explore suitable sourcing and trade opportunities with clarity and care.</p>
          </div>
          <Link className="btn" href="/inquiry" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "18px 36px", borderRadius: "999px" }}>Start an inquiry →</Link>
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
