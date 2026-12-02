"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Brand from "./Logo";

const ABOUT = [
  { href: "/about", label: "About Us" },
  { href: "/travel", label: "Getting Here" },
  { href: "/faqs", label: "Faqs" },
  { href: "/rules", label: "Flytime Rules" },
];
const LINKS = [
  { href: "/lineup", label: "Lineup" },
  { href: "/tickets", label: "Tickets" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); setDd(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  const aboutActive = ABOUT.some((a) => a.href === path);

  return (
    <>
      <header className="header">
        <Link href="/" aria-label="Flytime Fest home" style={{ position: "relative", zIndex: 1001 }}><Brand /></Link>
        <div className="rightsec">
        <nav className="nav" aria-label="Main">
          <Link href="/" className={`link ${path === "/" ? "active" : ""}`}>Home</Link>
          <div className="dd" onMouseEnter={() => setDd(true)} onMouseLeave={() => setDd(false)}>
            <button aria-expanded={dd} onClick={() => setDd(!dd)} className={aboutActive ? "active" : ""}>About <span style={{ fontWeight: 400 }}>⌵</span></button>
            {dd && (
              <div className="dd-menu">
                <div className="dd-box">
                  {ABOUT.map((a) => <Link key={a.href} href={a.href}>{a.label}</Link>)}
                </div>
              </div>
            )}
          </div>
          {LINKS.map((n) => (
            <Link key={n.href} href={n.href} className={`link ${path === n.href ? "active" : ""}`}>{n.label}</Link>
          ))}
        </nav>
        </div>
        <button className={`burger ${open ? "open" : ""}`} onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          <span /><span />
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
            {[{ href: "/", label: "Home" }, ...ABOUT, ...LINKS].map((n, i) => (
              <motion.div key={n.href} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.04 }}>
                <Link href={n.href} className="big">{n.label}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
