"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import HomeSearch from "./HomeSearch";

// Tiga kategori unggulan hero. Urutan awal dipertahankan seperti desain asli:
// tengah = Plantation, kecil atas = Agricultural (jagung), kecil bawah = Trade (pelabuhan).
const SLIDES = [
  {
    id: "agriculture",
    label: "Agricultural products",
    bg: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=2000&q=85",
    orb: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "plantation",
    label: "Plantation products",
    bg: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=2000&q=85",
    orb: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "trade",
    label: "Trade and logistics",
    bg: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=2000&q=85",
    orb: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80",
  },
];

export default function HomeHero() {
  const [active, setActive] = useState(1); // mulai di tengah: Plantation, seperti aslinya
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), 4500);
    return () => clearInterval(id);
  }, [paused]);

  const center = SLIDES[active];
  const top = SLIDES[(active + SLIDES.length - 1) % SLIDES.length];
  const bottom = SLIDES[(active + 1) % SLIDES.length];

  return (
    <header className="hero">
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          className={"hero-bg" + (i === active ? " is-active" : "")}
          style={{ backgroundImage: `url('${s.bg}')` }}
          aria-hidden="true"
        />
      ))}
      <div className="hero-shade" aria-hidden="true" />

      <nav className="topbar">
        <div className="wrap nav-in">
          <div className="nav-left">
            <Link className="brand" href="/">
              <span className="monogram"><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></span>
              <span className="brand-name">HARSA REKA NIAGA<small>SOURCING &amp; TRADE</small></span>
            </Link>
            <button className="nav-drop">Explore
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </button>
          </div>
          <div className="nav-center">
            <Link href="/" className="active">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/solutions">Our Solutions</Link>
            <Link href="/products">Products</Link>
            <Link href="/documentation">Documentation</Link>
          </div>
          <div className="nav-right">
            <Link className="partner" href="/contact">Partner with us</Link>
            <button className="icon-btn" aria-label="Language">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" /></svg>
            </button>
            <div className="pill">
              <button className="icon-btn" aria-label="Menu">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              </button>
              <span className="divider" />
              <button className="icon-btn" aria-label="Account">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2" /><path d="M5 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5" /></svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="wrap hero-content">
        <h1 className="ghost"><span>Find your</span><span>Supplier</span></h1>

        <div className="hero-right">
          <div className="hero-copy">
            <h2>Products to source</h2>
            <p>We connect business needs with relevant supply sources and trade opportunities through transparent coordination, careful sourcing, and value-driven partnerships.</p>
          </div>

          <div
            className="orbit"
            role="group"
            aria-label="Featured sourcing categories"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <span className="ring ring-1" aria-hidden="true"></span>
            <span className="ring ring-2" aria-hidden="true"></span>
            <button
              type="button"
              className="orb-btn orb-sm orb-top"
              aria-label={`Show ${top.label}`}
              onClick={() => setActive(SLIDES.indexOf(top))}
            >
              <img key={top.id} className="orb-img orb-in" src={top.orb} alt={top.label} />
            </button>
            <img key={center.id} className="orb orb-lg orb-in orb-breathe" src={center.orb} alt={center.label} />
            <button
              type="button"
              className="orb-btn orb-sm orb-bot"
              aria-label={`Show ${bottom.label}`}
              onClick={() => setActive(SLIDES.indexOf(bottom))}
            >
              <img key={bottom.id} className="orb-img orb-in" src={bottom.orb} alt={bottom.label} />
            </button>
          </div>
        </div>
      </div>

      <div className="wrap search-wrap">
        <HomeSearch />
      </div>
    </header>
  );
}
