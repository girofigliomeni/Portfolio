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
  ArrowLeft,
  GitFork,
  Network,
  ChartNoAxesCombined,
  GraduationCap,
  MapPin,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import stack from "./assets/stack.webp";
import { github, projects } from "./data";

const sections = ["Home", "Projects", "About"];
const milestones = [
  {
    label: "Undergraduate",
    title: "Lakehead University",
    description: "Honours Bachelor of Science in Computer Science",
    Icon: GraduationCap,
    story:
      "I started with computer science at Lakehead. In my algorithms coursework, I explored how a choice of data structure changes the way a program solves a problem.",
  },
  {
    label: "Graduate Studies",
    title: "Wilfrid Laurier University",
    description: "Master of Applied Computing",
    story:
      "Applied computing connects my interests in software and security. I like building tools that make complex systems easier to understand, from tracing imports to mapping network traffic.",
    Icon: GraduationCap,
  },
  {
    label: "Now",
    title: "Cyber Security Analyst",
    description: "Cybersecurity · Ontario, Canada",
    story:
      "Outside work, I’m studying for the CCNA. In my home lab I configure switches, separate wireless networks and test which devices can reach each other.",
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
              className="relative text-sm font-medium text-neutral-600 hover:text-black aria-[current=location]:text-black"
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
    <div
      role="group"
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
    </div>
  );
}

function Projects() {
  const [index, select] = useState(0);
  const project = projects[index];
  return (
    <FadeSection className="wrap" id="projects">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Heading>Featured Projects</Heading>
        <a className="link" href={github + "?tab=repositories"}>
          View All on GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10">
        <div
          role="group"
          aria-label="Choose a project"
          className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1"
        >
          {projects.map((p, i) => {
            const Icon = [GitFork, Network, ChartNoAxesCombined][i];
            return (
              <button
                key={p.id}
                type="button"
                aria-controls="project-detail"
                aria-pressed={index === i}
                onClick={() => select(i)}
                className="group flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-left hover:border-neutral-500 aria-pressed:border-neutral-900 aria-pressed:bg-neutral-900 aria-pressed:text-white sm:flex-col sm:items-start lg:flex-row lg:items-center lg:p-5"
              >
                <Icon size={22} className="shrink-0 text-accent" />
                <span className="flex-1 font-semibold tracking-tight lg:text-xl">
                  {p.title}
                  <span className="mt-2 hidden text-sm font-normal leading-relaxed tracking-normal text-neutral-600 group-aria-pressed:text-neutral-300 lg:block">
                    {p.description}
                  </span>
                </span>
                <ArrowRight
                  className="shrink-0 opacity-0 group-aria-pressed:opacity-100 sm:hidden lg:block"
                  size={18}
                />
              </button>
            );
          })}
        </div>
        <article
          id="project-detail"
          className="min-w-0 rounded-2xl border border-line bg-white p-5 sm:p-8"
        >
          <div aria-live="polite">
            <h3 className="text-2xl sm:text-3xl">{project.title}</h3>
            {project.details.map((d) => (
              <p key={d} className="mt-3 leading-relaxed text-neutral-600">
                {d}
              </p>
            ))}
          </div>
          <ProjectSkills key={project.id} project={project} />
          {project.repo && (
            <a className="link mt-5" href={github + "/" + project.repo}>
              <FaGithub />
              View Repository <ArrowUpRight size={16} />
            </a>
          )}
        </article>
      </div>
    </FadeSection>
  );
}

function Timeline() {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const step = milestones[index];
  const last = milestones.length - 1;
  const reduced = useReducedMotion();
  const visible = useInView(panel, { amount: 0.15 });
  useEffect(() => {
    const root = track.current!,
      content = panel.current!;
    function update() {
      const distance = root.offsetHeight - content.offsetHeight;
      if (!distance) return;
      const top = parseFloat(getComputedStyle(content).top);
      const progress = (top - root.getBoundingClientRect().top) / distance;
      setIndex(Math.min(last, Math.max(0, Math.round(progress * last))));
    }
    function resize() {
      const top = parseFloat(getComputedStyle(content).top);
      // Avoid pinning the timeline when zoom or a short screen would hide controls.
      root.style.height =
        content.offsetHeight + top <= window.innerHeight + 1 && !reduced
          ? `calc(${content.offsetHeight}px + ${last * 65}svh)`
          : "auto";
      update();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(content);
    resize();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
    };
  }, [last, reduced]);
  function go(i: number) {
    const root = track.current!,
      content = panel.current!;
    const distance = root.offsetHeight - content.offsetHeight;
    if (!distance) {
      setIndex(i);
      return;
    }
    window.scrollTo({
      top:
        window.scrollY +
        root.getBoundingClientRect().top -
        parseFloat(getComputedStyle(content).top) +
        (distance * i) / last,
      behavior: "smooth",
    });
  }
  return (
    <section ref={track} id="about" aria-label="About Me">
      <motion.div
        ref={panel}
        className="page sticky top-[var(--header-height)]"
        initial={false}
        animate={{ opacity: reduced || visible ? 1 : 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="wrap">
          <div className="flex items-center justify-between border-b border-line pb-6">
            <Heading>About Me</Heading>
            <span className="label">
              0{index + 1} / 0{milestones.length}
            </span>
          </div>
          <div className="grid gap-8 pt-9 md:grid-cols-[2fr_3fr] md:gap-16 md:pt-16">
            <ol
              aria-label="Education and career timeline"
              className="relative grid grid-cols-3 md:flex md:flex-col md:gap-14 md:self-start"
            >
              {milestones.map(({ label, Icon, title }, i) => (
                <li key={title} className="relative">
                  {i < last && (
                    <span
                      className={`absolute left-1/2 top-6 h-[2px] w-full md:left-6 md:top-6 md:h-[calc(100%+3.5rem)] md:w-[2px] ${i < index ? "bg-accent" : "bg-line"}`}
                    />
                  )}
                  <button
                    type="button"
                    aria-label={title}
                    aria-current={index === i ? "step" : undefined}
                    onClick={() => go(i)}
                    className="group relative flex w-full flex-col items-center gap-3 text-neutral-500 hover:text-black aria-[current=step]:text-black md:flex-row md:gap-5 md:text-left"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-white ring-4 ring-paper group-aria-[current=step]:border-accent group-aria-[current=step]:bg-accent">
                      <Icon size={22} />
                    </span>
                    <span className="text-[11px] font-semibold sm:text-sm md:text-lg">
                      {label}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="flex min-w-0 flex-col justify-between gap-6">
              <div aria-live="polite" className="grid">
                {milestones.map((item, i) => (
                  <motion.div
                    key={item.title}
                    aria-hidden={index !== i}
                    inert={index !== i}
                    className="col-start-1 row-start-1 min-w-0"
                    initial={false}
                    animate={{
                      opacity: index === i ? 1 : 0,
                      y: index === i ? 0 : 8,
                    }}
                    transition={{ duration: reduced ? 0 : 0.25 }}
                  >
                    <h3 className="text-[clamp(2rem,4vw,3.75rem)] leading-[1.06] tracking-[-.06em]">
                      {item.title}
                      <span className="text-accent">.</span>
                    </h3>
                    <p className="mt-4 text-lg font-medium tracking-tight">
                      {item.description}
                    </p>
                    <p className="mt-4 max-w-xl leading-relaxed text-neutral-600 lg:text-lg">
                      {item.story}
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3">
                <button
                  className="btn border border-line disabled:cursor-default disabled:opacity-40"
                  disabled={!index}
                  onClick={() => go(index - 1)}
                >
                  <ArrowLeft size={16} />
                  Back
                </button>
                {step.current ? (
                  <a className="btn solid" href={github + "/CCNAJourney"}>
                    CCNA Study Log <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <button className="btn solid" onClick={() => go(index + 1)}>
                    Next <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="flex flex-col gap-[14svh]">
        <Hero />
        <Projects />
        <Timeline />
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
    </MotionConfig>
  );
}
