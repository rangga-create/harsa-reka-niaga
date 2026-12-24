"use client";

import { useEffect } from "react";

// Scroll reveal: section (selain hero) muncul halus saat masuk viewport.
// Dipasang lewat template.js agar terinisialisasi ulang di setiap navigasi.
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Hero dilewati: section yang memuat <header> adalah hero halaman.
    const sections = [...document.querySelectorAll("section")].filter(
      (s) => !s.querySelector(":scope header")
    );
    if (!sections.length) return;

    // Arah masuk bergantian kiri/kanan mengikuti urutan section.
    sections.forEach((s, i) => s.classList.add("reveal", i % 2 === 0 ? "reveal-l" : "reveal-r"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-inview");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return null;
}
