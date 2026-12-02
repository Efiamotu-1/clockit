"use client";
import { useState } from "react";
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <div className="card"><h3 className="display h2 grad-text">Message sent</h3><p>We&apos;ll get back to you soon.</p></div>;
  return (
    <form className="card grid" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <input className="field" required placeholder="Name" aria-label="Name" />
      <input className="field" required type="email" placeholder="Email" aria-label="Email" />
      <textarea className="field" required placeholder="How can we help?" aria-label="Message" />
      <button className="btn btn-grad" type="submit" style={{ justifySelf: "start" }}>Send message</button>
    </form>
  );
}
