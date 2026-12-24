"use client";

import { useState } from "react";
import Link from "next/link";

// Desain CaseStudies.dc.html: chips (tanpa Industrial), kartu unggulan, grid ringkas.
// Filter berfungsi penuh (pengganti chips statis di file .dc).
const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "agriculture", label: "Agriculture" },
  { value: "animal-feed", label: "Animal feed" },
  { value: "plantation", label: "Plantation" },
  { value: "biomass", label: "Biomass" },
];

const DESC = "[Deskripsi singkat: kebutuhan awal, proses koordinasi, sampai pengiriman tiba.]";
const META = "Produk: [produk] · Rute: [asal → tujuan] · Volume: [volume]";

const FEATURED = {
  category: "agriculture",
  label: "FEATURED · AGRICULTURE",
  title: "[Judul studi kasus unggulan]",
  summary: "[Ringkasan 2 kalimat: kebutuhan klien, apa yang dikoordinasikan, hasilnya.]",
  stats: [
    ["ROUTE", "[Asal → Tujuan]"],
    ["VOLUME", "[Volume]"],
    ["YEAR", "[Tahun]"],
  ],
};

const CASES = [
  { category: "animal-feed", label: "ANIMAL FEED", title: "[Judul studi kasus bahan pakan]", desc: DESC, meta: META },
  { category: "plantation", label: "PLANTATION", title: "[Judul studi kasus perkebunan]", desc: DESC, meta: META },
  { category: "biomass", label: "BIOMASS", title: "[Judul studi kasus biomass]", desc: DESC, meta: META },
  { category: "industrial", label: "INDUSTRIAL", title: "[Judul studi kasus material industri]", desc: DESC, meta: META },
  { category: "agriculture", label: "AGRICULTURE", title: "[Judul studi kasus kedua]", desc: DESC, meta: META },
];

export default function CaseExplorer() {
  const [filter, setFilter] = useState("all");
  const visible = CASES.filter((c) => filter === "all" || c.category === filter);
  const showFeatured = filter === "all" || filter === FEATURED.category;

  return (
    <>
      {/* ================= TITLE + FILTER ================= */}
      <section id="top" style={{ maxWidth: "1160px", margin: "0 auto", padding: "80px 24px 48px", display: "flex", flexDirection: "column", gap: "28px" }}>
        <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>CASE STUDIES</div>
        <h1 style={{ margin: "0", maxWidth: "900px", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(46px, 7vw, 96px)", lineHeight: "1", color: "#122B23" }}>Shipments, <em style={{ color: "#835C2E" }}>coordinated.</em></h1>
        <p style={{ margin: "0", maxWidth: "560px" }}>A look at how requirements became deliveries, from first inquiry to arrival.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", paddingTop: "8px" }}>
          {CATEGORIES.map((c) => {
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
      </section>

      {/* ================= FEATURED CASE ================= */}
      {showFeatured && (
        <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 72px" }}>
          <article style={{ background: "#122B23", borderRadius: "28px", overflow: "hidden", display: "flex", flexWrap: "wrap" }}>
            <div data-picture-slot="" style={{ flex: "1 1 460px", minHeight: "420px", background: "#21453A", display: "flex", alignItems: "center", justifyContent: "center", color: "#E3C99B" }}>Foto pengiriman unggulan</div>
            <div style={{ flex: "1 1 420px", padding: "48px", display: "flex", flexDirection: "column", gap: "18px", justifyContent: "center" }}>
              <div style={{ color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.24em" }}>{FEATURED.label}</div>
              <h2 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "clamp(30px, 3.6vw, 44px)", lineHeight: "1.12", color: "#FFFFFF" }}>{FEATURED.title}</h2>
              <p style={{ margin: "0", color: "#C9D4CE" }}>{FEATURED.summary}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 32px", paddingTop: "14px", borderTop: "1px solid #35564A", color: "#FFFFFF" }}>
                {FEATURED.stats.map(([label, value]) => (
                  <span key={label}>
                    <span style={{ display: "block", color: "#E3C99B", fontSize: "11px", fontWeight: "700", letterSpacing: "0.18em" }}>{label}</span>
                    {value}
                  </span>
                ))}
              </div>
              <Link href="/documentation" style={{ color: "#E3C99B", fontWeight: "700" }}>Read the case →</Link>
            </div>
          </article>
        </section>
      )}

      {/* ================= MORE SHIPMENTS ================= */}
      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 96px", display: "flex", flexDirection: "column", gap: "32px" }}>
        <h2 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(34px, 4.4vw, 52px)", color: "#122B23" }}>More <em style={{ color: "#835C2E" }}>shipments</em></h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "28px" }}>
          {visible.map((c) => (
            <article key={c.title}>
              <div data-picture-slot="" style={{ width: "100%", aspectRatio: "4 / 3", borderRadius: "20px", background: "#E4DCCB", display: "flex", alignItems: "center", justifyContent: "center", color: "#4F4A3C" }}>Foto pengiriman</div>
              <div style={{ paddingTop: "16px" }}>
                <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>{c.label}</div>
                <h3 style={{ margin: "6px 0", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "26px", lineHeight: "1.15", color: "#122B23" }}>{c.title}</h3>
                <p style={{ margin: "0 0 8px", fontSize: "15px" }}>{c.meta}</p>
                <Link href="/documentation" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>READ THE CASE →</Link>
              </div>
            </article>
          ))}
        </div>
        <p style={{ margin: "0", fontSize: "14px", color: "#5C6963" }}>Catatan: tampilkan hanya data yang boleh dipublikasikan; sembunyikan nama klien dan harga bila perlu.</p>
      </section>
    </>
  );
}
