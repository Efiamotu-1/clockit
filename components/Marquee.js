const TEXT = "WE OWN DECEMBER • FROM NIGERIA TO THE WORLD • ALL ROADS LEAD TO FLYTIME • ";
export default function Marquee({ dark = false, text = TEXT }) {
  const items = Array.from({ length: 8 });
  return (
    <div className={`marquee ${dark ? "dark" : ""}`} aria-hidden="true">
      <div className="marquee-track">
        {items.map((_, i) => <span key={i}>{text}</span>)}
      </div>
    </div>
  );
}
