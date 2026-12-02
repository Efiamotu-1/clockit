import AboutBanner from "@/components/AboutBanner";
import FaqSection from "@/components/FaqSection";
import { TICKET_URL } from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="grain" aria-hidden="true" />
        <div className="hero-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-art" src="/brand/hero-countdown.svg" alt="Eko Convention Center, Dec. 22-24. Flytimefest is coming. The countdown is on." />
          <a href={TICKET_URL} target="_blank" rel="noopener noreferrer" className="hero-cta">Buy Your Presale Tickets</a>
        </div>
      </section>
      <AboutBanner />
      <FaqSection />
    </>
  );
}
