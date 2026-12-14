import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Zap } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import cover from "./assets/cover.webp";
import night from "./assets/night.webp";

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
        <h1>Girolamo <span>Figliomeni</span></h1>
        <a className="action" href="#projects">Read What Breaks <ArrowRight /></a>
      </div>
      <div className="issue">Issue <strong>01</strong></div>
    </article>
  );
}

function Work() {
  return (
    <article className="spread">
      <div className="scene">
        <img src={night} alt="A broken connection lights up Giro’s monitor at night" />
        <span className="caption">Later that night…</span>
      </div>
      <div className="copy">
        <h1>What Breaks</h1>
        <p className="balloon">If I move this file, what else breaks?</p>
        <p>I built What Breaks to trace imports in public JavaScript and TypeScript repositories. Explore the interactive dependency map to see how files connect and spot imports that couldn’t be resolved.</p>
        <b>TypeScript · Next.js · React Flow</b>
        <a className="action" href={github + "/WhatBreaks"}>View on GitHub <ArrowUpRight /></a>
      </div>
    </article>
  );
}

function About() {
  return (
    <article className="spread about">
      <div className="scene">
        <img src={cover} alt="" />
        <span className="caption">The origin story</span>
      </div>
      <div className="copy">
        <h1>Call me Giro!</h1>
        <p>I’m Girolamo Figliomeni, a software developer and Lakehead University graduate. I earned my Honours Bachelor of Science in Computer Science and build web applications.</p>
        <dl>
          <dt>Frontend</dt><dd>JavaScript, React, Flutter, Tailwind CSS</dd>
          <dt>Backend</dt><dd>Node.js, Supabase, Firebase, Vercel</dd>
          <dt>Tools</dt><dd>Git, GitHub, Figma, WordPress</dd>
        </dl>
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
  const start = useRef(null);
  const reader = useRef(null);
  const Page = pages[index].render;

  const turn = useCallback((step) => {
    const destination = pages[index + step];
    if (destination) location.hash = destination.id;
  }, [index]);

  useEffect(() => {
    function navigate() {
      const next = currentPage();
      reader.current.dataset.direction = next > index ? "forward" : "back";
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
        <a href="#home" className="brand"><Zap fill="currentColor" /> GF Comics</a>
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
      </main>
      <footer>
        <button disabled={!index} onClick={() => turn(-1)}><ArrowLeft /> Prev</button>
        <span aria-live="polite">Page 0{index + 1} / 0{pages.length}</span>
        <button disabled={index === pages.length - 1} onClick={() => turn(1)}>Next <ArrowRight /></button>
      </footer>
    </div>
  );
}
