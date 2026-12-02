import Faq from "./Faq";
export default function FaqSection({ all = false }) {
  return (
    <section className="faq-sec" id="faqs">
      <div className="grain" aria-hidden="true" />
      <h2 className="faq-h">FAQs</h2>
      <Faq all={all} />
    </section>
  );
}
