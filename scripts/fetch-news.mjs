// Mengambil berita ekspor-impor asli dari Google News RSS saat build.
// Situs ini static export (tanpa server), jadi berita diambil di waktu build
// lalu disimpan ke app/insights/news-data.json untuk ditampilkan di /insights.
// Selain judul dari RSS, script ini juga me-resolve link Google News ke URL
// artikel asli penerbit, lalu mengambil gambar sampul asli (og:image) dan
// paragraf pembuka artikel sebagai ringkasan singkat. Bila penerbit
// memblokir bot / Google menolak decode, fallback ke perilaku lama:
// link Google News + gambar lokal + ringkasan RSS. Gagal fetch tidak
// menggagalkan build: data lama (jika ada) tetap dipakai.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const OUT_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "app", "insights", "news-data.json");

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

const FEEDS = [
  {
    name: "Google News ID",
    url: "https://news.google.com/rss/search?q=ekspor%20impor%20Indonesia&hl=id&gl=ID&ceid=ID:id",
    locale: { hl: "id", gl: "ID", ceid: "ID:id" },
  },
  {
    name: "Google News EN",
    url: "https://news.google.com/rss/search?q=Indonesia%20exports%20imports%20trade&hl=en-US&gl=US&ceid=US:en",
    locale: { hl: "en-US", gl: "US", ceid: "US:en" },
  },
];

// Topik wajib: hanya berita ekspor-impor / perdagangan / kepabeanan.
const TOPIC =
  /ekspor|impor|export|import|bea cukai|kepabeanan|\bcustoms\b|trade surplus|trade deficit|perdagangan luar negeri|INSW|tarif impor|tarif ekspor/i;

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’")
    .replace(/&hellip;/g, "…")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&laquo;/g, "«")
    .replace(/&raquo;/g, "»")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

function stripTags(s) {
  // Decode dulu supaya tag yang ter-encode (&lt;a href=...&gt;) ikut terbuang,
  // baru decode lagi untuk entitas (&amp; dsb) yang tersisa di teks.
  return decodeEntities(decodeEntities(s).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

// Foto lokal site sendiri — hanya FALLBACK bila gambar asli artikel
// (og:image penerbit) tidak berhasil diambil.
function pickImage(a) {
  const t = `${a.title} ${a.summary || ""}`.toLowerCase();
  if (/jagung|corn|gandum|kedelai|soybean/.test(t)) return "/images/products-agricultural.jpg";
  if (/letters? of credit|l\/c|pembayaran|payment|perbankan/.test(t)) return "/images/documentation-handshake.jpg";
  if (/bea cukai|kepabeanan|customs|INSW|regulasi|kebijakan|logistik|sistem|profil risiko/.test(t)) return "/images/documentation-shipping.jpg";
  if (/impor|import/.test(t) && !/ekspor|export/.test(t)) return "/images/solutions-warehouse.jpg";
  if (/ekspor|export/.test(t)) return "/images/documentation-hero.jpg";
  return "/images/solutions-shipping.jpg";
}

function tag(xml, name) {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  if (!m) return "";
  return m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim();
}

function cleanTitle(title, source) {
  let t = title;
  if (source) {
    const re = new RegExp(`\\s*[-–—]\\s*${source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "i");
    t = t.replace(re, "").trim();
  }
  return t;
}

function cleanSummary(rawDesc, title, source) {
  let s = stripTags(rawDesc);
  if (title && s.toLowerCase().startsWith(title.toLowerCase())) s = s.slice(title.length).trim();
  if (source && s.toLowerCase().endsWith(source.toLowerCase())) s = s.slice(0, -source.length).trim();
  s = s.replace(/^[-–—:|.\s]+/, "").trim();
  if (s.length < 30) return "";
  if (s.length > 220) {
    const cut = s.slice(0, 220);
    s = cut.slice(0, cut.lastIndexOf(" ")).trim() + " …";
  }
  return s;
}

function slugify(title) {
  const slug = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return slug || "berita";
}

function parseItems(xml, locale) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map((m) => {
    const b = m[1];
    const source = stripTags(tag(b, "source"));
    const title = cleanTitle(stripTags(tag(b, "title")), source);
    const dateRaw = stripTags(tag(b, "pubDate"));
    const date = new Date(dateRaw);
    return {
      title,
      link: decodeEntities(tag(b, "link")),
      source: source || "Google News",
      date: isNaN(date) ? null : date.toISOString(),
      summary: cleanSummary(tag(b, "description"), title, source),
      _locale: locale || { hl: "en-US", gl: "US", ceid: "US:en" },
    };
  });
}

async function fetchFeed(feed) {
  const res = await fetch(feed.url, {
    signal: AbortSignal.timeout(20000),
    headers: { "user-agent": BROWSER_UA },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return parseItems(await res.text(), feed.locale);
}

// --- Resolve link Google News ke URL artikel asli penerbit -------------------
// Link RSS Google News tidak redirect HTTP; URL asli didapat lewat pola yang
// sama seperti web app Google News sendiri: ambil signature (data-n-a-sg /
// data-n-a-ts) dari halaman artikel, lalu satu POST batchexecute (garturlreq)
// untuk semua artikel. Kegagalan di sini bersifat per-artikel (fallback).
function googleArticleId(link) {
  const m = String(link).match(/\/articles\/([^?/]+)/);
  return m ? m[1] : null;
}

async function fetchGoogleSignature(article) {
  const id = googleArticleId(article.link);
  if (!id) return null;
  const { hl, gl, ceid } = article._locale;
  const url = `https://news.google.com/rss/articles/${id}?hl=${encodeURIComponent(hl)}&gl=${encodeURIComponent(gl)}&ceid=${encodeURIComponent(ceid)}`;
  const res = await fetch(url, {
    signal: AbortSignal.timeout(20000),
    headers: { "user-agent": BROWSER_UA },
  });
  if (!res.ok) return null;
  const html = await res.text();
  const sg = html.match(/data-n-a-sg="([^"]+)"/)?.[1];
  const ts = html.match(/data-n-a-ts="([^"]+)"/)?.[1];
  return sg && ts ? { id, sg, ts: Number(ts), ceid } : null;
}

async function decodeGoogleNewsUrls(articles) {
  const resolved = new Map(); // index -> publisher URL
  const pending = [];
  for (let i = 0; i < articles.length; i++) {
    let sig = null;
    for (let attempt = 0; attempt < 2 && !sig; attempt++) {
      try {
        sig = await fetchGoogleSignature(articles[i]);
      } catch {
        sig = null;
      }
      if (!sig && attempt === 0) await new Promise((r) => setTimeout(r, 800));
    }
    if (sig) pending.push({ index: i, ...sig });
    await new Promise((r) => setTimeout(r, 500));
  }
  if (!pending.length) return resolved;

  const envelopes = pending.map((p, seq) => {
    const ctx = [
      ["X", "X", ["X", "X"], null, null, 1, 1, p.ceid, null, 1, null, null, null, null, null, 0, 1],
      "X", "X", 1, [1, 1, 1], 1, 1, null, 0, 0, null, 0,
    ];
    const inner = ["garturlreq", ctx, p.id, p.ts, p.sg];
    return ["Fbv4je", JSON.stringify(inner), null, String(seq)];
  });

  try {
    const res = await fetch("https://news.google.com/_/DotsSplashUi/data/batchexecute", {
      method: "POST",
      signal: AbortSignal.timeout(20000),
      headers: {
        "user-agent": BROWSER_UA,
        "content-type": "application/x-www-form-urlencoded;charset=UTF-8",
        origin: "https://news.google.com",
        referer: "https://news.google.com/",
        "x-same-domain": "1",
      },
      body: "f.req=" + encodeURIComponent(JSON.stringify([envelopes])),
    });
    if (!res.ok) return resolved;
    const text = await res.text();

    // Parse terstruktur: baris wrb.fr / Fbv4je, payload ["garturlres", url], seq di row[6].
    const start = text.indexOf("[");
    if (start >= 0) {
      try {
        const rows = JSON.parse(text.slice(start));
        for (const row of rows) {
          if (!Array.isArray(row) || row[0] !== "wrb.fr" || row[1] !== "Fbv4je") continue;
          const seq = pending[Number(row[6])];
          if (!seq) continue;
          const payload = JSON.parse(row[2]);
          const url = payload?.[1];
          if (typeof url === "string" && /^https?:\/\//.test(url)) resolved.set(seq.index, url);
        }
      } catch {
        // lanjut ke fallback regex di bawah
      }
    }
    if (!resolved.size) {
      // Fallback urutan: ekstrak semua garturlres sesuai urutan request.
      const urls = [...text.matchAll(/garturlres\\",\\"(https?:[^\\"]+)/g)].map((m) => m[1]);
      urls.forEach((url, i) => {
        if (pending[i]) resolved.set(pending[i].index, url);
      });
    }
  } catch {
    // diam: semua artikel fallback
  }
  return resolved;
}

// --- Ambil gambar sampul asli + paragraf pembuka dari halaman penerbit -----
function metaContent(html, attrName, attrValue) {
  const patterns = [
    new RegExp(`<meta[^>]+${attrName}=["']${attrValue}["'][^>]+content=["']([^"']+)`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+${attrName}=["']${attrValue}["']`, "i"),
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (m) return decodeEntities(m[1].trim());
  }
  return "";
}

function trimToSentence(text, maxLen) {
  const s = text.replace(/\s+/g, " ").trim();
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen);
  const lastSentence = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (lastSentence > maxLen * 0.5) return cut.slice(0, lastSentence + 1).trim();
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim() + " …";
}

function extractExcerpt(html, title, source) {
  const scope =
    html.match(/<article[\s\S]*?<\/article>/i)?.[0] ||
    html.match(/<body[\s\S]*?<\/body>/i)?.[0] ||
    html;
  const sourcePrefix = source
    ? new RegExp(`^${source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*[-–—:]\\s*`)
    : null;
  const paras = [...scope.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => stripTags(m[1]))
    .map((t) => (sourcePrefix ? t.replace(sourcePrefix, "") : t))
    // Sebagian CMS menyisipkan UI ("Copy Link Batalkan Perbesar") di tengah paragraf.
    .map((t) => t.split(/\sCopy Link\b/)[0].trim())
    .filter((t) => t.length >= 80)
    // Buang paragraf header/widget khas CMS: berisi judul persis (judul +
    // penulis + tanggal + tombol share menyatu), teks nav pencarian, dsb.
    .filter((t) => !/menit baca/i.test(t) && !/No Result|View All Result|Share via Email/i.test(t))
    .filter((t) => !/^(Cetak \/ Simpan PDF|Print \/ Save PDF)\b/i.test(t))
    .filter((t) => !(title && t.includes(title)))
    // Buang sampah CSS/UI yang ikut ter-render sebagai teks (mis. class Tailwind).
    .filter((t) => !/nth-child|\[&/.test(t))
    .filter((t) => ((t.match(/[^A-Za-z0-9 ]/g) || []).length / t.length) < 0.12)
    // Paragraf isi berita selalu mengandung kalimat; teks nav/widget tidak.
    .filter((t) => /[.!?](\s|$)/.test(t));

  const excerpt = [];
  let total = 0;
  for (const p of paras) {
    if (excerpt.length >= 3) break;
    excerpt.push(p);
    total += p.length;
    if (total > 650) break;
  }
  if (excerpt.length && total > 700) {
    excerpt[excerpt.length - 1] = trimToSentence(excerpt.join(" "), 700);
    return [excerpt[excerpt.length - 1]];
  }
  return excerpt;
}

async function fetchPublisherArticle(url, title, source) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(20000),
    headers: { "user-agent": BROWSER_UA },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();

  let image =
    metaContent(html, "property", "og:image") ||
    metaContent(html, "name", "twitter:image") ||
    "";
  if (image) {
    try {
      image = new URL(image, url).href;
    } catch {
      image = "";
    }
    if (/logo/i.test(image)) image = "";
  }
  if (!image) {
    // Fallback: foto konten terbesar di dalam artikel (ukuran WordPress
    // seperti -516x375 pada nama file), abaikan logo/avatar/ikon.
    const scope =
      html.match(/<article[\s\S]*?<\/article>/i)?.[0] ||
      html.match(/<main[\s\S]*?<\/main>/i)?.[0] ||
      html;
    const candidates = [...scope.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)]
      .map((m) => decodeEntities(m[1]))
      .filter((src) => !/logo|avatar|gravatar|icon|sprite|placeholder|spinner|\.svg($|\?)/i.test(src));
    let best = "";
    let bestArea = 0;
    for (const src of candidates) {
      const size = src.match(/-(\d+)x(\d+)\.[a-z]+(?:\?|$)/i);
      const area = size ? Number(size[1]) * Number(size[2]) : 0;
      if (area > bestArea) {
        bestArea = area;
        best = src;
      }
    }
    if (best) {
      try {
        image = new URL(best, url).href;
      } catch {
        image = "";
      }
    }
  }

  const description =
    metaContent(html, "property", "og:description") ||
    metaContent(html, "name", "description") ||
    "";
  const excerpt = extractExcerpt(html, title, source);
  return { image, description, excerpt };
}

async function main() {
  let all = [];
  for (const feed of FEEDS) {
    try {
      const items = await fetchFeed(feed);
      const matched = items.filter((i) => i.title && i.link && i.date && TOPIC.test(`${i.title} ${i.summary}`));
      console.log(`[news] ${feed.name}: ${items.length} items, ${matched.length} on-topic`);
      all = all.concat(matched);
    } catch (e) {
      console.warn(`[news] ${feed.name} gagal diambil: ${e.message}`);
    }
  }

  // Urut terbaru dulu, buang judul yang sama.
  all.sort((a, b) => new Date(b.date) - new Date(a.date));
  const seen = new Set();
  const deduped = [];
  for (const a of all) {
    const key = a.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(a);
  }

  // Utamakan 45 hari terakhir; bila kurang dari 9, lengkapi dengan yang lebih lama.
  const now = Date.now();
  const fresh = deduped.filter((a) => now - new Date(a.date).getTime() <= 45 * 24 * 3600 * 1000);
  const older = deduped.filter((a) => !fresh.includes(a));
  const usedSlugs = new Set();
  const selected = [...fresh, ...older].slice(0, 9).map((a) => {
    let slug = slugify(a.title);
    if (usedSlugs.has(slug)) {
      let n = 2;
      while (usedSlugs.has(`${slug}-${n}`)) n++;
      slug = `${slug}-${n}`;
    }
    usedSlugs.add(slug);
    return { ...a, slug };
  });

  // Resolve link Google News -> URL artikel asli penerbit (satu POST batch),
  // lalu ambil gambar sampul asli (og:image) + paragraf pembuka dari tiap
  // penerbit sebagai ringkasan singkat. Semua best-effort: bila Google /
  // penerbit menolak, artikel tetap tampil dengan link Google News, gambar
  // lokal, dan ringkasan RSS seperti sebelumnya.
  const publisherUrls = await decodeGoogleNewsUrls(selected).catch(() => new Map());
  const articles = [];
  for (let i = 0; i < selected.length; i++) {
    const a = selected[i];
    delete a._locale;
    let image = pickImage(a);
    let summary = a.summary || `The latest Indonesian export-import coverage from ${a.source}.`;
    let excerpt = [];
    const publisherUrl = publisherUrls.get(i);
    if (publisherUrl) {
      a.link = publisherUrl;
      try {
        let pub;
        try {
          pub = await fetchPublisherArticle(publisherUrl, a.title, a.source);
        } catch {
          await new Promise((r) => setTimeout(r, 800));
          pub = await fetchPublisherArticle(publisherUrl, a.title, a.source);
        }
        if (pub.image) image = pub.image;
        if (pub.excerpt.length) {
          excerpt = pub.excerpt;
          summary = trimToSentence(pub.excerpt[0], 220);
        } else if (pub.description) {
          const desc = pub.description.replace(/^Foto:[^.]+\.\s*/, "").trim();
          if (desc) {
            excerpt = [trimToSentence(desc, 700)];
            summary = trimToSentence(desc, 220);
          }
        }
        console.log(`[news] artikel asli: ${a.title.slice(0, 60)} -> ${publisherUrl} (gambar: ${pub.image ? "asli" : "fallback lokal"})`);
      } catch (e) {
        console.warn(`[news] penerbit gagal diambil (${a.source}): ${e.message}`);
      }
    }
    articles.push({
      title: a.title,
      link: a.link,
      source: a.source,
      date: a.date,
      summary,
      slug: a.slug,
      image,
      excerpt,
    });
  }

  if (articles.length === 0) {
    if (existsSync(OUT_PATH)) {
      console.warn("[news] Tidak ada berita baru; memakai data lama di news-data.json");
      return;
    }
  }

  const payload = { generatedAt: new Date().toISOString(), articles };
  writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf8");
  console.log(`[news] ${articles.length} berita ditulis ke app/insights/news-data.json`);
  for (const a of articles) console.log(`  - [${a.date.slice(0, 10)}] ${a.title} (${a.source})`);
}

main().catch((e) => {
  console.warn(`[news] fetch gagal (${e.message}); build tetap lanjut`);
});
