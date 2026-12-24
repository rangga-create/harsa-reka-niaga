import Link from "next/link";
import { notFound } from "next/navigation";
import newsData from "../news-data.json";

// Halaman detail berita di domain kita sendiri (/insights/<slug>).
// Isinya foto sampul asli artikel (og:image penerbit) + ringkasan singkat
// dari paragraf pembuka artikel (excerpt, diambil saat build oleh
// scripts/fetch-news.mjs); teks lengkap tetap di situs penerbit (hak cipta),
// ditautkan dari halaman ini.
export const dynamicParams = false;

export function generateStaticParams() {
  return newsData.articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = newsData.articles.find((a) => a.slug === slug);
  if (!article) return { title: "Insights & News | Harsa Reka Niaga" };
  return {
    title: `${article.title} | Harsa Reka Niaga`,
    description: article.summary,
  };
}

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
  } catch {
    return "";
  }
}

function labelFor(a) {
  const t = `${a.title} ${a.summary || ""}`.toLowerCase();
  const ex = /ekspor|export/.test(t);
  const im = /impor|import/.test(t);
  if (ex && im) return "EKSPOR & IMPOR";
  if (/bea cukai|kepabeanan|customs|INSW|logistik|kebijakan|perdagangan|regulas/.test(t)) return "KEBIJAKAN & LOGISTIK";
  if (im) return "IMPOR";
  if (ex) return "EKSPOR";
  return "BERITA LAINNYA";
}

function tagsFor(a) {
  const t = `${a.title} ${a.summary || ""}`.toLowerCase();
  const tags = [];
  if (/ekspor|export/.test(t)) tags.push("Ekspor");
  if (/impor|import/.test(t)) tags.push("Impor");
  if (/bea cukai|kepabeanan|customs/.test(t)) tags.push("Kepabeanan");
  if (/INSW|logistik/.test(t)) tags.push("Logistik");
  if (/INSW/.test(t)) tags.push("INSW");
  if (/jagung|corn/.test(t)) tags.push("Jagung");
  if (/sawit|palm/.test(t)) tags.push("Kelapa Sawit");
  if (/letter of credit|L\/C/.test(t)) tags.push("Letter of Credit");
  return tags.length ? tags : ["Perdagangan"];
}

export default async function InsightDetailPage({ params }) {
  const { slug } = await params;
  const article = newsData.articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = newsData.articles.filter((a) => a.slug !== slug).slice(0, 3);
  const tags = tagsFor(article);

  return (
    <div
      className="pg-insights"
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        background: "#FBF7EE",
        color: "#45524C",
        fontSize: "17px",
        lineHeight: "1.75",
        minHeight: "100vh",
      }}
    >
      {/* ================= HEADER ================= */}
      <header style={{ background: "#122B23" }}>
        <div
          style={{
            maxWidth: "1160px",
            margin: "0 auto",
            padding: "18px 24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ width: "44px", height: "44px", border: "1px solid #E3C99B", display: "flex", alignItems: "center", justifyContent: "center", color: "#E3C99B", fontFamily: "'Fraunces', serif", fontSize: "20px" }}><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></span>
            <span style={{ lineHeight: "1.3" }}>
              <span style={{ display: "block", color: "#FFFFFF", fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em" }}>HARSA REKA NIAGA</span>
              <span style={{ display: "block", color: "#C9D4CE", fontSize: "11px", letterSpacing: "0.22em" }}>SOURCING &amp; TRADE</span>
            </span>
          </Link>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "14px", fontWeight: "500" }}>
            <Link href="/" style={{ color: "#FFFFFF" }}>Home</Link>
            <Link href="/insights" aria-current="page" style={{ color: "#E3C99B", fontWeight: "700" }}>Insights &amp; News</Link>
            <Link href="/documentation" style={{ color: "#FFFFFF" }}>Documentation</Link>
          </nav>
          <Link className="btn" href="/inquiry" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "14px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</Link>
        </div>
      </header>

      {/* ================= ARTICLE ================= */}
      <main style={{ maxWidth: "860px", margin: "0 auto", padding: "64px 24px 24px", display: "flex", flexDirection: "column", gap: "28px" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: "14px" }}>
          <Link href="/insights" style={{ color: "#835C2E", fontWeight: "700" }}>Insights &amp; News</Link>
          <span aria-hidden="true"> / </span>
          <span style={{ color: "#122B23", fontWeight: "700" }}>{labelFor(article)}</span>
        </nav>

        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>
            <span>{labelFor(article)}</span>
            <span>{formatDate(article.date)}</span>
            <span>{article.source}</span>
          </div>
          <h1 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(32px, 4.6vw, 52px)", lineHeight: "1.15", color: "#122B23" }}>{article.title}</h1>
        </div>

        <figure style={{ margin: "0" }}>
          <img src={article.image || "/images/documentation-hero.jpg"} alt={article.title} style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "20px", display: "block", background: "#E4DCCB" }} />
          {article.image?.startsWith("http") && (
            <figcaption style={{ fontSize: "13px", color: "#7A857E", marginTop: "10px" }}>Foto sampul artikel asli dari {article.source}.</figcaption>
          )}
        </figure>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", fontSize: "18px" }}>
          <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>RINGKASAN SINGKAT</div>
          {(article.excerpt?.length ? article.excerpt : [article.summary]).map((para, i) => (
            <p key={i} style={{ margin: "0" }}>{para}</p>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {tags.map((tag) => (
            <span key={tag} style={{ border: "1px solid #D3BF97", borderRadius: "999px", padding: "6px 16px", color: "#122B23", fontSize: "13px", fontWeight: "700" }}>{tag}</span>
          ))}
        </div>

        {/* ================= FULL STORY AT SOURCE ================= */}
        <div style={{ background: "#FFFFFF", border: "1px solid #E6DFCF", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>READ THE FULL STORY</div>
          <p style={{ margin: "0", fontSize: "16px" }}>
            Ringkasan singkat di atas merangkum isi berita <strong style={{ color: "#122B23" }}>{article.source}</strong> yang terbit pada {formatDate(article.date)}. Untuk membaca laporan lengkapnya — kutipan, angka, dan konteks selengkapnya — klik tombol berikut menuju situs penerbit asli:
          </p>
          <div>
            <a
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-block", background: "#122B23", color: "#FFFFFF", fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em", padding: "14px 28px", borderRadius: "999px" }}
            >
              Baca berita lengkap di {article.source} ↗
            </a>
          </div>
        </div>

        <p style={{ margin: "0", fontSize: "14px" }}>
          <Link href="/insights" style={{ fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em", color: "#122B23" }}>← BACK TO INSIGHTS &amp; NEWS</Link>
        </p>
      </main>

      {/* ================= RELATED ================= */}
      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "32px 24px 80px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginBottom: "28px" }}>
          <h2 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(28px, 3.6vw, 42px)", lineHeight: "1.1", color: "#122B23" }}>Latest headlines</h2>
          <Link href="/insights" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>VIEW ALL NEWS →</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          {related.map((a) => (
            <article key={a.slug} style={{ background: "#FFFFFF", border: "1px solid #E6DFCF", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <img src={a.image || "/images/documentation-hero.jpg"} alt={a.title} style={{ width: "100%", height: "170px", objectFit: "cover", borderRadius: "12px", display: "block", background: "#E4DCCB" }} />
              <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>
                <span>{labelFor(a)}</span>
                <span>{formatDate(a.date)}</span>
              </div>
              <h3 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "22px", lineHeight: "1.25", color: "#122B23", flex: 1 }}>
                <Link href={`/insights/${a.slug}`} style={{ color: "inherit" }}>{a.title}</Link>
              </h3>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "13px", fontWeight: "700", color: "#835C2E" }}>{a.source}</span>
                <Link href={`/insights/${a.slug}`} style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>READ MORE →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= INQUIRY CTA ================= */}
      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 104px" }}>
        <div style={{ background: "#E3C99B", borderRadius: "28px", padding: "64px 48px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 480px" }}>
            <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em", color: "#4A3415" }}>HAVE A REQUIREMENT?</div>
            <h2 style={{ margin: "14px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(34px, 4.4vw, 56px)", lineHeight: "1.1", color: "#122B23" }}>Have a requirement to coordinate?</h2>
            <p style={{ margin: "0", color: "#263B33" }}>Tell us what your business needs. We'll help explore suitable sourcing and trade opportunities with clarity and care.</p>
          </div>
          <Link className="btn" href="/inquiry" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "18px 36px", borderRadius: "999px" }}>Start an inquiry →</Link>
        </div>
      </section>
    </div>
  );
}
