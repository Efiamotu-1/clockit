import { NIGHTS, TICKET_URL } from "@/data/site";
const TYPES = [
  ["General Admission", "Access to the main arena and Fly Village."],
  ["VIP", "Premium viewing, dedicated bars and fast-track entry."],
  ["Table Reservation", "Reserved table, bottle service and host."],
];
export default function TicketNights({ focus }) {
  return (
    <div className="grid" style={{ gap: "2.5rem" }}>
      {NIGHTS.map((n) => (
        <div key={n.key} id={n.key} style={{ scrollMarginTop: 110 }}>
          <div style={{ display: "flex", gap: ".8rem", alignItems: "baseline", flexWrap: "wrap", marginBottom: "1rem" }}>
            <h2 className="display h2">{n.day}</h2>
            <span className="badge date">{n.date}</span>
            <span className="badge">{n.note}</span>
          </div>
          <div className="grid g3">
            {TYPES.map(([t, d]) => (
              <div key={t} className="card" style={{ outline: focus === t ? "2px solid var(--magenta)" : "none" }}>
                <h3 className="display" style={{ fontSize: "1.8rem" }}>{t}</h3>
                <p style={{ color: "var(--muted)", margin: ".6rem 0 1.2rem" }}>{d}</p>
                <a className="btn btn-grad" href={TICKET_URL} target="_blank" rel="noopener noreferrer">Get tickets on Cene</a>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
