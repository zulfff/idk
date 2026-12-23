import Image from "next/image";
import { contact } from "@/data";
import { SiteHeader, SiteFooter, LocalTime } from "@/components/site-chrome";
import { Section } from "@/components/sections";
import { Icon } from "@/components/icons";

function Sky() {
  return <div className="sky" aria-hidden="true">
    <Image src="/assets/rooftop.webp" fill preload alt="" className="sky-image"/>
    <div className="sky-shade"/>
    <div className="stars">
      {Array.from({length: 42}, (_, i) => <i key={i} style={{
        left: ((i * 173 + 17) % 97) + "%",
        top: ((i * i * 7 + 13 * i + 2) % 45) + "%",
        animationDelay: (-i * 0.77) + "s",
        animationDuration: 3.8 + i % 5 + "s"
      }}/>)}
    </div>
  </div>;
}

export default function Home() {
  return <>
    <SiteHeader/>
    <main id="main">
      <section id="home" className="hero" aria-labelledby="hello">
        <Sky/>
        <div className="wrap hero-body">
          <h1 id="hello">Hi, I’m <span>Arya</span><b aria-hidden="true">_</b></h1>
          <p className="role">Independent vulnerability researcher</p>
          <p className="bio">I find memory safety bugs in libraries like wolfSSL and liboqs. I also build firewalls in Rust.</p>
          <div className="actions">
            <a href="#research" className="btn primary"><Icon name="folder" size={21}/>View research</a>
            <a href={contact.github} className="btn secondary" target="_blank" rel="noreferrer"><Icon name="github" size={20}/>GitHub</a>
          </div>
        </div>
        <div className="wrap hero-bottom">
          <a className="explore mono" href="#research"><Icon name="mouse" size={20}/><span>Scroll<span> to explore</span></span></a>
          <LocalTime/>
        </div>
      </section>
      <Section part="research"/>
      <Section part="work"/>
      <Section part="expertise"/>
      <Section part="notes"/>
      <Section part="contact"/>
    </main>
    <SiteFooter/>
  </>;
}
