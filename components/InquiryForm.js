"use client";

import { useEffect, useState } from "react";

// Pengganti script inquiry.html asli: prefill dari URL (?service= / ?topic= / ?product=
// / ?volume= / ?destination= / ?contact= dari search bar hero HomeSearch; contact berisi "@" -> email, selain itu -> phone)
// dan submit ke Netlify Forms via skeleton /__forms.html, lalu redirect ke /thank-you.
const INTEREST_OPTIONS = [
  "Sourcing & Procurement",
  "Trade Brokerage",
  "Sales Representation",
  "Trade Coordination",
  "A product requirement",
  "Documentation request",
];
const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "Flexible / planning ahead",
];

const EMPTY = {
  name: "", email: "", company: "", phone: "", interest: "", product: "",
  volume: "", spec: "", packaging: "", destination: "", timeline: "", message: "",
};

function Field({ label, htmlFor, children }) {
  return (
    <div>
      <label className="l" htmlFor={htmlFor}>{label}</label>
      {children}
    </div>
  );
}

export default function InquiryForm() {
  const [vals, setVals] = useState(EMPTY);
  const [status, setStatus] = useState("");
  const set = (key) => (e) => setVals((v) => ({ ...v, [key]: e.target.value }));

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const interest = params.get("service") || params.get("topic");
    const product = params.get("product");
    const volume = params.get("volume");
    const destination = params.get("destination");
    const contact = params.get("contact")?.trim();
    setVals((v) => ({
      ...v,
      ...(interest && INTEREST_OPTIONS.includes(interest) ? { interest } : {}),
      ...(product ? { product } : {}),
      ...(volume ? { volume } : {}),
      ...(destination ? { destination } : {}),
      ...(contact ? (contact.includes("@") ? { email: contact } : { phone: contact }) : {}),
    }));
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("Sending your inquiry...");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error("Submit failed");
      window.location.href = "/thank-you";
    } catch {
      setStatus("Sorry, your inquiry could not be sent. Please try again.");
    }
  }

  return (
    <form id="rfq-form" name="inquiry" method="POST" data-netlify-honeypot="bot-field" onSubmit={onSubmit} style={{ flex: "1 1 520px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E6DFCF", borderRadius: "20px", padding: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
      <input type="hidden" name="form-name" value="inquiry" />
      <p hidden>
        <label>
          Don’t fill this out if you’re human: <input name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "18px" }}>
        <Field label="Your name *" htmlFor="f-name">
          <input className="fld" id="f-name" name="name" type="text" placeholder="Your name" required value={vals.name} onChange={set("name")} />
        </Field>
        <Field label="Business email *" htmlFor="f-email">
          <input className="fld" id="f-email" name="email" type="email" placeholder="Business email" required value={vals.email} onChange={set("email")} />
        </Field>
        <Field label="Company / organization" htmlFor="f-company">
          <input className="fld" id="f-company" name="company" type="text" placeholder="Company / organization" value={vals.company} onChange={set("company")} />
        </Field>
        <Field label="Phone / WhatsApp" htmlFor="f-phone">
          <input className="fld" id="f-phone" name="phone" type="tel" placeholder="Phone / WhatsApp" value={vals.phone} onChange={set("phone")} />
        </Field>
        <Field label="I am interested in" htmlFor="f-interest">
          <select className="fld" id="f-interest" name="interest" value={vals.interest} onChange={set("interest")}>
            <option value="">Select a service or topic</option>
            {INTEREST_OPTIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Product / commodity" htmlFor="f-product">
          <input className="fld" id="f-product" name="product" type="text" placeholder="e.g. Corn" value={vals.product} onChange={set("product")} />
        </Field>
        <Field label="Estimated volume" htmlFor="f-volume">
          <input className="fld" id="f-volume" name="volume" type="text" placeholder="e.g. 100 MT" value={vals.volume} onChange={set("volume")} />
        </Field>
        <Field label="Specification / grade" htmlFor="f-spec">
          <input className="fld" id="f-spec" name="specification" type="text" placeholder="Specification or grade" value={vals.spec} onChange={set("spec")} />
        </Field>
        <Field label="Packaging" htmlFor="f-packaging">
          <input className="fld" id="f-packaging" name="packaging" type="text" placeholder="e.g. Bulk / bagged" value={vals.packaging} onChange={set("packaging")} />
        </Field>
        <Field label="Delivery destination" htmlFor="f-destination">
          <input className="fld" id="f-destination" name="destination" type="text" placeholder="Port or city" value={vals.destination} onChange={set("destination")} />
        </Field>
        <Field label="Timeline" htmlFor="f-timeline">
          <select className="fld" id="f-timeline" name="timeline" value={vals.timeline} onChange={set("timeline")}>
            <option value="">Select a timeline</option>
            {TIMELINE_OPTIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Tell us about your requirement *" htmlFor="f-message">
        <textarea className="fld" id="f-message" name="message" rows={5} placeholder="Tell us about your requirement..." required value={vals.message} onChange={set("message")}></textarea>
      </Field>
      <button className="btn" type="submit" style={{ alignSelf: "flex-start", background: "#122B23", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "16px 32px", border: "0", borderRadius: "999px", cursor: "pointer" }}>Send inquiry →</button>
      <p role="status" style={{ margin: "0", fontSize: "14px", color: "#835C2E" }}>{status}</p>
      <p style={{ margin: "0", fontSize: "13px" }}>Submitting sends your inquiry directly to our team — we reply to the business email you provide.</p>
    </form>
  );
}
