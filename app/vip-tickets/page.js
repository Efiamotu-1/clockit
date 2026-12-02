import PageHero from "@/components/PageHero";
import TicketNights from "@/components/TicketNights";
import Concierge from "@/components/Concierge";
import Marquee from "@/components/Marquee";
export const metadata = { title: "VIP Tickets — Flytime Fest 2026" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Tickets" title="VIP Tickets" watermark="FROM NIGERIA TO THE WORLD">
        Pick your night. Tickets are sold through our official partner, Cene.
      </PageHero>
      <Marquee />
      <section className="section">
        <div className="wrap">
          <TicketNights focus="VIP" />
          <Concierge />
        </div>
      </section>
    </>
  );
}
