import PageHero from "@/components/PageHero";
import { Flower } from "@/components/Graphics";
export const metadata = { title: "Flashback — Flytime Fest" };
const H = ["purple", "magenta", "orange"];
const HEIGHTS = [220, 300, 180, 340, 260, 200, 320, 240, 280];
export default function Flashback() {
  return (
    <>
      <PageHero eyebrow="Flashback" title="Relive the moments">Photos and video from past Flytime editions.</PageHero>
      <section className="section" style={{ paddingTop: 0, position: "relative" }}>
        <Flower size={260} style={{ left: -90, top: 0 }} color="#ff2e93" />
        <Flower size={260} style={{ right: -90, top: 0 }} color="#8b2cff" flip />
        <div className="wrap masonry" style={{ position: "relative", zIndex: 1 }}>
          {HEIGHTS.map((h, i) => (
            <div key={i} className={`hue-${H[i % 3]}`} style={{ height: h }}>Edition photo {i + 1}</div>
          ))}
        </div>
      </section>
    </>
  );
}
