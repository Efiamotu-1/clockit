import PageHero from "@/components/PageHero";
export const metadata = { title: "Rules — Flytime Fest" };
export default function Rules() {
  return (
    <>
      <PageHero eyebrow="Entry policy" title="Festival rules" />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap grid g2">
          <div className="card"><h3 className="display h2">Entry</h3>
            <ul className="list" style={{ marginTop: "1rem" }}>
              <li>Day 1 (Tuesday 22.12.2026) is strictly 16+.</li>
              <li>A valid ticket and ID are required for entry.</li>
              <li>All guests are subject to search.</li>
              <li>Tickets are non-transferable once scanned.</li>
            </ul></div>
          <div className="card"><h3 className="display h2">Not allowed</h3>
            <ul className="list" style={{ marginTop: "1rem" }}>
              <li>Weapons or sharp objects</li><li>Illegal substances</li><li>Outside food and drinks</li>
              <li>Professional cameras and drones</li><li>Glass bottles</li>
            </ul></div>
        </div>
      </section>
    </>
  );
}
