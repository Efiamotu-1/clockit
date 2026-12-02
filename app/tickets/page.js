import PageHero from "@/components/PageHero";
import TicketNights from "@/components/TicketNights";
import Concierge from "@/components/Concierge";
import Marquee from "@/components/Marquee";
export const metadata = { title: "All roads lead to Flytime — Flytime Fest 2026" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Tickets" title="All roads lead to Flytime" watermark="FROM NIGERIA TO THE WORLD">
        Pick your night. Tickets are sold through our official partner, Cene.
      </PageHero>
      <Marquee />
      <section className="section">
        <div className="wrap">
          <TicketNights  />
          <Concierge />
        </div>
      </section>
    </>
  );
}
