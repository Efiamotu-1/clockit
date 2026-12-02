"use client";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { NIGHTS } from "@/data/site";

export default function ArtistCard({ artist }) {
  const night = NIGHTS.find((n) => n.key === artist.night);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-.5, .5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-.5, .5], [-8, 8]), { stiffness: 200, damping: 20 });
  const initials = artist.name.split(" ").filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(0, 2).join("");

  return (
    <motion.article className="acard" style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
      <div className={`photo hue-${night.hue}`} role="img" aria-label={`${artist.name} photo placeholder`}>
        <span className="initials">{initials}</span>
        <div className="tags">
          <span className="badge date">{night.date}</span>
          {artist.age16 && <span className="badge age">16+</span>}
        </div>
      </div>
      <div className="info">
        <h3 className="display">{artist.name}</h3>
        <span className="badge" style={{ alignSelf: "flex-start" }}>{artist.genre}</span>
        <Link href={`/tickets#${night.key}`} className="btn btn-ghost" style={{ marginTop: ".6rem", alignSelf: "flex-start" }}>
          Tickets for {night.day}
        </Link>
      </div>
    </motion.article>
  );
}
