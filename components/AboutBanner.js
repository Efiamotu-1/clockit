/* eslint-disable @next/next/no-img-element */
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";

const SPONSORS = [
  { src: "providus.png", alt: "Providus Unity Bank", w: 62 },
  { src: "cene.png", alt: "Cene", w: 44 },
  { src: "flytime.png", alt: "Flytime", w: 33 },
  { src: "coca-cola.png", alt: "Coca-Cola", w: 57 },
  { src: "hennessy.png", alt: "Hennessy", w: 60 },
];

// Drop the cut-out photo of the two women at public/images/flytime-people.(png|webp|jpg) and it appears automatically.
function findPhoto() {
  for (const ext of ["png", "webp", "jpg", "jpeg"]) {
    if (fs.existsSync(path.join(process.cwd(), "public/images", `flytime-people.${ext}`))) return `/images/flytime-people.${ext}`;
  }
  return null;
}

function Strip() {
  return (
    <div className="spons-set">
      {Array.from({ length: 12 }).flatMap((_, r) =>
        SPONSORS.map((s) => (
          <span className="spons-cell" key={`${r}-${s.src}`}>
            <img src={`/brand/sponsors/${s.src}`} alt={r === 0 ? s.alt : ""} style={{ width: s.w }} />
          </span>
        ))
      )}
    </div>
  );
}

export default function AboutBanner() {
  const photo = findPhoto();
  return (
    <section className="about" id="about">
      <div className="about-bg" aria-hidden="true"><div className="grain" /></div>

      <div className="spons" id="sponsors">
        <div className="spons-track"><Strip /><Strip /></div>
      </div>

      <div className="about-body">
        {photo && <img className="about-people" src={photo} alt="Flytime Fest guests" />}
        <div className="about-text">
          <h2 className="about-h">
            <span className="n">ROAD</span> <span className="w">TO</span> <span className="w">22</span> <span className="n">YEARS!</span>
          </h2>
          <p className="about-sub colored">Started in 2017, we are proud to be dedicated curators of premium African entertainment experiences.</p>
          <p className="about-sub">As curators of the largest music concerts in Nigeria, over 300 African Artists have graced Flytime stages. Flytime Fest has created bridges between art and entertainment from Nigeria to the World.</p>
          <Link href="/about" className="about-btn">
            About Us
            <svg width="20" height="20" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 22 L30 30 L22 8 Z" /><path d="M30 30 L60 14 L44 44 Z" /><path d="M22 36 L44 44 L30 58 Z" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
