import PageHero from "@/components/PageHero";
export const metadata = { title: "Travel — Flytime Fest" };
const ADDR = "Eko Convention Centre, Eko Hotel & Suites, Plot 1415 Adetokunbo Ademola Street, Victoria Island, Lagos, Nigeria";
export default function Travel() {
  return (
    <>
      <PageHero eyebrow="Getting here" title="Travel">Everything you need to reach Eko Convention Centre.</PageHero>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap grid g2">
          <div className="card">
            <p className="eyebrow">Venue</p>
            <h3 className="display h2" style={{ margin: ".4rem 0 1rem" }}>Eko Convention Centre</h3>
            <p>{ADDR}</p>
            <h4 className="display" style={{ fontSize: "1.6rem", margin: "1.5rem 0 .5rem" }}>Parking</h4>
            <p style={{ color: "var(--muted)" }}>On-site parking is limited. Use ride-hailing where possible and allow extra time for traffic around Victoria Island.</p>
            <h4 className="display" style={{ fontSize: "1.6rem", margin: "1.5rem 0 .5rem" }}>Nearby hotels</h4>
            <ul className="list"><li>Eko Hotel &amp; Suites (on site)</li><li>Add more nearby hotel recommendations here</li></ul>
          </div>
          <iframe title="Map to Eko Convention Centre" loading="lazy" style={{ border: 0, width: "100%", minHeight: 420, borderRadius: 22, filter: "invert(.9) hue-rotate(180deg)" }}
            src={`https://www.google.com/maps?q=${encodeURIComponent(ADDR)}&output=embed`} />
        </div>
      </section>
    </>
  );
}
