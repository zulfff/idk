"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { research, related } from "@/data";
import { RouteLink, usePlaying } from "./movement";

const records = [...research.map(r => ({...r, status: "Published"})), ...related];

function RecordRow({entry}:{entry:typeof records[number]}){
  const [open,setOpen]=useState(false);
  const playing=usePlaying();
  return <motion.article className="record" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,transition:{duration:.12}}}>
    <button type="button" className="summary" aria-expanded={open} aria-controls={entry.id} onClick={()=>setOpen(!open)}>
      <span className="record-id mono" style={{viewTransitionName:"key-"+entry.id}}>{entry.id}</span>
      <span className="product">{entry.project}</span>
      <span className="subject">{entry.title}</span>
      <span className={"mono date" + (entry.status === "Published" ? "" : " special")}>{entry.status === "Published" ? entry.date : entry.status}</span>
      <motion.span className="plus" aria-hidden="true" animate={{rotate:open ? 180:0}}/>
    </button>
    <motion.div id={entry.id} inert={!open} initial={false} style={{overflow:"hidden"}}
      animate={{height:open?"auto":0,opacity:open?1:0}}
      transition={{duration:playing ? .34 : 0,ease:[.2,.72,.28,1]}}>
      <div className="detail"><p>{entry.description}</p>
        <div className="references">
          {entry.status === "Published" && <a href={"https://www.cve.org/CVERecord?id=" + entry.id} target="_blank" rel="noreferrer">CVE record</a>}
          <a href={entry.source} target="_blank" rel="noreferrer">{entry.label}</a>
        </div>
      </div>
    </motion.div>
  </motion.article>;
}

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
          <motion.button key={name} type="button" aria-pressed={filter === name} whileTap={{scale:.94}} onClick={() => setFilter(name)}>
            {filter===name && <motion.span className="filter-bg" layoutId="active-filter" aria-hidden="true"/>}
            {name}
          </motion.button>
        )}
      </div>
    </div>
    {full && <p className="intro">{research.length} published CVEs, one advisory and one record awaiting verification.</p>}
    <span className="sr-only" aria-live="polite">{shown.length} {shown.length === 1 ? "record" : "records"}</span>
    <div className="research-table">
      <AnimatePresence initial={false} mode="popLayout">
        {shown.map(entry => <motion.div key={entry.id} layout="position" transition={{layout:{type:"spring",stiffness:365,damping:33}}}><RecordRow entry={entry}/></motion.div>)}
      </AnimatePresence>
    </div>
    {!full && <motion.div layout="position"><RouteLink className="archive-link text-link" href="/research">Full research archive</RouteLink></motion.div>}
  </>;
}
