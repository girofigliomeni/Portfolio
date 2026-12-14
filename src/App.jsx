import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Zap } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import cover from "./assets/cover.webp";
import mapImage from "./assets/map.webp";
import { FaJs, FaReact, FaNodeJs, FaGitAlt, FaFigma, FaWordpress } from "react-icons/fa";
import { SiFlutter, SiTailwindcss, SiSupabase, SiFirebase, SiVercel } from "react-icons/si";

const github = "https://github.com/girofigliomeni";
const pages = [
  { id: "home", title: "Cover", render: Cover },
  { id: "projects", title: "Work", render: Work },
  { id: "skills", title: "About", render: About },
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

function Work() {
  return (
    <article className="spread work">
      <div className="showcase">
        <figure className="app-window">
          <figcaption><span aria-hidden="true" />What Breaks</figcaption>
          <img src={mapImage} alt="What Breaks showing dependencies for the expanded components folder" />
        </figure>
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

const skills = {
  Frontend: [["JavaScript", FaJs], ["React", FaReact], ["Flutter", SiFlutter], ["Tailwind CSS", SiTailwindcss]],
  Backend: [["Node.js", FaNodeJs], ["Supabase", SiSupabase], ["Firebase", SiFirebase], ["Vercel", SiVercel]],
  Tools: [["Git", FaGitAlt], ["GitHub", FaGithub], ["Figma", FaFigma], ["WordPress", FaWordpress]],
};

function About() {
  return (
    <article className="spread about">
      <div className="scene">
        <img src={cover} alt="" />
        <span className="caption">The origin story</span>
        <p>I’m Giro Figliomeni, a software developer with an Honours Bachelor of Science in Computer Science from Lakehead University.</p>
      </div>
      <div className="copy">
        <h1>Skills</h1>
        {Object.entries(skills).map(([group, items]) => (
          <section key={group}>
            <h2>{group}</h2>
            <ul>{items.map(([name, Icon]) => (
              <li key={name}><Icon aria-hidden="true" />{name}</li>
            ))}</ul>
          </section>
        ))}
        <a className="action" href="#home">Back to cover <ArrowRight /></a>
      </div>
    </article>
  );
}

function currentPage() {
  return Math.max(0, pages.findIndex(page => location.hash === "#" + page.id));
}

export default function App() {
  const [index, setIndex] = useState(currentPage);
  const [flip, setFlip] = useState(null);
  const start = useRef(null);
  const reader = useRef(null);
  const Page = pages[index].render;

  const Previous = flip && pages[flip.from].render;

  // Keep the footer attached to the book when mobile pages differ in height.
  useLayoutEffect(() => {
    if (!flip) return;
    const book = reader.current;
    const height = book.firstElementChild.offsetHeight;
    const animation = book.animate(
      [{ height: flip.height + "px" }, { height: height + "px" }],
      { duration: 630, easing: "cubic-bezier(.38,0,.62,1)" },
    );
    animation.onfinish = () => setFlip(null);
    return () => animation.cancel();
  }, [flip]);

  const turn = useCallback((step) => {
    const destination = pages[index + step];
    if (destination) location.hash = destination.id;
  }, [index]);

  useEffect(() => {
    function navigate() {
      const next = currentPage();
      if (next === index) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setFlip(reduce ? null : { from: index, height: reader.current.offsetHeight });
      setIndex(next);
      window.scrollTo(0, 0);
      reader.current.focus({ preventScroll: true });
    }
    function onKey(event) {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowRight") turn(1);
      if (event.key === "ArrowLeft") turn(-1);
    }
    window.addEventListener("hashchange", navigate);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("keydown", onKey);
    };
  }, [index, turn]);

  function onSwipe(event) {
    const origin = start.current;
    start.current = null;
    if (!origin) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - origin.clientX;
    if (Math.abs(dx) > Math.max(55, 2 * Math.abs(end.clientY - origin.clientY))) {
      turn(dx < 0 ? 1 : -1);
    }
  }

  return (
    <div className="book">
      <header>
        <a href="#home" className="brand"><Zap fill="currentColor" /> Giro Figliomeni</a>
        <nav aria-label="Contents">
          {pages.map(({ id, title }, i) => (
            <a key={id} href={"#" + id} aria-current={index === i ? "page" : undefined}>{title}</a>
          ))}
        </nav>
        <a className="github" href={github}><FaGithub /> GitHub <ArrowUpRight size={17} /></a>
      </header>
      <main ref={reader} tabIndex={-1} aria-label={pages[index].title}
        onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null; }}
        onTouchEnd={onSwipe}>
        <Page key={index} />
        {flip && (
          <div key={index + "-turn"} inert className={index > flip.from ? "turn" : "turn reverse"}>
            <div className="stationary"><Previous /></div>
            <div className="leaf front"><Previous /></div>
            <div className="leaf back"><Page /></div>
          </div>
        )}
      </main>
      <footer>
        <button disabled={!index} onClick={() => turn(-1)}><ArrowLeft /> Prev</button>
        <span aria-live="polite">Page 0{index + 1} / 0{pages.length}</span>
        <button disabled={index === pages.length - 1} onClick={() => turn(1)}>Next <ArrowRight /></button>
      </footer>
    </div>
  );
}
