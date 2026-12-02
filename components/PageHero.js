import { Flower } from "./Graphics";
export default function PageHero({ eyebrow, title, children, watermark }) {
  return (
    <section className="phero">
      {watermark && (
        <div className="watermark" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} style={{ transform: `translateX(${i % 2 ? "-8%" : "0"})` }}>{`${watermark} ${watermark} ${watermark}`}</span>
          ))}
        </div>
      )}
      <Flower size={240} style={{ left: -70, top: 120 }} color="#8b2cff" />
      <Flower size={240} style={{ right: -70, top: 120 }} color="#ff7a1a" flip />
      <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display h1" style={{ margin: ".6rem 0 1rem" }}>{title}</h1>
        {children && <div className="lead" style={{ margin: "0 auto" }}>{children}</div>}
      </div>
    </section>
  );
}
