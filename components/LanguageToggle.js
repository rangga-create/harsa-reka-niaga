"use client";

import { useEffect, useRef, useState } from "react";
import dictionary from "../lib/i18n-dictionary.json";

// Toggle English/Indonesia: teks Inggris di seluruh halaman diterjemahkan
// memakai kamus lib/i18n-dictionary.json (EN -> ID untuk semua string situs).
// Pilihan bahasa disimpan di localStorage dan diterapkan ke teks yang sudah
// ter-render di DOM, termasuk setelah navigasi/routing di sisi client.
const STORAGE_KEY = "hr-lang";
const ATTRS = ["placeholder", "alt", "title", "aria-label"];

export default function LanguageToggle() {
  const [lang, setLang] = useState("en");
  const langRef = useRef("en");
  const textOriginals = useRef(new WeakMap());
  const attrOriginals = useRef(new WeakMap());
  const titleOriginal = useRef(null);
  const titleApplied = useRef(null);

  function apply(targetLang) {
    langRef.current = targetLang;
    document.documentElement.lang = targetLang === "id" ? "id" : "en";

    // Judul tab/halaman (berubah tiap route dari metadata Next).
    if (titleApplied.current === null || document.title !== titleApplied.current) {
      titleOriginal.current = document.title;
    }
    const titleKey = (titleOriginal.current || "").replace(/\s+/g, " ").trim();
    const nextTitle = targetLang === "id" && dictionary[titleKey] ? dictionary[titleKey] : titleOriginal.current;
    if (nextTitle && document.title !== nextTitle) document.title = nextTitle;
    titleApplied.current = nextTitle;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest("[data-no-translate]")) return NodeFilter.FILTER_REJECT;
        if (parent.tagName === "SCRIPT" || parent.tagName === "STYLE" || parent.tagName === "TEXTAREA") {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.textContent.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (!textOriginals.current.has(node)) textOriginals.current.set(node, node.textContent);
      const original = textOriginals.current.get(node);
      const key = original.replace(/\s+/g, " ").trim();
      let replacement = original;
      if (targetLang === "id" && dictionary[key]) {
        const leading = original.match(/^\s*/)[0];
        const trailing = original.match(/\s*$/)[0];
        replacement = leading + dictionary[key] + trailing;
      }
      if (node.textContent !== replacement) node.textContent = replacement;
    }

    document.querySelectorAll("[placeholder], [alt], [title], [aria-label]").forEach((el) => {
      if (el.closest("[data-no-translate]")) return;
      let stored = attrOriginals.current.get(el);
      if (!stored) {
        stored = {};
        attrOriginals.current.set(el, stored);
      }
      for (const attr of ATTRS) {
        if (!el.hasAttribute(attr)) continue;
        if (!(attr in stored)) stored[attr] = el.getAttribute(attr);
        const original = stored[attr];
        const key = original.replace(/\s+/g, " ").trim();
        const next = targetLang === "id" && dictionary[key] ? dictionary[key] : original;
        if (el.getAttribute(attr) !== next) el.setAttribute(attr, next);
      }
    });
  }

  function choose(nextLang) {
    setLang(nextLang);
    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // localStorage tidak tersedia (mis. mode privat) — pilihan tetap diterapkan sesi ini.
    }
    apply(nextLang);
  }

  useEffect(() => {
    let initial = "en";
    try {
      if (localStorage.getItem(STORAGE_KEY) === "id") initial = "id";
    } catch {
      // abaikan, pakai English
    }
    setLang(initial);
    apply(initial);

    let raf = 0;
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => apply(langRef.current));
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const btnStyle = (active) => ({
    background: active ? "#E3C99B" : "transparent",
    color: active ? "#122B23" : "#E3C99B",
    fontWeight: "700",
    fontSize: "12px",
    letterSpacing: "0.06em",
    padding: "8px 16px",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
  });

  return (
    <div
      data-no-translate
      aria-label="Language / Bahasa"
      style={{
        // Sengaja di pojok kanan bawah dengan z-index di atas badge Netlify
        // (iframe #nl-badge-frame milik Netlify, z-index 2147483645) supaya
        // toggle bahasa menimpanya. Lihat catatan di commit: ini menimpa
        // secara visual, bukan mematikan badge dari setting Netlify.
        position: "fixed",
        right: "12px",
        bottom: "10px",
        zIndex: 2147483647,
        display: "flex",
        gap: "4px",
        background: "#122B23",
        border: "1px solid #E3C99B",
        borderRadius: "999px",
        padding: "5px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
      }}
    >
      <button type="button" onClick={() => choose("en")} aria-pressed={lang === "en"} style={btnStyle(lang === "en")}>
        English
      </button>
      <button type="button" onClick={() => choose("id")} aria-pressed={lang === "id"} style={btnStyle(lang === "id")}>
        Indonesia
      </button>
    </div>
  );
}
