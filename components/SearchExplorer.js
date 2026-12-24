"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PRODUCTS } from "../lib/products";

// Pencarian situs fungsional mengikuti desain SearchResults.dc.html.
// Hasil dicocokkan dari indeks halaman situs di bawah ini.
const INDEX = [
  ...PRODUCTS.map((p) => ({
    category: "PRODUCT",
    title: `${p.name} (${p.aliasId})`,
    desc: p.description,
    href: p.detailHref || `/products#${p.slug}`,
    keywords: `${p.name} ${p.aliasId} ${p.slug.replace(/-/g, " ")} available tersedia`,
  })),
  { category: "PRODUCT CATEGORY", title: "Agricultural Products", desc: "Shelled corn, corn flour, garlic, and other agricultural commodities.", href: "/products/agricultural", keywords: "agriculture agricultural jagung tepung jagung bawang putih komoditas" },
  { category: "DOCUMENTATION", title: "Product Requirement Checklist", desc: "What to prepare before you send an inquiry.", href: "/documentation", keywords: "checklist dokumen inquiry requirement" },
  { category: "ARTICLE", title: "[Judul artikel yang cocok]", desc: "[Cuplikan teks artikel.]", href: "/article-detail", keywords: "article artikel insights news" },
  { category: "PAGE", title: "Home", desc: "Find your supplier — connecting business needs with relevant supply sources and trade opportunities.", href: "/", keywords: "home supplier sourcing trade" },
  { category: "PAGE", title: "About Us", desc: "Connecting needs, creating value. A sourcing and trade partner linking business needs with supply sources and trade opportunities.", href: "/about", keywords: "about company tentang" },
  { category: "SERVICE", title: "Sourcing & Procurement", desc: "Identifying and connecting buyers with suitable suppliers based on quality, volume, and pricing.", href: "/services/sourcing-procurement", keywords: "sourcing procurement service layanan" },
  { category: "PAGE", title: "Our Solutions", desc: "Sourcing and trade support designed around your product requirements, supply needs, and business objectives.", href: "/solutions", keywords: "solutions service brokerage coordination" },
  { category: "PAGE", title: "Products", desc: "Explore product categories that may be sourced through our supplier network.", href: "/products", keywords: "products katalog kategori" },
  { category: "PAGE", title: "Documentation", desc: "Guides, shipment records, photos, and videos that show how sourcing and trade move from inquiry to delivery.", href: "/documentation", keywords: "documentation dokumen shipping" },
  { category: "PAGE", title: "Partners", desc: "We work with suppliers, buyers, and trade partners to build practical, transparent, and mutually beneficial relationships.", href: "/partners", keywords: "partners mitra supplier buyer" },
  { category: "PAGE", title: "Insights & News", desc: "Notes on sourcing, trade processes, and the commodities we work with.", href: "/insights", keywords: "insights news artikel market" },
  { category: "PAGE", title: "Case Studies", desc: "A look at how requirements became deliveries, from first inquiry to arrival.", href: "/case-studies", keywords: "case studies shipment pengiriman" },
  { category: "PAGE", title: "Inquiry / RFQ", desc: "Share your sourcing or trade requirement — product, volume, specification, packaging, destination, and timeline.", href: "/inquiry", keywords: "inquiry rfq quote penawaran" },
  { category: "PAGE", title: "FAQ", desc: "Quick answers about how we work — quotes, documents, stock, and response times.", href: "/faq", keywords: "faq pertanyaan bantuan" },
];

export default function SearchExplorer() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [submitted, setSubmitted] = useState("");

  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("q") || "";
    setQ(v);
    setSubmitted(v);
  }, []);

  function onSubmit(e) {
    e.preventDefault();
    const v = q.trim();
    setSubmitted(v);
    router.push(v ? `/search?q=${encodeURIComponent(v)}` : "/search", { scroll: false });
  }

  const query = submitted.trim().toLowerCase();
  const results = query
    ? INDEX.filter((r) => `${r.category} ${r.title} ${r.desc} ${r.keywords}`.toLowerCase().includes(query))
    : [];

  return (
    <>
      <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "72px 24px 32px", display: "flex", flexDirection: "column", gap: "24px" }}>
        <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>SEARCH</div>
        <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 6vw, 72px)", lineHeight: "1.05", color: "#122B23" }}>
          {query ? <>Results for <em style={{ color: "#835C2E" }}>“{submitted.trim()}”</em></> : <>Search <em style={{ color: "#835C2E" }}>the site</em></>}
        </h1>
        <form onSubmit={onSubmit} style={{ display: "flex", flexWrap: "wrap", gap: "12px", maxWidth: "640px" }}>
          <div style={{ flex: "1 1 280px" }}>
            <label htmlFor="q" style={{ position: "absolute", left: "-9999px" }}>Search</label>
            <input className="fld" id="q" name="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products, topics, pages…" />
          </div>
          <button className="btn" type="submit" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", padding: "13px 30px", borderRadius: "999px", border: "0", cursor: "pointer", fontFamily: "inherit" }}>Search</button>
        </form>
        {query ? (
          <div style={{ color: "#5C6963", fontSize: "15px" }}>{results.length} result{results.length === 1 ? "" : "s"}</div>
        ) : (
          <div style={{ color: "#5C6963", fontSize: "15px" }}>Try a product, category, or topic — for example, “corn”.</div>
        )}
      </section>

      {query && results.length > 0 && (
        <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 64px" }}>
          <div style={{ borderBottom: "1px solid #D9CCAE" }}>
            {results.map((r) => (
              <Link key={r.href + r.title} className="row" href={r.href} style={{ color: "inherit", display: "block", padding: "26px 16px", borderTop: "1px solid #D9CCAE" }}>
                <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>{r.category}</div>
                <div style={{ margin: "4px 0", fontFamily: "'Fraunces', serif", fontSize: "28px", color: "#122B23" }}>{r.title}</div>
                <div style={{ fontSize: "15px" }}>{r.desc}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {query && results.length === 0 && (
        <section style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px 96px" }}>
          <div style={{ background: "#F2EBDD", borderRadius: "24px", padding: "40px", display: "flex", flexWrap: "wrap", gap: "16px 32px", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: "26px", color: "#122B23" }}>Nothing matching?</div>
              <div style={{ fontSize: "15px" }}>When no result fits, this is what visitors see: suggestions plus a way to ask us.</div>
            </div>
            <Link className="btn" href="/inquiry" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", padding: "14px 30px", borderRadius: "999px" }}>Send a requirement →</Link>
          </div>
        </section>
      )}
    </>
  );
}
