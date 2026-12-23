"use client";

import { useState } from "react";
import { research, related } from "@/data";

const records = [...research.map(r => ({...r, status: "Published"})), ...related];

export default function Archive({full = false}: {full?: boolean}) {
  const [filter, setFilter] = useState("All");
  const shown = (full ? records : records.filter(r => r.status === "Published"))
    .filter(r => filter === "All" || r.project === filter);
  const Heading = full ? "h1" : "h2";
  return <>
    <div className="section-top">
      <Heading>{full ? "Research archive" : "Published research"}</Heading>
      <div className="filters" role="group" aria-label="Filter research by project">
        {["All","wolfSSL","liboqs"].map(name =>
          <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
        )}
      </div>
    </div>
    {full && <p className="intro">{research.length} published CVEs, one advisory and one record awaiting verification.</p>}
    <span className="sr-only" aria-live="polite">{shown.length} {shown.length === 1 ? "record" : "records"}</span>
    <div className="research-table">
      {shown.map(entry => <details key={entry.id} className="record">
        <summary>
          <span className="record-id mono">{entry.id}</span>
          <span className="product">{entry.project}</span>
          <span className="subject">{entry.title}</span>
          <span className={"mono date" + (entry.status === "Published" ? "" : " special")}>{entry.status === "Published" ? entry.date : entry.status}</span>
          <span className="plus" aria-hidden="true"/>
        </summary>
        <div className="detail"><p>{entry.description}</p>
          <div className="references">
            {entry.status === "Published" && <a href={"https://www.cve.org/CVERecord?id=" + entry.id} target="_blank" rel="noreferrer">CVE record</a>}
            <a href={entry.source} target="_blank" rel="noreferrer">{entry.label}</a>
          </div>
        </div>
      </details>)}
    </div>
    {!full && <a className="archive-link text-link" href="/research">Full research archive</a>}
  </>;
}
