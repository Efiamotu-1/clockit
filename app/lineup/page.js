import PageHero from "@/components/PageHero";
import LineupBoard from "@/components/LineupBoard";
export const metadata = { title: "Lineup — Flytime Fest 2026" };
export default function Lineup() {
  return (
    <>
      <PageHero eyebrow="22 · 23 · 24 December 2026" title="The Lineup 2026" />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap"><LineupBoard /></div>
      </section>
    </>
  );
}
