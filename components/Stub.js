import PageHero from "./PageHero";
export default function Stub({ eyebrow, title, children }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 800 }}><p className="lead">{children}</p></div>
      </section>
    </>
  );
}
