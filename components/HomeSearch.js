"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PRODUCTS as CATALOG_PRODUCTS } from "../lib/products";

// Search bar hero = quick RFQ, bukan search stok (stok dikonfirmasi per inquiry).
// Isian dibawa ke /inquiry sebagai query param, lalu InquiryForm mem-prefill
// product/volume/destination/contact (contact berisi "@" -> email, selain itu -> phone)
// dan interest "A product requirement". Semua field opsional: kosong pun tetap lanjut.
const PRODUCT_SUGGESTIONS = [
  ...CATALOG_PRODUCTS.map((p) => `${p.name} (${p.aliasId})`),
  "Agricultural Products",
  "Feed Ingredients",
  "Plantation Products",
  "Industrial Materials",
];
const PORTS = [
  "Tanjung Priok, Jakarta",
  "Tanjung Perak, Surabaya",
  "Tanjung Emas, Semarang",
  "Soekarno-Hatta, Makassar",
  "Belawan, Medan",
  "Banjarmasin",
  "Pontianak",
  "Singapore",
];

function Field({ id, label, icon, active, onFocus, children }) {
  return (
    <div className={"field" + (active ? " active" : "")} onFocus={onFocus}>
      {icon}
      <span>
        <label className="fl" htmlFor={id}>{label}</label>
        {children}
      </span>
    </div>
  );
}

const ICON = {
  pin: (<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>),
  box: (<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" /><path d="M3 8l9 5 9-5M12 13v8" /></svg>),
  map: (<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" /><path d="M9 4v14M15 6v14" /></svg>),
  chat: (<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8 8 0 01-8 8H7l-4 3V11.5a8 8 0 018-8h2a8 8 0 018 8z" /></svg>),
};

export default function HomeSearch() {
  const router = useRouter();
  const [active, setActive] = useState("product");
  const [vals, setVals] = useState({ product: "", volume: "", destination: "", contact: "" });
  const set = (key) => (e) => setVals((v) => ({ ...v, [key]: e.target.value }));

  function onSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(vals)) {
      const v = value.trim();
      if (v) params.set(key, v);
    }
    if ([...params.values()].length > 0) params.set("service", "A product requirement");
    router.push(params.toString() ? `/inquiry?${params}` : "/inquiry");
  }

  const inputProps = (key) => ({
    className: "fv",
    id: `home-${key}`,
    name: key,
    type: "text",
    value: vals[key],
    onChange: set(key),
  });

  return (
    <>
      <form className="searchbar" onSubmit={onSubmit} role="search" aria-label="Start an inquiry">
        <Field id="home-product" label="Product" icon={ICON.pin} active={active === "product"} onFocus={() => setActive("product")}>
          <input {...inputProps("product")} placeholder="Any product" list="home-product-suggestions" autoComplete="off" />
        </Field>
        <Field id="home-volume" label="Volume" icon={ICON.box} active={active === "volume"} onFocus={() => setActive("volume")}>
          <input {...inputProps("volume")} placeholder="e.g. 100 MT" autoComplete="off" />
        </Field>
        <Field id="home-destination" label="Destination" icon={ICON.map} active={active === "destination"} onFocus={() => setActive("destination")}>
          <input {...inputProps("destination")} placeholder="Port or city" list="home-port-suggestions" autoComplete="off" />
        </Field>
        <Field id="home-contact" label="Contact" icon={ICON.chat} active={active === "contact"} onFocus={() => setActive("contact")}>
          <input {...inputProps("contact")} placeholder="Email or WhatsApp" autoComplete="off" />
        </Field>
        <button className="search-btn" type="submit" aria-label="Continue to inquiry" title="Continue to inquiry">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
        </button>
        <datalist id="home-product-suggestions">
          {PRODUCT_SUGGESTIONS.map((p) => (<option key={p} value={p} />))}
        </datalist>
        <datalist id="home-port-suggestions">
          {PORTS.map((p) => (<option key={p} value={p} />))}
        </datalist>
      </form>
      <p className="search-hint">Start here — these details carry over to your inquiry form. Availability &amp; pricing are confirmed per requirement.</p>
    </>
  );
}
