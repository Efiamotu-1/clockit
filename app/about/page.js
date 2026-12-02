import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
export const metadata = { title: "About — Flytime Fest" };
const STATS = [["2017", "Year we started"], ["300+", "African artists on our stages"], ["3", "Nights, one roof"]];
export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title="Our story">
        Flytime Promotions: dedicated curators of premium African entertainment experiences.
      </PageHero>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid g3">
            {STATS.map(([n, l], i) => (
              <Reveal key={l} delay={i * 0.1}><div className="card"><div className="display stat grad-text">{n}</div><p>{l}</p></div></Reveal>
            ))}
          </div>
          <Reveal><p className="lead" style={{ marginTop: "3rem" }}>Started in 2017, Flytime has grown into the home of the largest music concerts in Nigeria. Every December we turn Lagos into the centre of African music, with full-scale production, world-class sound and lighting, and a lineup that bridges art and entertainment from Nigeria to the World.</p></Reveal>
          <Reveal><p className="lead" style={{ marginTop: "1.5rem" }}>Past editions have featured some of the biggest names in African and international music. Add your list of past headliners here.</p></Reveal>
        </div>
      </section>
    </>
  );
}
