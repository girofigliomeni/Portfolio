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
  ShieldCheck,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ontario from "./assets/ontario.webp";
import stack from "./assets/stack.webp";
import { github, projects } from "./data";
import Artwork from "./Artwork";

const sections = ["Home", "Projects", "About"];
const milestones = [
  {
    label: "Undergraduate",
    title: "Lakehead University",
    description: "Honours Bachelor of Science in Computer Science",
    Icon: GraduationCap,
  },
  {
    label: "Graduate Studies",
    title: "Wilfrid Laurier University",
    description: "Master of Applied Computing",
    Icon: GraduationCap,
  },
  {
    label: "Now",
    title: "Cyber Security Analyst",
    description:
      "Outside work, I’m studying for the CCNA and exploring network automation in my home lab.",
    Icon: ShieldCheck,
    current: true,
  },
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
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, {
    once: false,
    amount: 0.2,
    margin: "-72px 0px 0px 0px",
  });
  const reduced = useReducedMotion();
  return (
    <motion.section
      id={id}
      className="page"
      initial={false}
      animate={{ opacity: reduced || visible ? 1 : 0 }}
      transition={{ duration: reduced ? 0 : 0.6, ease: "easeInOut" }}
    >
      <div ref={ref} className={className}>
        {children}
      </div>
    </motion.section>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  useEffect(() => {
    function update() {
      const midpoint =
        (window.innerHeight +
          (document.querySelector("header")?.offsetHeight ?? 0)) /
        2;
      const current = sections.find((name) => {
        const page = document.getElementById(name.toLowerCase());
        return page && page.getBoundingClientRect().bottom >= midpoint;
      });
      setActive(current ?? "About");
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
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
      className="wrap grid items-center gap-6 md:grid-cols-2"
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
          <a href="#about" className="btn border border-black/20">
            About Me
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

function ProjectSkills({ project }: { project: (typeof projects)[number] }) {
  const [selected, select] = useState(0);
  const active = project.skills[selected];
  return (
    <section
      aria-label="Skills in Practice"
      className="mt-6 border-t border-line pt-5"
    >
      <h4 className="mb-3 text-lg font-semibold tracking-tight">
        Skills in Practice
      </h4>
      <div className="flex flex-wrap gap-2">
        {project.skills.map(({ name, Icon }, i) => (
          <button
            type="button"
            key={name}
            aria-pressed={i === selected}
            onClick={() => select(i)}
            className="flex items-center gap-2 rounded-full border border-line px-3 py-2 text-sm font-medium hover:border-black aria-pressed:border-black aria-pressed:bg-neutral-900 aria-pressed:text-white"
          >
            <Icon size={16} />
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 rounded-xl bg-neutral-100 p-4">
        <motion.p
          key={active.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="text-[15px] leading-relaxed text-neutral-700"
        >
          <span className="sr-only">{active.name}. </span>
          {active.text}
        </motion.p>
      </div>
    </section>
  );
}

export default function App() {
  const [index, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[index];
  function show(i: number) {
    select(i);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="flex flex-col gap-[14svh]">
        <Hero />
        <FadeSection className="wrap" id="projects">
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
                  <span className="flex items-center gap-2 border-t border-line pt-4 text-sm font-semibold">
                    Explore Project{" "}
                    <ArrowRight
                      size={16}
                      className="text-accent transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </FadeSection>
        <FadeSection id="about" className="wrap">
          <Heading>About Me</Heading>
          <img
            src={ontario}
            alt="An illustrated Lake Superior sunset framed by pine trees and a radio tower"
            className="mt-6 mb-8 h-[clamp(8rem,16svh,12rem)] md:h-[clamp(10rem,32svh,22rem)] w-full rounded-2xl object-cover object-[center_32%]"
          />
          <ol
            aria-label="Education and career timeline"
            className="grid md:grid-cols-3"
          >
            {milestones.map(({ label, title, description, Icon, current }) => (
              <li
                key={title}
                aria-current={current ? "step" : undefined}
                className="relative flex gap-4 pb-6 last:pb-0 md:block md:pr-6 md:pb-0 md:last:pr-0"
              >
                {!current && (
                  <span
                    className="absolute top-5 left-5 h-full w-px bg-neutral-300 md:h-px md:w-full"
                    aria-hidden="true"
                  />
                )}
                <div className="relative flex items-start md:mb-4 md:items-center">
                  <span
                    className={`grid size-10 place-items-center rounded-full ring-4 ring-paper ${current ? "bg-accent text-black" : "bg-neutral-900 text-white"}`}
                  >
                    <Icon size={21} aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <span
                    className={`label ${current ? "text-[#b7370d]" : "text-neutral-500"}`}
                  >
                    {label}
                  </span>
                  <h3 className="mt-1">{title}</h3>
                  <p className="mt-1 max-w-sm leading-relaxed text-neutral-600">
                    {description}
                  </p>
                  {current && (
                    <a href={github + "/CCNAJourney"} className="link mt-3">
                      <FaGithub />
                      CCNA Study Log <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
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
        className="m-auto max-h-[85dvh] w-[92%] max-w-2xl rounded-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      >
        <article className="px-5 pb-6 sm:px-8 sm:pb-8">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-white pt-5 pb-2">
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
            <p key={d} className="mt-3 leading-relaxed text-neutral-600">
              {d}
            </p>
          ))}
          <ProjectSkills key={project.id} project={project} />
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
