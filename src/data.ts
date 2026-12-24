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
    repo: "WhatBreaks",
    description: "See which files depend on a module before you change it.",
    skills: [
      {
        name: "TypeScript",
        Icon: SiTypescript,
        text: "Flags imports that point to missing files.",
      },
      {
        name: "React Flow",
        Icon: SiReact,
        text: "Highlights connected files when you select a node.",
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
    description:
      "A FortiGate firewall, HP switch and FortiAP separate two wireless networks.",
    skills: [
      {
        name: "Cybersecurity",
        Icon: ShieldCheck,
        text: "Blocks regular Wi-Fi clients from firewall settings.",
      },
      {
        name: "VLANs",
        Icon: Network,
        text: "Separates management traffic from everyday Wi-Fi.",
      },
      {
        name: "Switching",
        Icon: Cable,
        text: "Carries both VLANs over a single switch uplink.",
      },
      {
        name: "Wi-Fi",
        Icon: Wifi,
        text: "Checks DHCP leases on both wireless networks.",
      },
    ],
  },
  {
    id: "payment-risk",
    title: "Payment Risk Lab",
    repo: "GambleGuardianAI",
    description:
      "Replay simulated payments to see which transactions trigger risk rules.",
    skills: [
      {
        name: "Node.js",
        Icon: SiNodedotjs,
        text: "Rejects duplicate payment imports.",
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
