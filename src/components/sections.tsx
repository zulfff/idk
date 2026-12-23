import Image from "next/image";
import { articles, contact, expertise, projects } from "@/data";
import Archive from "./research";
import Copy from "./copy";
import { Icon } from "./icons";
import { SiteHeader, SiteFooter } from "./site-chrome";

function Work({ full }: { full: boolean }) {
  const H = full ? "h1" : "h2";
  return <>
    <div className="section-top"><H>Selected work</H>
      <a className="text-link" href={contact.github + "?tab=repositories"} target="_blank" rel="noreferrer"><Icon name="github" size={18}/>All repositories</a>
    </div>
    <div className="projects">
      {projects.map(project => <article key={project.name} className="project">
        <a href={project.url} target="_blank" rel="noreferrer">
          <div className="project-image">
            <Image src={"/assets/" + project.cover + ".webp"} alt="" width={1024} height={512}/>
          </div>
          <h3>{project.name} <Icon name={project.cover === "medtive" ? "globe" : "github"} size={21}/></h3>
          <p>{project.description}</p>
          <span className="tech mono">{project.tags.join(" · ")}</span>
        </a>
      </article>)}
    </div>
  </>;
}

function Expertise({ full }: { full: boolean }) {
  const H = full ? "h1" : "h2";
  return <div className="skills">
    <div><H>Expertise</H><p>Most of my work starts with a crash in a C library or a web request that behaves differently than I expected. I trace the cause, report it to the maintainers and check the fix.</p></div>
    <dl>{expertise.map(([title, list]) => <div key={title}>
      <dt>{title}</dt><dd>{list.join(" · ")}</dd>
    </div>)}</dl>
  </div>;
}

function Notes({ full }: {full:boolean}) {
  const H = full ? "h1" : "h2";
  return <>
    <div className="section-top"><H>Field notes</H>
      <a className="text-link" href={contact.medium} target="_blank" rel="noreferrer"><Icon name="medium"/>All on Medium</a>
    </div>
    <div className="articles">
      {articles.map(note => <article key={note.url} className="article">
        <a className="story" target="_blank" rel="noreferrer" href={note.url}>
          <span className="mono date">{note.date}</span>
          <div><h3>{note.title}</h3><p>{note.subtitle}</p></div>
          <Icon name="book" size={22}/>
        </a>
        {note.translation && <a className="translation" lang="id" href={note.translation} target="_blank" rel="noreferrer">Baca versi Indonesia</a>}
      </article>)}
    </div>
  </>;
}

function Contact({ full }: {full:boolean}) {
  const H = full ? "h1" : "h2";
  return <div className="contact-in">
    <H>Get in touch</H>
    <p>Have a question about a disclosure or a project? Email me.</p>
    <div className="mailbox"><a className="email" href={"mailto:" + contact.email}>{contact.email}</a><Copy/></div>
    <div className="profiles">
      {(["github","hackerone","linkedin","medium"] as const).map((key,i) =>
        <a href={contact[key]} key={key} target="_blank" rel="noreferrer">{["GitHub","HackerOne","LinkedIn","Medium"][i]}</a>)}
    </div>
  </div>;
}

const parts = {research: Archive, work: Work, expertise: Expertise, notes: Notes, contact: Contact};
type Part = keyof typeof parts;

export function Section({part,full=false}: {part:Part,full?:boolean}) {
  const Body = parts[part];
  return <section id={part} className={"section" + (full ? " standalone" : "")}>
    <div className="wrap"><Body full={full}/></div>
  </section>;
}

export function Standalone({part}: {part:Part}) {
  return <div className="subpage">
    <SiteHeader/>
    <main id="main"><Section part={part} full/></main>
    <SiteFooter/>
  </div>;
}
