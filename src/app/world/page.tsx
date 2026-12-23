import Link from "next/link";
import WorldLoader from "@/components/world-loader";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

const SECTIONS = [
  { id: "w0", label: "ORIGIN" },
  { id: "w1", label: "RESEARCH" },
  { id: "w2", label: "WORK" },
  { id: "w3", label: "NOTES" },
  { id: "w4", label: "CONTACT" },
];

import "./world.css";

export const metadata = { title: "Explore in 3D — Arya (Pelioro)" };

export default function World() {
  return (
    <div className="world">
      <div className="world-canvas" aria-hidden="true"><WorldLoader /></div>
      <div className="world-inner">
        <SiteHeader />
        <nav className="world-rail mono" aria-label="Section navigation">
          {SECTIONS.map((s, i) => (
            <a key={s.id} href={`#${s.id}`}><span aria-hidden="true">0{i}</span> {s.label}</a>
          ))}
        </nav>
        <main id="main">
          <section className="world-section align-left" id="w0" aria-labelledby="w0-title">
            <div className="world-block">
              <span className="kicker mono">Independent vulnerability researcher / Indonesia</span>
              <h1 id="w0-title"><span>UNDERSTANDING</span><span>SYSTEMS.</span><span>INVESTIGATING</span><span>FAILURE.</span></h1>
              <p className="world-lede">Arya investigates software vulnerabilities, implementation-level failures, and security-focused systems.</p>
              <a className="scroll-cue" href="#w1"><span className="mono">EXPLORE RESEARCH</span></a>
            </div>
          </section>

          <section className="world-section align-right" id="w1" aria-labelledby="w1-title">
            <div className="world-block">
              <span className="section-index mono">01 / RESEARCH</span>
              <h2 id="w1-title">PUBLISHED FINDINGS.</h2>
              <p className="world-lede">CVE records and advisories across wolfSSL and liboqs — heap corruption, integer underflows, out-of-bounds writes — tracked from first crash to public disclosure.</p>
              <p className="mono world-stat">06 RECORDS / 04 PUBLISHED</p>
              <Link className="world-link" href="/research">Open the research archive</Link>
            </div>
          </section>

          <section className="world-section align-left" id="w2" aria-labelledby="w2-title">
            <div className="world-block">
              <span className="section-index mono">02 / WORK</span>
              <h2 id="w2-title">SYSTEMS BUILT.</h2>
              <p className="world-lede">ARGUS, an eBPF/XDP firewall in Rust. FortressWAF, open-source WAF engineering. Medtive Studio, full-stack commerce infrastructure.</p>
              <p className="mono world-stat">RUST · eBPF / XDP · FULL-STACK</p>
              <Link className="world-link" href="/work">See selected work</Link>
            </div>
          </section>

          <section className="world-section align-right" id="w3" aria-labelledby="w3-title">
            <div className="world-block">
              <span className="section-index mono">03 / NOTES</span>
              <h2 id="w3-title">FIELD NOTES.</h2>
              <p className="world-lede">Writing from the hunt — the wolfSSL hunting story, a valid find on NASA.gov, and a race condition that ends in privilege escalation.</p>
              <p className="mono world-stat">04 ESSAYS ON MEDIUM</p>
              <Link className="world-link" href="/notes">Read field notes</Link>
            </div>
          </section>

          <section className="world-section align-center" id="w4" aria-labelledby="w4-title">
            <div className="world-block">
              <span className="section-index mono">04 / CONTACT</span>
              <h2 id="w4-title">REACH THE<br />BEACON.</h2>
              <p className="world-lede">GitHub and verified links for advisories, patches, and collaboration.</p>
              <Link className="world-link" href="/contact">Open contact</Link>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

