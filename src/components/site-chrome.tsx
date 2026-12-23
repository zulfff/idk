"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { sections } from "@/data";
import { motion } from "motion/react";
import { PlaybackButton, RouteLink } from "./movement";
import { Sound } from "./ambience";
import { Icon } from "./icons";

function Brand() {
  return <RouteLink className="brand" href="/" aria-label="Pelioro home">
    <svg aria-hidden="true" viewBox="0 0 20 18" width="38" height="35" shapeRendering="crispEdges">
      <path fill="currentColor" d="M2 1h2v1h2v2h8V2h2V1h2v6h2v7h-2v2h-3v1H5v-1H2v-2H0V7h2z"/>
      <path fill="#292045" d="M4 4h1v2H4zm11 0h1v2h-1zM8 12h1v1h2v-1h1v2H8z"/>
      <path className="eyes" fill="#17102d" d="M4 9h2v3H4zm10 0h2v3h-2z"/>
      <path fill="#fb86ae" d="M2 12h2v1H2zm14 0h2v1h-2z"/>
    </svg>
    <span>pelioro</span>
  </RouteLink>;
}

export function SiteHeader() {
  const path = usePathname().split("/")[1] || "home";
  const onHome = path === "home";
  const [active, setActive] = useState(path);
  const [raised, setRaised] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const nodes = sections.map(s => document.getElementById(s.toLowerCase()));
    const update = () => {
      setRaised(window.scrollY > 40);
      if (!onHome) return;
      let current = "home";
      for (const el of nodes) if (el && el.getBoundingClientRect().top < window.innerHeight * 0.36) current = el.id;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    function closeOnEsc(e: KeyboardEvent) {
      if (e.key === "Escape" && menu.current?.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    const frame = requestAnimationFrame(()=>{setOpen(false);update();});
    window.addEventListener("scroll", update, {passive: true});
    window.addEventListener("resize", update);
    window.addEventListener("keydown", closeOnEsc);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("keydown", closeOnEsc);
    };
  }, [onHome,path]);

  return <>
    <a className="skip" href="#main">Skip to content</a>
    {open && <div className="scrim" aria-hidden="true" onClick={() => setOpen(false)}/>}
    <header className={"bar" + (raised || open || !onHome ? " raised" : "")}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onClick={e => {if ((e.target as Element).closest("a")) setOpen(false);}}>
      <div className="wide bar-in">
        <Brand/>
        <div className="bar-buttons">
          <PlaybackButton/>
          <Sound/>
          <button ref={menu} type="button" className="menu" aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="nav" aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button>
        </div>
        <nav data-lenis-prevent="" id="nav" className={open ? "expanded" : ""} aria-label="Main">
          {sections.map(label => {
            const id = label.toLowerCase();
            const current = (onHome ? active : path) === id;
            const content = <>{current && <motion.i layoutId="nav-marker" className="nav-marker" aria-hidden="true"/>}{label}</>;
            return onHome
              ? <a key={id} href={"#" + id} aria-current={current ? "location" : undefined}>{content}</a>
              : <RouteLink key={id} href={id === "home" ? "/" : "/" + id} aria-current={current ? "page" : undefined}>{content}</RouteLink>;
          })}
        </nav>
      </div>
    </header>
  </>;
}

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour:"2-digit", minute:"2-digit", hourCycle:"h23" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 10000);
    return () => window.clearInterval(timer);
  }, []);
  return <div className="clock mono"><Icon name="pin" size={17}/> Indonesia <span>/</span> <time>{time || "––:––"} WIB</time></div>;
}

export function SiteFooter() {
  const inWorld = usePathname().startsWith("/world");
  return <footer className="site-footer"><div className="wrap">
    <span>© {new Date().getFullYear()} Muhammad Arya Arjuna Habibullah</span>
    <RouteLink className="text-link" href={inWorld ? "/" : "/world"}><Icon name="globe" size={17}/>{inWorld ? "Back to portfolio" : "Explore in 3D"}</RouteLink>
  </div></footer>;
}
