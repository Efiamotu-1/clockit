"use client";
import { useState } from "react";
import { ARTISTS } from "@/data/site";
import ArtistCard from "./ArtistCard";

const FILTERS = [["all", "All"], ["tuesday", "Tuesday"], ["wednesday", "Wednesday"], ["thursday", "Thursday"]];

export default function LineupBoard() {
  const [f, setF] = useState("all");
  const list = ARTISTS.filter((a) => f === "all" || a.night === f);
  return (
    <>
      <div className="tabs" role="tablist" style={{ marginBottom: "2rem" }}>
        {FILTERS.map(([k, l]) => (
          <button key={k} className={`tab ${f === k ? "on" : ""}`} onClick={() => setF(k)}>{l}</button>
        ))}
        <button className="tab" onClick={() => setF("all")}>Clear</button>
      </div>
      <div className="grid g3" key={f}>
        {list.map((a) => <ArtistCard key={a.name} artist={a} />)}
      </div>
    </>
  );
}
