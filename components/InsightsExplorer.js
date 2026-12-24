"use client";

import { useState } from "react";
import Link from "next/link";

// Berita ekspor-impor asli diambil saat build oleh scripts/fetch-news.mjs,
// disimpan di app/insights/news-data.json, lalu diteruskan dari page.js ke sini.
function categorize(a) {
  const t = `${a.title} ${a.summary || ""}`.toLowerCase();
  const ex = /ekspor|export/.test(t);
  const im = /impor|import/.test(t);
  if (ex && im) return { category: "ekspor-impor", label: "EKSPOR & IMPOR" };
  if (/bea cukai|kepabeanan|customs|INSW|logistik|kebijakan|perdagangan|regulas/.test(t)) {
    return { category: "kebijakan", label: "KEBIJAKAN & LOGISTIK" };
  }
  if (im) return { category: "impor", label: "IMPOR" };
  if (ex) return { category: "ekspor", label: "EKSPOR" };
  return { category: "lainnya", label: "BERITA LAINNYA" };
}

const CATEGORY_ORDER = [
  { value: "ekspor-impor", label: "Ekspor & Impor" },
  { value: "ekspor", label: "Ekspor" },
  { value: "impor", label: "Impor" },
  { value: "kebijakan", label: "Kebijakan & Logistik" },
  { value: "lainnya", label: "Berita lainnya" },
];

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function InsightsExplorer({ articles = [], generatedAt = null }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const enriched = articles.map((a) => ({ ...a, ...categorize(a) }));
  const categories = [
    { value: "all", label: "All" },
    ...CATEGORY_ORDER.filter((c) => enriched.some((a) => a.category === c.value)),
  ];
  const q = query.trim().toLowerCase();
  const visible = enriched.filter((a) => {
    const okCategory = filter === "all" || a.category === filter;
    const okSearch = q === "" || `${a.label} ${a.title} ${a.summary} ${a.source}`.toLowerCase().includes(q);
    return okCategory && okSearch;
  });

  return (
    <>
      {/* ================= TITLE + FILTER + SEARCH ================= */}
      <section id="top" style={{ maxWidth: "1160px", margin: "0 auto", padding: "80px 24px 48px", display: "flex", flexDirection: "column", gap: "28px" }}>
        <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>ARTICLES / NEWS / INSIGHTS</div>
        <h1 style={{ margin: "0", maxWidth: "900px", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(46px, 7vw, 96px)", lineHeight: "1", color: "#122B23" }}>Insights <em style={{ color: "#835C2E" }}>&amp; news.</em></h1>
        <p style={{ margin: "0", maxWidth: "560px" }}>The latest Indonesian export and import headlines, fetched automatically from news sources. Open any headline to read its summary here, with a link to the full story at the publisher.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {categories.map((c) => {
            const active = filter === c.value;
            return (
              <button
                key={c.value}
                type="button"
                className="chip"
                onClick={() => setFilter(c.value)}
                style={{
                  fontFamily: "inherit",
                  fontWeight: "700",
                  fontSize: "14px",
                  borderRadius: "999px",
                  cursor: "pointer",
                  padding: active ? "10px 22px" : "9px 22px",
                  background: active ? "#122B23" : "transparent",
                  color: active ? "#FFFFFF" : "#122B23",
                  border: active ? "1px solid #122B23" : "1px solid #BFAE88",
                }}
              >
                {c.label}
              </button>
            );
          })}
        </div>
        <div style={{ maxWidth: "520px" }}>
          <label htmlFor="article-search" style={{ display: "block", fontWeight: "700", fontSize: "14px", color: "#122B23", marginBottom: "6px" }}>Search headlines</label>
          <input className="fld" id="article-search" type="search" placeholder="Search by headline, source, or keyword..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </section>

      {/* ================= ARTICLE CARDS ================= */}
      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 96px", display: "flex", flexDirection: "column", gap: "32px" }}>
        <div id="article-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          {visible.map((a) => (
            <article key={a.link} className="article-card" data-category={a.category} style={{ background: "#FFFFFF", border: "1px solid #E6DFCF", borderRadius: "20px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ height: "190px", overflow: "hidden" }}>
                <img src={a.image || "/images/documentation-hero.jpg"} alt={a.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div style={{ padding: "28px", display: "flex", flexDirection: "column", flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}><span>{a.label}</span><span>{formatDate(a.date)}</span></div>
                <h3 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "23px", lineHeight: "1.25", color: "#122B23" }}>
                  <Link href={`/insights/${a.slug}`} style={{ color: "inherit" }}>{a.title}</Link>
                </h3>
                <p style={{ margin: "0 0 22px", fontSize: "15px", flex: 1 }}>{a.summary}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#835C2E" }}>{a.source}</span>
                  <Link href={`/insights/${a.slug}`} style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>READ MORE →</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p id="no-results" hidden={visible.length !== 0} style={{ margin: "0", fontSize: "15px" }}>No headlines match your search. Try another keyword or category.</p>
        <p style={{ margin: "0", fontSize: "14px" }}>{generatedAt ? `Headlines above are fetched automatically at each site update (last fetched ${formatDate(generatedAt)}) from Google News searches on Indonesian export–import topics. Each headline opens a summary page here, with a link to the full story at the original publisher.` : "Headlines above are fetched automatically at each site update from Google News searches on Indonesian export–import topics. Each headline opens a summary page here, with a link to the full story at the original publisher."}</p>
      </section>
    </>
  );
}
