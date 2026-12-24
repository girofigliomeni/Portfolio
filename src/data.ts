export const github = "https://github.com/girofigliomeni";

export const projects = [
  {
    id: "what-breaks",
    title: "What Breaks",
    repo: "WhatBreaks",
    description:
      "An interactive map that shows which files depend on the code you’re about to change.",
    tags: ["TypeScript", "Next.js", "React Flow"],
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
    tags: ["FortiGate", "VLANs", "Switching"],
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
    tags: ["Node.js", "Supabase", "PayPal"],
    details: [
      "I built a simulator that produces repeatable transaction histories. I can replay the same activity against rules for bursts of payments, repeated failures and unusual amounts.",
      "An Express API stores experiment results in Supabase with row-level security. I also imported PayPal Sandbox captures and tested duplicate handling. The experiments use synthetic and sandbox payments.",
    ],
  },
];

export const skills = [
  {
    name: "TypeScript",
    project: 0,
    text: "I use TypeScript to model source files and the imports that connect them. Those relationships drive the dependency graph.",
  },
  {
    name: "React",
    project: 0,
    text: "I use React and React Flow to make large dependency graphs navigable, so selecting a file reveals its connections.",
  },
  {
    name: "Tailwind CSS",
    project: 0,
    text: "I use Tailwind to keep spacing, typography and interactive states consistent across responsive interfaces.",
  },
  {
    name: "Node.js",
    project: 2,
    text: "I built an Express API for recording risk experiments and validating payments imported from the PayPal Sandbox.",
  },
  {
    name: "Supabase",
    project: 2,
    text: "I use PostgreSQL and row-level security to separate experiment data by account and keep access checks close to the data.",
  },
  {
    name: "Networking",
    project: 1,
    text: "I configured VLANs, a switch trunk and wireless access, then checked DHCP assignments and reachability from both networks.",
  },
  {
    name: "Cybersecurity",
    project: 1,
    text: "I separated management access from everyday traffic and verified the firewall rules from a client on each network.",
  },
];
