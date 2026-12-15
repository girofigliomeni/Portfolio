import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Zap, BrickWall, Network, Wifi, CheckCircle, Lock, FolderTree, FileCode, ChartColumn } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import cover from "./assets/cover.webp";
import map from "./assets/map.webp";
import summary from "./assets/summary.webp";
import details from "./assets/details.webp";
import graduation from "./assets/graduation.webp";
import { FaJs, FaReact, FaNodeJs, FaGitAlt, FaFigma, FaWordpress } from "react-icons/fa";
import { SiFlutter, SiTailwindcss, SiSupabase, SiFirebase, SiVercel } from "react-icons/si";

const github = "https://github.com/girofigliomeni";
const pages = [
  { id: "home", title: "Cover", render: Cover },
  { id: "projects", title: "Work", render: Work },
  { id: "network-lab", title: "Enterprise Network Lab", parent: "projects", render: NetworkLab },
  { id: "about", title: "About", render: About },
  { id: "skills", title: "Skills", render: Skills },
];

function Cover() {
  return (
    <article className="cover">
      <img src={cover} alt="Giro in a blue hoodie above the city skyline" />
      <div className="headline">
        <span className="caption">Software Developer</span>
        <h1>Giro <span>Figliomeni</span></h1>
        <a className="action" href="#projects">View Work <ArrowRight /></a>
      </div>
      <div className="issue">Issue <strong>01</strong></div>
    </article>
  );
}

const features = [
  [FolderTree, "Map", "Dependency map", "I built What Breaks to trace imports in public JavaScript and TypeScript repositories. Expand a folder to see which files connect to other modules.", map, "The app folder connects to lib, ui and utils."],
  [ChartColumn, "Summary", "Repository summary", "Start with the framework, file count and routes. The summary also flags unresolved imports and lists the files other parts of the project depend on most.", summary, "Illustrated summary of files, modules and imports."],
  [FileCode, "Details", "File details", "Select a file to see what it imports and which files import it. Follow those connections to find the code you may need to update after a change.", details, "A magnifying glass highlights a code file and its incoming and outgoing connections."],
];

function ProjectChoices({ items, selected, onSelect, label, showType }) {
  return (
    <ol aria-label={label}>
      {items.map(([Icon, name, type], i) => (
        <li key={name}>
          <button aria-pressed={i === selected} onClick={() => onSelect(i)}>
            <Icon aria-hidden="true" />
            <strong>{name}</strong>
            {showType && <span>{type}</span>}
          </button>
        </li>
      ))}
    </ol>
  );
}

function ProjectDescription({ items, selected, showName }) {
  return (
    <section aria-live="polite" aria-atomic="true">
      {items.map(([, name, type, text], i) => (
        <div key={name} aria-hidden={selected !== i}>
          <b>{showName ? name + " · " + type : type}</b>
          <p>{text}</p>
        </div>
      ))}
    </section>
  );
}

function Work() {
  const [selected, setSelected] = useState(0);
  const [, , , , image, alt] = features[selected];
  return (
    <article className="spread work project" aria-label="What Breaks">
      <div className="lab-demo">
        <ProjectChoices items={features} selected={selected} onSelect={setSelected} label="What Breaks features" />
        <div className="app-shot">
          <img src={image} alt={alt} width="1536" height="1024" />
        </div>
      </div>
      <div className="copy">
        <h1>What Breaks</h1>
        <ProjectDescription items={features} selected={selected} />
        <b>TypeScript · Next.js · React Flow</b>
        <a className="action" href={github + "/WhatBreaks"}>View on GitHub <ArrowUpRight /></a>
      </div>
    </article>
  );
}

const equipment = [
  [BrickWall, "FortiGate 100F", "Firewall", "The FortiGate routes traffic between VLANs and out through the MiFi hotspot. Its rules control which networks can reach each other."],
  [Network, "HP 2920", "Switch", "The switch carries both VLANs between the firewall and access point. It tags management traffic and leaves regular traffic untagged."],
  [Wifi, "FortiAP 231G", "Access point", "The access point broadcasts one Wi-Fi name. The password a device uses determines whether it joins the regular or management VLAN."],
];

function NetworkLab() {
  const [selected, setSelected] = useState(0);
  const [admin, setAdmin] = useState(false);
  const Status = admin ? CheckCircle : Lock;
  return (
    <article className="spread work lab" aria-label="Enterprise Network Lab">
      <div className="lab-demo">
        <h2>One Wi-Fi network, two roles</h2>
        <ProjectChoices items={equipment} selected={selected} onSelect={setSelected} label="Lab equipment" showType />
        <div className="lab-roles" role="group" aria-label="Choose a Wi-Fi role">
          <button aria-pressed={!admin} onClick={() => setAdmin(false)}>Regular</button>
          <button aria-pressed={admin} onClick={() => setAdmin(true)}>Admin</button>
        </div>
        <div className="lab-results" aria-live="polite" aria-atomic="true">
          {["Firewall management", "Switch management"].map(label => (
            <div key={label}>
              {label}
              <strong><Status aria-hidden="true" />{admin ? "Allowed" : "Blocked"}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="copy">
        <h1>Enterprise Network Lab</h1>
        <ProjectDescription showName items={equipment} selected={selected} />
        <p>Select a device or compare access by role.</p>
      </div>
    </article>
  );
}

function About() {
  return (
    <article className="spread about">
      <div className="scene">
        <img decoding="async" src={graduation} alt="A graduation cap, diploma and laptop overlooking a lakeside campus" />
      </div>
      <div className="copy">
        <h1>About me</h1>
        <section>
          <h2>Education</h2>
          <p>I earned my Honours Bachelor of Science in Computer Science at Lakehead University.</p>
        </section>
        <section>
          <h2>What I’m building</h2>
          <p>I’m building web apps and developer tools, exploring everything from how an interface feels to how the systems behind it work.</p>
        </section>
        <a className="action" href="#skills">My skills <ArrowRight /></a>
      </div>
    </article>
  );
}

const skills = {
  Frontend: [
    ["JavaScript", FaJs, "Adds interactivity to web pages, from handling clicks to updating what’s on screen."],
    ["React", FaReact, "Builds interfaces from reusable components. React keeps this portfolio’s pages and skill panels in sync."],
    ["Flutter", SiFlutter, "Builds mobile, web and desktop interfaces from a shared Dart codebase."],
    ["Tailwind CSS", SiTailwindcss, "Combines utility classes to style layouts, typography and responsive interfaces."],
  ],
  Backend: [
    ["Node.js", FaNodeJs, "Runs JavaScript on servers and powers command-line tools."],
    ["Supabase", SiSupabase, "Connects applications to a PostgreSQL database, authentication and file storage."],
    ["Firebase", SiFirebase, "Provides app services such as authentication and real-time data updates."],
    ["Vercel", SiVercel, "Deploys web applications and creates previews for individual code changes."],
  ],
  Tools: [
    ["Git", FaGitAlt, "Tracks code changes and lets developers work on separate branches."],
    ["GitHub", FaGithub, "Hosts repositories and brings code reviews, issues and pull requests together."],
    ["Figma", FaFigma, "Turns interface ideas into layouts, reusable components and clickable prototypes."],
    ["WordPress", FaWordpress, "Manages website content through pages, posts and customizable themes."],
  ],
};

function Skills({ selection, onSelect }) {
  const [group, index] = selection;
  const [name, Icon, description] = skills[group][index];
  return (
    <article className="spread skills">
      <div className="copy">
        <h1>Skills</h1>
        {Object.entries(skills).map(([category, items]) => (
          <section key={category}>
            <h2>{category}</h2>
            <div className="choices">
              {items.map(([label, Badge], i) => (
                <button key={label} aria-pressed={name === label} onClick={() => onSelect([category, i])}>
                  <Badge aria-hidden="true" />{label}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="spotlight" aria-live="polite" aria-atomic="true">
        <div className="emblem" key={name}><Icon aria-hidden="true" /></div>
        <div className="skill-info">
          <h2>{name}</h2>
          <p>{description}</p>
        </div>
      </section>
    </article>
  );
}

function currentPage() {
  return Math.max(0, pages.findIndex(page => location.hash === "#" + page.id));
}

function move(step) {
  const destination = pages[currentPage() + step];
  if (destination) location.hash = destination.id;
}

export default function App() {
  const [index, setIndex] = useState(currentPage);
  const [selection, onSelect] = useState(["Frontend", 1]);
  const start = useRef(null);
  const reader = useRef(null);
  const active = pages[index].parent ?? pages[index].id;

  useEffect(() => {
    function navigate() {
      setIndex(currentPage());
      window.scrollTo(0, 0);
      if (reader.current.contains(document.activeElement)) {
        reader.current.focus({ preventScroll: true });
      }
    }
    function onKey(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    }
    window.addEventListener("hashchange", navigate);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  function swipe(event) {
    const origin = start.current;
    start.current = null;
    if (!origin) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - origin.clientX;
    if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - origin.clientY) * 2)) {
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <div className="book">
      <header>
        <a href="#home" className="brand"><Zap fill="currentColor" /> Giro.</a>
        <nav aria-label="Contents">
          {pages.filter(page => !page.parent).map(({ id, title }) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>{title}</a>
          ))}
        </nav>
        <a className="github" href={github}><FaGithub /> GitHub <ArrowUpRight size={17} /></a>
      </header>
      <main ref={reader} tabIndex={-1} aria-label={pages[index].title}
        onTouchStart={event => { start.current = event.touches.length === 1 ? event.touches[0] : null; }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={swipe}>
        {pages.map(({ id, render: Content }, i) => (
          <div key={id} inert={i !== index}
            className={i === index ? "current" : i < index ? "before" : "after"}>
            <Content selection={selection} onSelect={onSelect} />
          </div>
        ))}
      </main>
      <footer>
        <button disabled={index === 0} onClick={() => move(-1)}><ArrowLeft /> Prev</button>
        <span aria-live="polite" aria-atomic="true">
          <span className="sr-only">{pages[index].title}, page </span>
          {index + 1} / {pages.length}
        </span>
        <button disabled={index === pages.length - 1} onClick={() => move(1)}>Next <ArrowRight /></button>
      </footer>
    </div>
  );
}
