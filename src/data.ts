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
    description:
      "An interactive map that shows which files depend on the code you’re about to change.",
    skills: [
      {
        name: "TypeScript",
        Icon: SiTypescript,
        text: "I modeled files and imports as typed records. When an import can’t be resolved, the analyzer flags it instead of drawing a misleading connection.",
      },
      {
        name: "React Flow",
        Icon: SiReact,
        text: "I turned source files into nodes and their imports into edges. Selecting a file highlights the modules that would be affected by a change.",
      },
      {
        name: "Next.js",
        Icon: SiNextdotjs,
        text: "I used server actions to handle repository analysis and passed the results to the interactive graph in the browser.",
      },
      {
        name: "Tailwind CSS",
        Icon: SiTailwindcss,
        text: "I styled the graph controls, file details and repository summary with shared spacing and typography so they read as one interface.",
      },
    ],
    details: [
      "I built What Breaks to answer a question I have before moving a file. Which other files will I need to update?",
      "Paste a public GitHub URL to analyze JavaScript and TypeScript imports. Select a file in the graph to trace its dependencies and the modules that depend on it. Unresolved imports stay visible so you can investigate gaps in the map.",
    ],
  },
  {
    id: "network-lab",
    title: "Enterprise Network Lab",
    description:
      "A physical network lab that separates everyday Wi-Fi traffic from device management.",
    skills: [
      {
        name: "Cybersecurity",
        Icon: ShieldCheck,
        text: "I restricted access to the FortiGate administration interface and confirmed that a client on regular Wi-Fi couldn’t reach it.",
      },
      {
        name: "VLANs",
        Icon: Network,
        text: "I separated regular clients and management devices into two VLANs. The FortiGate 100F controls which traffic can pass between them.",
      },
      {
        name: "Switching",
        Icon: Cable,
        text: "I configured the HP 2920 uplink to carry both networks, tagging management traffic and leaving regular traffic untagged.",
      },
      {
        name: "Wi-Fi",
        Icon: Wifi,
        text: "I connected a laptop through the FortiAP 231G and checked its DHCP lease on each network to verify that clients landed on the correct subnet.",
      },
    ],
    details: [
      "I configured a FortiGate 100F to route traffic and control access between two VLANs. An HP 2920 switch carries both networks to a FortiAP 231G access point over a single uplink.",
      "I connected a laptop to each network and checked its DHCP lease. Then I verified that the switch was reachable from the management network and the firewall’s admin interface was isolated from regular Wi-Fi.",
    ],
  },
  {
    id: "payment-risk",
    title: "Payment Risk Lab",
    repo: "GambleGuardianAI",
    description:
      "A sandbox for testing how transaction patterns trigger payment risk rules.",
    skills: [
      {
        name: "Node.js",
        Icon: SiNodedotjs,
        text: "I built an Express API that records experiment results and checks for duplicate payment imports before saving them.",
      },
      {
        name: "Supabase",
        Icon: SiSupabase,
        text: "I used Supabase to persist experiments so I could compare risk decisions across runs without relying on an active browser session.",
      },
      {
        name: "PostgreSQL",
        Icon: SiPostgresql,
        text: "I applied row-level security to keep experiment records isolated by account, including when a request targets another user’s data.",
      },
      {
        name: "PayPal",
        Icon: SiPaypal,
        text: "I imported captures from PayPal Sandbox to test payment handling and replayed imports to verify that a payment wasn’t counted twice.",
      },
    ],
    details: [
      "I built a simulator that produces repeatable transaction histories. I can replay the same activity against rules for bursts of payments, repeated failures and unusual amounts.",
      "An Express API stores experiment results in Supabase with row-level security. I also imported PayPal Sandbox captures and tested duplicate handling. The experiments use synthetic and sandbox payments.",
    ],
  },
];
