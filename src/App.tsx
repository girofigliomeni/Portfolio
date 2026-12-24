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

import ProjectVisual from "./ProjectVisual";
import { Notes, Article, Lab, Now } from "./Hub";
import HomeLab from "./HomeLab";
import { github, projects } from "./data";

const sections = ["Home", "Projects", "Homelab", "Notes", "Now", "About"];
const milestones = [
  {
    label: "Undergraduate",
    title: "Lakehead University",
    description: "Honours Bachelor of Science in Computer Science",
    Icon: GraduationCap,
    story:
      "Here’s an edge case from my algorithms work. If a Huffman tree contains just one character, there are no branches to follow. My encoder gives that character the code 0.",
  },
  {
    label: "Graduate Studies",
    title: "Wilfrid Laurier University",
    description: "Master of Applied Computing",
    story:
      "When I open an unfamiliar repository, I want to know what depends on the file I’m about to edit. I built What Breaks to trace those imports and show me where the trail goes cold.",
    Icon: GraduationCap,
  },
  {
    label: "Now",
    title: "Cyber Security Analyst",
    description: "Cybersecurity · Ontario, Canada",
    story:
      "I’m studying for the CCNA with real hardware. To check my management VLAN, I unplugged the switch’s management cable. I could still reach the switch over admin Wi-Fi.",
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

function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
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
            " absolute inset-x-0 top-full flex-col items-start md:items-center gap-5 border-b border-line bg-paper p-6 md:static md:flex md:flex-row md:gap-5 lg:gap-9 md:border-0 md:bg-transparent md:p-0"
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
                  className="absolute -bottom-2 left-0 h-0.5 bg-accent w-full"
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
      className="wrap grid items-center gap-9 text-left md:grid-cols-2"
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
          I’m a Cyber Security Analyst. I build developer tools and document the
          tests I run on my home network.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn solid">
            Try the Demos
          </a>
          <a href="#notes" className="btn border border-black/20">
            Read Notes
          </a>
        </div>
      </div>
      <div className="min-w-0">
        <HomeLab />
        <a href="#homelab" className="link relative mt-3">
          Explore the Network <ArrowRight size={16} />
        </a>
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

function ProjectDetail({ project }: { project: (typeof projects)[number] }) {
  const [selected, select] = useState(0);
  const active = project.skills[selected];
  return (
    <article
      id="project-detail"
      className="grid gap-6 lg:grid-cols-2 lg:gap-12"
    >
      <ProjectVisual id={project.id} />
      <div className="self-center lg:py-5">
        <div aria-live="polite">
          <span className="label text-neutral-600">{project.title}</span>
          <h3 className="mt-3 text-3xl lg:text-4xl">{project.question}</h3>
          <p className="mt-3 text-lg text-neutral-600">{project.description}</p>
        </div>
        <div
          role="group"
          aria-label="How I Built It"
          className="mt-6 border-t border-line pt-5"
        >
          <h4 className="mb-3 text-lg font-semibold tracking-tight">
            How I Built It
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
          <div
            aria-live="polite"
            className="mt-4 rounded-xl bg-neutral-100 p-4"
          >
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
        {project.repo && (
          <div className="mt-5 flex flex-wrap gap-5">
            <a className="link" href={github + "/" + project.repo}>
              <FaGithub /> Repository <ArrowUpRight size={16} />
            </a>
            <a
              className="link"
              href={
                github +
                "/" +
                project.repo +
                (project.id === "what-breaks"
                  ? "/tree/main/parser"
                  : "/blob/main/docs/rules-storage.md")
              }
            >
              {project.id === "what-breaks"
                ? "Inspect the Parser"
                : "Read the Rules"}{" "}
              <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

function Projects({ slug }: { slug: string }) {
  const index = Math.max(
    0,
    projects.findIndex((p) => p.id === slug),
  );
  const project = projects[index];
  return (
    <FadeSection className="wrap max-w-6xl" id="projects">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Heading>Explore My Projects</Heading>
        <a className="link" href={github + "?tab=repositories"}>
          View All on GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="grid gap-6">
        <div
          role="group"
          aria-label="Choose a project"
          className="grid gap-2 sm:grid-cols-3"
        >
          {projects.map((p, i) => {
            const Icon = [GitFork, Network, ChartNoAxesCombined][i];
            return (
              <button
                key={p.id}
                type="button"
                aria-controls="project-detail"
                aria-pressed={index === i}
                onClick={() => (location.hash = "projects/" + p.id)}
                className="group flex justify-center items-center gap-3 rounded-xl border border-line px-4 py-3 text-left hover:border-neutral-500 aria-pressed:border-neutral-900 aria-pressed:bg-neutral-900 aria-pressed:text-white sm:flex-col sm:text-center lg:flex-row lg:py-4"
              >
                <Icon size={22} className="shrink-0 text-accent" />
                <span
                  title={p.description}
                  className="font-semibold tracking-tight lg:text-lg"
                >
                  {p.title}
                </span>
              </button>
            );
          })}
        </div>
        <ProjectDetail key={project.id} project={project} />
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
        <div className="wrap max-w-6xl">
          <div className="flex items-center justify-between gap-3">
            <Heading>About Me</Heading>
            <span className="label">
              0{index + 1} / 0{milestones.length}
            </span>
          </div>
          <div className="grid gap-8 pt-8">
            <ol
              aria-label="Education and career timeline"
              className="relative grid w-full grid-cols-3"
            >
              {milestones.map(({ label, Icon, title }, i) => (
                <li key={title} className="relative">
                  {i < last && (
                    <span
                      className={`absolute left-1/2 top-6 h-[2px] w-full transition-colors ${i < index ? "bg-accent" : "bg-line"}`}
                    />
                  )}
                  <button
                    type="button"
                    aria-label={title}
                    aria-current={index === i ? "step" : undefined}
                    onClick={() => go(i)}
                    className="group relative flex w-full flex-col items-center gap-3 text-center text-neutral-500 hover:text-black aria-[current=step]:text-black "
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
                    className="col-start-1 row-start-1 min-w-0 lg:grid lg:grid-cols-2 lg:gap-x-14 lg:items-start"
                    initial={false}
                    animate={{
                      opacity: index === i ? 1 : 0,
                      y: index === i ? 0 : 8,
                    }}
                    transition={{ duration: reduced ? 0 : 0.25 }}
                  >
                    <h3 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] tracking-[-.06em]">
                      {item.title}
                      <span className="text-accent">.</span>
                    </h3>
                    <p className="mt-4 text-lg font-medium tracking-tight lg:col-start-1">
                      {item.description}
                    </p>
                    <p className="mt-4 max-w-2xl leading-relaxed text-neutral-600 lg:mt-1 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:text-lg">
                      {item.story}
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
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
  const [route, setRoute] = useState(location.hash);
  const [page, slug = ""] = route.slice(1).split("/");
  const active = sections.find((name) => name.toLowerCase() === page) ?? "Home";
  useEffect(() => {
    const navigate = () => setRoute(location.hash);
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    const name =
      active === "Projects"
        ? projects.find((p) => p.id === slug)?.title
        : undefined;
    document.title =
      (name ?? (active === "Home" ? "Engineering Notes & Home Lab" : active)) +
      " | Giro Figliomeni";
  }, [active, slug]);
  const view = active === "Notes" ? route : active;
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [view]);
  return (
    <MotionConfig reducedMotion="user">
      <Header active={active} />
      <motion.main
        key={active}
        className="min-h-[calc(100dvh-175px)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.22 }}
      >
        {active === "Home" && (
          <>
            <Hero />
            <Notes compact />
          </>
        )}
        {active === "Projects" && <Projects slug={slug} />}
        {active === "Notes" && (slug ? <Article slug={slug} /> : <Notes />)}
        {active === "Homelab" && <Lab />}
        {active === "Now" && <Now />}
        {active === "About" && <Timeline />}
      </motion.main>
      <footer className="wrap flex flex-wrap justify-between gap-4 border-t border-line py-8 text-sm">
        <a className="link" href={github}>
          <FaGithub />
          girofigliomeni
        </a>
        <button className="link" onClick={() => window.scrollTo({ top: 0 })}>
          Back to Top <ArrowUp size={16} />
        </button>
      </footer>
    </MotionConfig>
  );
}
