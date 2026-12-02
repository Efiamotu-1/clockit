"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bird } from "./Graphics";

export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [done]);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + Math.ceil(Math.random() * 6));
      setPct(p);
      if (p >= 100) { clearInterval(id); setTimeout(() => setDone(true), 400); }
    }, 55);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="preloader" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <div className="pre-bird"><Bird size={120} spin /></div>
          <div className="pre-count"><span>{pct}%</span></div>
          <div className="pre-bar"><div><i style={{ width: `${pct}%` }} /></div></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
