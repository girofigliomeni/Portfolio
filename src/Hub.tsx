import { useState, useEffect, type ComponentType } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Search,
  Router,
  Wifi,
  Network,
  ShieldCheck,
  BookOpen,
  Code2,
  Server,
} from "lucide-react";
import { github } from "./data";
import { checks } from "./checks";
type Note = {
  default: ComponentType;
  meta: {
    title: string;
    topic: string;
    summary: string;
    related: string;
    action: string;
  };
};
const notes = Object.entries(
  import.meta.glob<Note>("./notes/*.mdx", { eager: true }),
).map(([file, note]) => ({
  ...note,
  slug: file.split("/").pop()!.replace(".mdx", ""),
}));
const topics = ["All", ...new Set(notes.map((n) => n.meta.topic))];

export function Notes({ compact = false }: { compact?: boolean }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = notes.filter(
    ({ meta }) =>
      (topic === "All" || meta.topic === topic) &&
      [meta.title, meta.topic, meta.summary]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  return (
    <section
      className={compact ? "wrap border-t border-line py-10" : "wrap py-12"}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="hub-title">
          {compact ? "From My Notebook" : "Field Notes"}
        </h2>
        {compact ? (
          <a className="link" href="#notes">
            All Notes <ArrowRight size={16} />
          </a>
        ) : (
          <label className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2">
            <Search size={16} />
            <input
              type="search"
              aria-label="Search notes"
              placeholder="Search notes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-44 text-sm"
            />
          </label>
        )}
      </div>
      {!compact && (
        <div className="mt-6 flex flex-wrap gap-2">
          {topics.map((t) => (
            <button
              key={t}
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className="rounded-full border border-line px-4 py-2 text-sm hover:border-black aria-pressed:bg-black aria-pressed:text-white"
            >
              {t}
            </button>
          ))}
        </div>
      )}
      <div className="mt-7 divide-y divide-line border-y border-line">
        {(compact ? filtered.slice(0, 3) : filtered).map(({ slug, meta }) => (
          <a
            key={slug}
            href={"#notes/" + slug}
            className="group grid grid-cols-[1fr_auto] items-center gap-3 py-6 md:grid-cols-[11rem_1fr_auto]"
          >
            <span className="label col-span-2 flex items-center gap-2 text-neutral-600 md:col-span-1">
              <span className="size-2 rounded-full bg-accent" />
              {meta.topic}
            </span>
            <div>
              <h3 className="group-hover:underline">{meta.title}</h3>
              <p className="mt-1 text-[15px] text-neutral-600">
                {meta.summary}
              </p>
            </div>
            <ArrowUpRight className="group-hover:text-accent" />
          </a>
        ))}
        {!filtered.length && (
          <p className="py-8">
            No matching notes.{" "}
            <button
              className="underline"
              onClick={() => {
                setTopic("All");
                setQuery("");
              }}
            >
              Clear filters
            </button>
          </p>
        )}
      </div>
    </section>
  );
}

export function Article({ slug }: { slug: string }) {
  const note = notes.find((n) => n.slug === slug);
  if (!note) return <Notes />;
  const { default: Body, meta } = note;
  return (
    <article className="wrap max-w-3xl py-12">
      <a href="#notes" className="link">
        <ArrowLeft size={16} />
        Field Notes
      </a>
      <p className="label mt-12 text-neutral-600">
        {meta.topic} / Giro Figliomeni
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-.06em] sm:text-6xl">
        {meta.title}
      </h1>
      <div className="prose mt-8">
        <Body />
      </div>
      <a href={meta.related} className="btn solid mt-10">
        {meta.action}
        <ArrowRight size={16} />
      </a>
    </article>
  );
}

const equipment = [
  {
    name: "MiFi",
    role: "Internet",
    Icon: Router,
    text: "My internet connection starts with a mobile hotspot. It hands the FortiGate its WAN address.",
  },
  {
    name: "FortiGate 100F",
    role: "Firewall",
    Icon: ShieldCheck,
    text: "The FortiGate routes both VLANs and controls access between them. From regular Wi-Fi, I verified that its administration page was out of reach.",
  },
  {
    name: "HP 2920",
    role: "Switch",
    Icon: Network,
    text: "Port 36 connects the access point. Management traffic is tagged, and regular wireless traffic travels untagged over the same cable.",
  },
  {
    name: "FortiAP 231G",
    role: "Wireless",
    Icon: Wifi,
    text: "I checked my laptop’s DHCP lease after switching networks. The regular connection landed on VLAN 100 and the management connection on VLAN 60.",
  },
];
export function Lab() {
  const [index, setIndex] = useState(2);
  const [rows, setRows] = useState(checks);
  useEffect(() => {
    if (location.protocol === "file:") return;
    const ctrl = new AbortController();
    fetch("/api/lab", { signal: ctrl.signal })
      .then((r) => r.json())
      .then((data) => {
        if (
          Array.isArray(data) &&
          data.length &&
          data.every(
            (row) =>
              row &&
              ["source", "target", "result"].every(
                (k) => typeof row[k] === "string",
              ),
          )
        )
          setRows(data);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  return (
    <section className="wrap py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="hub-title">Inside My Homelab</h1>
        <a href="#notes/management" className="link">
          Read the Test Notes <ArrowUpRight size={16} />
        </a>
      </div>
      <p className="mt-3 text-neutral-600">
        Follow the connection from my hotspot to my laptop. Select any device to
        inspect its role.
      </p>
      <div className="mt-8 rounded-2xl bg-[#191a1f] px-4 py-7 text-white sm:p-9">
        <div className="grid gap-3 md:grid-cols-4 md:gap-6">
          {equipment.map(({ name, Icon, role }, i) => (
            <button
              key={name}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className="relative flex items-center gap-3 rounded-xl border border-white/25 px-3 py-4 hover:border-white aria-pressed:border-accent aria-pressed:bg-white/10 md:flex-col"
            >
              {i > 0 && (
                <span className="absolute -top-[13px] left-1/2 h-3 w-px bg-white/50 md:top-1/2 md:-left-[25px] md:h-px md:w-6" />
              )}
              <Icon className="text-orange-400" />
              <b>{name}</b>
              <span className="ml-auto font-mono text-xs text-white/70 md:ml-0">
                {role}
              </span>
            </button>
          ))}
        </div>
        <p
          className="mx-auto mt-6 max-w-2xl leading-relaxed text-neutral-200 md:text-center"
          aria-live="polite"
        >
          {equipment[index].text}
        </p>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Recorded Checks
        </h2>
        <a href="#projects/network-lab" className="link">
          Replay the Checks <ArrowRight size={16} />
        </a>
      </div>
      <div className="mt-4 divide-y divide-line border-y border-line">
        {rows.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 py-4 text-sm sm:grid-cols-[1fr_2fr_auto]"
          >
            <span className="font-medium">{row.source}</span>
            <span className="col-start-1 text-neutral-600 sm:col-start-auto">
              {row.target}
            </span>
            <span className="col-start-2 row-start-1 font-mono sm:col-start-auto sm:row-auto">
              {row.result}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-neutral-500">
        These are observations from my lab. The site has no connection to the
        equipment.
      </p>
    </section>
  );
}

const current = [
  {
    Icon: BookOpen,
    name: "Studying for the CCNA",
    text: "I’m working through switching and routing with Cisco IOS labs. I keep a public study log so I can revisit the configurations and the tests that go with them.",
    href: github + "/CCNAJourney",
    action: "CCNA study log",
  },
  {
    Icon: Server,
    name: "Planning a move to Proxmox",
    text: "My Intel mini PC runs ZimaOS. I’m mapping out which Docker volumes, media paths and permissions need to survive a move into a VM.",
    href: "#homelab",
    action: "Network setup",
  },
  {
    Icon: Code2,
    name: "Tracing code changes",
    text: "I use this site as a small example of a bigger problem. When one file goes missing, how far does the change travel?",
    href: "#projects/what-breaks",
    action: "Try the demo",
  },
];
export function Now() {
  return (
    <section className="wrap max-w-4xl py-12">
      <p className="label mb-4">December 2026 · Ontario, Canada</p>
      <h1 className="hub-title">What I’m Doing Now</h1>
      <div className="mt-8 divide-y divide-line border-y border-line">
        {current.map(({ Icon, name, text, href, action }) => (
          <div className="flex gap-5 py-8" key={name}>
            <Icon className="mt-1 shrink-0 text-accent" />
            <div>
              <h3>{name}</h3>
              <p className="my-3 max-w-2xl leading-relaxed text-neutral-600">
                {text}
              </p>
              <a className="link" href={href}>
                {action}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
