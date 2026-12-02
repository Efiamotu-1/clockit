import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
export const metadata = { title: "Fly Village — Flytime Fest" };
const ITEMS = [["Food", "Street classics and chef-led kitchens."], ["Drinks", "Cocktail bars, craft pours and fresh juices."], ["Fashion", "Local designers and festival-ready pieces."], ["Vendors", "Art, accessories and lifestyle brands."]];
export default function FlyVillage() {
  return (
    <>
      <PageHero eyebrow="Outdoor marketplace" title="Fly Village">Eat, drink, shop and hang out before and between sets.</PageHero>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap grid g2">
          {ITEMS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}><div className="card"><h3 className="display h2 grad-text">{t}</h3><p style={{ color: "var(--muted)" }}>{d}</p></div></Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
