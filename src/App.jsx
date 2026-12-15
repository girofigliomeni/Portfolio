import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Zap, BrickWall, Network, Wifi } from "lucide-react";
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
  { id: "network-lab", parent: "projects", render: NetworkLab },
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
        <a className="action" href="#projects">View Work <ArrowDown /></a>
      </div>
      <div className="issue">Issue <strong>01</strong></div>
    </article>
  );
}

function Work() {
  return (
    <article className="spread work">
      <div className="showcase">
        <img className="map" loading="lazy" src={map} alt="What Breaks dependency map with the components folder expanded" />
        <img loading="lazy" src={summary} alt="Repository summary for What Breaks" />
        <img loading="lazy" src={details} alt="File details for dependency-map.tsx" />
      </div>
      <div className="copy">
        <h1>What Breaks</h1>
        <p>I built What Breaks to trace imports in public JavaScript and TypeScript repositories. Explore the interactive dependency map to see how files connect and spot imports that couldn’t be resolved.</p>
        <b>TypeScript · Next.js · React Flow</b>
        <a className="action" href={github + "/WhatBreaks"}>View on GitHub <ArrowUpRight /></a>
      </div>
    </article>
  );
}

const networkTopics = [
  [Wifi, "Access point", "A laptop sends a request over Wi-Fi. The access point bridges that wireless connection to Ethernet so the request can reach the switch."],
  [Network, "Switch", "The switch learns which devices are on each port. For an internet request, it forwards the frame to the port connected to the gateway."],
  [BrickWall, "Firewall", "The firewall checks the destination and service against its rules. If it allows the request, it tracks the connection so the reply can return to the laptop."],
];

function NetworkLab() {
  const [topic, setTopic] = useState(0);
  const [Icon, name, explanation] = networkTopics[topic];
  return (
    <article className="spread work lab" aria-label="Enterprise Network Lab">
      <div className="lab-demo">
        <Icon aria-hidden="true" />
        <div className="lab-roles" role="group" aria-label="Follow a web request">
          {networkTopics.map(([, label], i) => (
            <button key={label} aria-pressed={topic === i} onClick={() => setTopic(i)}>{label}</button>
          ))}
        </div>
        <div className="lab-results" aria-live="polite" aria-atomic="true">
          <strong>{name}</strong>
          <p>{explanation}</p>
        </div>
      </div>
      <div className="copy">
        <h1>Enterprise Network Lab</h1>
        <p>I built this lab to trace traffic when a laptop connects to Wi-Fi but can’t load a website.</p>
        <p>Select each device to follow a web request through the network.</p>
      </div>
    </article>
  );
}

function About() {
  return (
    <article className="spread about">
      <div className="scene">
        <img loading="lazy" decoding="async" src={graduation} alt="A graduation cap, diploma and laptop overlooking a lakeside campus" />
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
        <a className="action" href="#skills">My skills <ArrowDown /></a>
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

function useScrollReveals() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    // Keep each panel’s space in the document so reveals never move anchor targets.
    const panels = document.querySelectorAll(".spread > *, .skills .choices");
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (intersectionRatio >= 0.12) target.dataset.reveal = "visible";
        else if (!isIntersecting) target.dataset.reveal = "waiting";
      }
    }, { threshold: [0, 0.12] });

    panels.forEach(panel => {
      panel.dataset.reveal = "waiting";
      observer.observe(panel);
    });
    return () => {
      observer.disconnect();
      panels.forEach(panel => delete panel.dataset.reveal);
    };
  }, []);
}

export default function App() {
  useScrollReveals();
  const [active, setActive] = useState("home");
  const [selection, onSelect] = useState(["Frontend", 1]);

  useEffect(() => {
    const sections = pages.map(({ id }) => document.getElementById(id));
    function trackSection() {
      const current = sections.filter(section =>
        section.getBoundingClientRect().top <= Math.min(240, window.innerHeight * 0.45)
      ).at(-1);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const id = atEnd ? sections.at(-1).id : current?.id ?? "home";
      setActive(pages.find(page => page.id === id)?.parent ?? id);
    }
    const target = sections.find(section => "#" + section.id === location.hash);
    let mounted = true;
    document.fonts.ready.then(() => {
      if (mounted && target && location.hash === "#" + target.id) {
        target.scrollIntoView({ behavior: "instant" });
        trackSection();
      }
    });
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      mounted = false;
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, []);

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
      <main>
        {pages.map(({ id, render: Content }) => (
          <div id={id} key={id}>
            <Content selection={selection} onSelect={onSelect} />
          </div>
        ))}
      </main>
      <footer><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}
