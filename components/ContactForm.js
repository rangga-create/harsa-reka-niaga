"use client";

import { useState } from "react";

// Form kontak: submit ke Netlify Forms via skeleton /__forms.html, lalu redirect ke /thank-you.
export default function ContactForm() {
  const [status, setStatus] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("Sending...");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error("Submit failed");
      window.location.href = "/thank-you";
    } catch {
      setStatus("Sorry, your message could not be sent. Please try again.");
    }
  }

  return (
    <form
      className="form"
      name="contact"
      method="POST"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Don’t fill this out if you’re human: <input name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <input name="name" required placeholder="Your name" autoComplete="name" />
      <input name="email" type="email" required placeholder="Business email" autoComplete="email" />
      <input name="company" placeholder="Company / organization" autoComplete="organization" />
      <select name="type" defaultValue="">
        <option value="">Type of inquiry</option>
        <option>Sourcing requirement</option>
        <option>Supplier partnership</option>
        <option>Trade collaboration</option>
        <option>Other</option>
      </select>
      <textarea name="message" required placeholder="Tell us about your requirement..."></textarea>
      <button className="btn btn-primary" type="submit">Send Inquiry →</button>
      <p role="status" style={{ margin: "0", fontSize: "14px", color: "#835C2E" }}>{status}</p>
    </form>
  );
}
