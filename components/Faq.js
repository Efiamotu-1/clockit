"use client";
import { useState } from "react";
import { FAQS } from "@/data/site";

export default function Faq({ all = false }) {
  const [open, setOpen] = useState(-1);
  const list = all ? FAQS : FAQS.filter((f) => !f.extra);
  return (
    <div className="faq-list">
      {list.map((f, i) => (
        <div key={f.q} className={`faq-slab ${open === i ? "open" : ""}`}>
          <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{f.q}</button>
          <span className="faq-plus" aria-hidden="true">{open === i ? "−" : "+"}</span>
          {open === i && (
            <div className="faq-a">
              {f.block ? (
                <div className="blk">{f.parts.map((x) => (<div key={x.h}><h4>{x.h}</h4><p>{x.p}</p></div>))}</div>
              ) : f.parts.map((x, k) => <p key={k}>{x.p}</p>)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
