"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { NIGHTS, ARTISTS } from "@/data/site";

export default function LineupPreview() {
  const [i, setI] = useState(0);
  const n = NIGHTS[i];
  return (
    <div>
      <div className="tabs" role="tablist" style={{ marginBottom: "1.5rem" }}>
        {NIGHTS.map((x, k) => (
          <button key={x.key} role="tab" aria-selected={i === k} className={`tab ${i === k ? "on" : ""}`} onClick={() => setI(k)}>
            {x.day} · {x.date}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={n.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
          className={`card hue-${n.hue}`} style={{ padding: "clamp(1.5rem,4vw,3rem)" }}>
          <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", alignItems: "center" }}>
            <span className="badge date">{n.date}</span>
            {n.key === "tuesday" && <span className="badge age">16+ age restriction</span>}
          </div>
          <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: ".4rem" }}>
            {ARTISTS.filter((a) => a.night === n.key).map((a) => (
              <div key={a.name} className="display" style={{ fontSize: "clamp(2.2rem,7vw,5rem)" }}>{a.name}</div>
            ))}
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: ".8rem", flexWrap: "wrap" }}>
            <Link href={`/tickets#${n.key}`} className="btn btn-primary">Get {n.day} tickets</Link>
            <Link href="/lineup" className="btn btn-ghost">Full lineup</Link>
          </div>
        </motion.div>
      </AnimatePresence>
      <p style={{ color: "var(--muted)", marginTop: "1rem" }}>Eko Convention Centre, Victoria Island, Lagos.</p>
    </div>
  );
}
