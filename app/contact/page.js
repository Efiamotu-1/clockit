import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
export const metadata = { title: "Contact — Flytime Fest" };
export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Support" title="Contact us">
        Email <a href="mailto:hello@flytimefest.com" style={{ color: "var(--gold)" }}>hello@flytimefest.com</a> or use the form.
      </PageHero>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap" style={{ maxWidth: 700 }}><ContactForm /></div></section>
    </>
  );
}
