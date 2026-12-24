import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  ArrowRight,
  GraduationCap,
  MapPin,
  Menu,
  X,
  Network,
  ShieldCheck,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiSupabase,
} from "react-icons/si";
import stack from "./assets/stack.webp";
import { github, projects, skills } from "./data";
import Artwork from "./Artwork";

const sections = ["Home", "Projects", "Skills", "About"];
const icons = [
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiSupabase,
  Network,
  ShieldCheck,
];
function FadeSection({
  id,
  className,
  children,
}: {
  id: string;
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, {
    once: false,
    amount: 0.2,
    margin: "-72px 0px 0px 0px",
  });
  const reduced = useReducedMotion();
  return (
    <motion.section
      id={id}
      ref={ref}
      className={className}
      initial={false}
      animate={{ opacity: reduced || visible ? 1 : 0 }}
      transition={{ duration: reduced ? 0 : 0.6, ease: "easeInOut" }}
    >
      {children}
    </motion.section>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  useEffect(() => {
    function update() {
      const last =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setActive(
        last
          ? location.hash === "#skills"
            ? "Skills"
            : "About"
          : sections
              .filter(
                (s) =>
                  (document
                    .getElementById(s.toLowerCase())
                    ?.getBoundingClientRect().top ?? Infinity) <= 125,
              )
              .pop() || "Home",
      );
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur"
    >
      <div className="wrap flex h-18 items-center justify-between md:h-20">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 text-[27px] font-extrabold tracking-[-.07em]"
        >
          <img width="32" src="/favicon.svg" alt="" />
          Giro.
        </a>
        <nav
          aria-label="Main"
          className={
            (open ? "flex" : "hidden") +
            " absolute inset-x-0 top-full flex-col gap-5 border-b border-line bg-paper p-6 md:static md:flex md:flex-row md:gap-10 md:border-0 md:bg-transparent md:p-0"
          }
        >
          {sections.map((s) => (
            <a
              key={s}
              onClick={() => setOpen(false)}
              href={"#" + s.toLowerCase()}
              aria-current={active === s ? "location" : undefined}
              className="relative text-sm font-medium text-neutral-600 hover:text-black aria-current:text-black"
            >
              {s}
              {active === s && (
                <motion.span
                  layoutId="active"
                  className="absolute -bottom-2 left-0 h-0.5 w-5 bg-accent md:w-full"
                />
              )}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a className="btn border border-black/20 !px-4 !py-2" href={github}>
            <FaGithub size={18} />
            GitHub
            <ArrowUpRight size={15} />
          </a>
          <button
            className="md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <FadeSection
      id="home"
      className="wrap grid items-center gap-6 py-12 md:grid-cols-2 md:py-[clamp(3rem,5vw,5rem)]"
    >
      <div>
        <div className="label flex items-center gap-2">
          <MapPin size={16} className="text-accent" />
          Ontario, Canada
        </div>
        <h1 className="my-6 text-[clamp(3.6rem,16vw,6rem)] leading-[.94] font-[670] tracking-[-.077em] md:text-[clamp(4rem,8vw,7.4rem)]">
          Giro
          <br />
          Figliomeni<span className="text-accent">.</span>
        </h1>
        <p className="max-w-[30rem] text-lg leading-relaxed tracking-[-.02em] text-neutral-600 lg:text-xl">
          I work in software development and cybersecurity, building web tools
          and securing networks.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn solid">
            View Projects
          </a>
          <a href="#skills" className="btn border border-black/20">
            My Skills
          </a>
        </div>
      </div>
      <div
        className="diagram relative grid place-items-center"
        aria-hidden="true"
      >
        {[
          "left-2 top-3",
          "right-2 top-3",
          "left-2 bottom-3",
          "right-2 bottom-3",
        ].map((c) => (
          <span key={c} className={"absolute font-mono text-neutral-400 " + c}>
            +
          </span>
        ))}
        <motion.img
          transition={{ duration: 0.65 }}
          whileHover={{ y: -6 }}
          src={stack}
          alt=""
          width="1254"
          height="1254"
          className="relative w-[80%] max-w-[470px] mix-blend-multiply"
        />
      </div>
    </FadeSection>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <h2 className="flex items-center gap-3 text-3xl font-semibold tracking-[-.055em] sm:text-[40px]">
      <span
        className="font-mono text-[.65em] tracking-[-.17em] text-accent"
        aria-hidden="true"
      >
        //
      </span>
      {children}
    </h2>
  );
}

function Skills({ show }: { show: (i: number) => void }) {
  const [index, select] = useState(0);
  const skill = skills[index];
  const Icon = icons[index];
  return (
    <FadeSection id="skills" className="wrap section">
      <Heading>Technical Skills</Heading>
      <div className="mt-8 grid items-center gap-6 md:grid-cols-2 md:gap-12">
        <div className="flex flex-wrap gap-3">
          {skills.map((s, i) => {
            const Logo = icons[i];
            return (
              <button
                key={s.name}
                className="btn border border-line aria-pressed:bg-black aria-pressed:text-white"
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                <Logo size={18} />
                {s.name}
              </button>
            );
          })}
        </div>
        <div
          aria-live="polite"
          className="rounded-2xl border border-line bg-white p-7"
        >
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h3 className="flex items-center gap-3">
              <Icon className="text-accent" />
              {skill.name}
            </h3>
            <p className="my-4 min-h-20 text-neutral-600">{skill.text}</p>
            <button className="link" onClick={() => show(skill.project)}>
              {projects[skill.project].title} <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>
    </FadeSection>
  );
}

export default function App() {
  const [index, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[index];
  function show(i: number) {
    select(i);
    dialog.current?.showModal();
  }
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <FadeSection className="wrap section" id="projects">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Heading>Featured Projects</Heading>
            <a className="link" href={github + "?tab=repositories"}>
              View All on GitHub <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((p, i) => (
              <button
                key={p.id}
                onClick={() => show(i)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-left transition-shadow hover:shadow-lg"
              >
                <Artwork id={p.id} />
                <div className="flex grow flex-col p-5">
                  <h3>{p.title}</h3>
                  <p className="mt-2 mb-5 grow text-[15px] leading-relaxed text-neutral-600">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-neutral-100 px-2 py-1 font-mono text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </FadeSection>
        <Skills show={show} />
        <FadeSection
          id="about"
          className="wrap section grid gap-8 md:grid-cols-2"
        >
          <div>
            <Heading>About Me</Heading>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-600">
              I’m Giro Figliomeni, based in Ontario, Canada. I work in
              cybersecurity and build software. Lately I’ve been exploring
              network automation and documenting my progress toward the CCNA.
            </p>
            <a href={github + "/CCNAJourney"} className="link mt-6">
              CCNA Study Log <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="self-center md:pl-6">
            <GraduationCap className="mb-4 text-accent" size={32} />
            <h3>Wilfrid Laurier University</h3>
            <p className="mt-2 mb-6 text-neutral-600">
              Master of Applied Computing
            </p>
            <h3>Lakehead University</h3>
            <p className="mt-2 text-neutral-600">
              Honours Bachelor of Science in Computer Science
            </p>
          </div>
        </FadeSection>
      </main>
      <footer className="wrap flex flex-wrap justify-between gap-4 border-t border-line py-8 text-sm">
        <a className="link" href={github}>
          <FaGithub />
          girofigliomeni
        </a>
        <a className="link" href="#home">
          Back to Top <ArrowUp size={16} />
        </a>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="detail-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="m-auto max-h-[85dvh] w-[92%] max-w-lg rounded-2xl backdrop:bg-black/50"
      >
        <article className="p-7">
          <div className="flex items-center justify-between gap-3">
            <h3 id="detail-title">{project.title}</h3>
            <button
              aria-label="Close"
              className="rounded-full bg-neutral-100 p-2"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          {project.details.map((d) => (
            <p key={d} className="mt-5 leading-relaxed text-neutral-600">
              {d}
            </p>
          ))}
          {project.repo && (
            <a href={github + "/" + project.repo} className="btn solid mt-6">
              <FaGithub /> View Repository <ArrowUpRight size={16} />
            </a>
          )}
        </article>
      </dialog>
    </MotionConfig>
  );
}
