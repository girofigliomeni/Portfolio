import { Network, ShieldCheck, Wifi, Cable } from "lucide-react";
import {
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiSupabase,
  SiPaypal,
  SiPostgresql,
} from "react-icons/si";

export const github = "https://github.com/girofigliomeni";

export const projects = [
  {
    id: "what-breaks",
    title: "What Breaks",
    question: "What breaks if I delete this file?",
    repo: "WhatBreaks",
    description:
      "I built a map of JavaScript and TypeScript imports. Try it on three files from this portfolio.",
    skills: [
      {
        name: "TypeScript",
        Icon: SiTypescript,
        text: "I flag unresolved imports so the graph never invents a connection.",
      },
      {
        name: "React Flow",
        Icon: SiReact,
        text: "I used directed edges so you can trace imports in either direction.",
      },
      {
        name: "Next.js",
        Icon: SiNextdotjs,
        text: "Analyzes public repositories on the server.",
      },
      {
        name: "Tailwind CSS",
        Icon: SiTailwindcss,
        text: "Styles the graph controls and file inspector.",
      },
    ],
  },
  {
    id: "network-lab",
    title: "Enterprise Network Lab",
    question: "Can I reach the admin panel from Wi-Fi?",
    description:
      "I took one laptop between two wireless networks. Switch between the checks to see what I could reach.",
    skills: [
      {
        name: "Cybersecurity",
        Icon: ShieldCheck,
        text: "I checked the firewall policy from a client on regular Wi-Fi.",
      },
      {
        name: "VLANs",
        Icon: Network,
        text: "Separates management traffic from everyday Wi-Fi.",
      },
      {
        name: "Switching",
        Icon: Cable,
        text: "I tagged management traffic and left regular traffic untagged.",
      },
      {
        name: "Wi-Fi",
        Icon: Wifi,
        text: "I compared DHCP leases as I switched networks on one laptop.",
      },
    ],
  },
  {
    id: "payment-risk",
    title: "Payment Risk Lab",
    question: "Does a failed payment count?",
    repo: "GambleGuardianAI",
    description:
      "I wrote a rule to catch bursts of payment attempts. Try the fifth attempt with synthetic data.",
    skills: [
      {
        name: "Node.js",
        Icon: SiNodedotjs,
        text: "I check for repeat capture IDs before storing a payment.",
      },
      {
        name: "Supabase",
        Icon: SiSupabase,
        text: "Saves each run so I can compare results.",
      },
      {
        name: "PostgreSQL",
        Icon: SiPostgresql,
        text: "Isolates each account’s data with row-level security.",
      },
      {
        name: "PayPal",
        Icon: SiPaypal,
        text: "Tests payment imports with sandbox transactions.",
      },
    ],
  },
];
