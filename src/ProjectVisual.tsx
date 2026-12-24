import {
  BrickWall,
  Network,
  Wifi,
  FileCode2,
  ShieldCheck,
  Database,
  Server,
  CreditCard,
  AlertTriangle,
} from "lucide-react";

function Diagram({
  network,
  selected,
}: {
  network: boolean;
  selected: number;
}) {
  const nodes = network
    ? ([
        [260, 44, "FortiGate 100F", BrickWall],
        [260, 132, "HP 2920", Network],
        [260, 220, "FortiAP 231G", Wifi],
        [128, 312, "VLAN 100", Wifi],
        [392, 312, "VLAN 60", ShieldCheck],
      ] as const)
    : ([
        [260, 50, "App.tsx", FileCode2],
        [122, 160, "Graph.tsx", FileCode2],
        [398, 160, "api.ts", FileCode2],
        [122, 278, "styles.css", FileCode2],
        [398, 278, "parser.ts", FileCode2],
      ] as const);
  const focus = (network ? [0, 4, 1, 2] : [4, 1, 2, 3])[selected];
  const accent = network ? "#70d9f2" : "#ff7540";
  const wires = network
    ? [
        "M260 44V132",
        "M260 132V220",
        "M260 220V266H128V312",
        "M260 220V266H392V312",
      ]
    : [
        "M260 50V105H122V160",
        "M260 50V105H398V160",
        "M122 160V278",
        "M398 160V278",
      ];
  return (
    <>
      {wires.map((d, i) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={focus === i + 1 || focus === 0 ? accent : "#727681"}
          strokeWidth="2.5"
        />
      ))}
      {nodes.map(([x, y, label, Icon], i) => {
        const active = focus === i;
        return (
          <g key={label} transform={`translate(${x - 100},${y - 26})`}>
            {active && (
              <rect
                x="-5"
                y="-5"
                width="210"
                height="62"
                rx="15"
                fill={accent}
                opacity=".18"
              />
            )}
            <rect
              width="200"
              height="52"
              rx="10"
              fill={active ? accent : "#252831"}
              stroke={active ? accent : "#565b68"}
            />
            <Icon
              x="14"
              y="14"
              width="24"
              height="24"
              color={active ? "#161616" : accent}
            />
            <text
              x="49"
              y="32"
              fontSize="17"
              fill={active ? "#101010" : "#f4f4f6"}
            >
              {label}
            </text>
          </g>
        );
      })}
    </>
  );
}

function Payment({ selected }: { selected: number }) {
  const data = [
    23, 41, 33, 60, 32, 53, 70, 51, 37, 43, 147, 60, 45, 52, 67, 37,
  ];
  const Icon = [Server, Database, ShieldCheck, CreditCard][selected];
  return (
    <>
      <text x="38" y="41" fill="white" fontSize="20">
        Payment activity
      </text>
      <AlertTriangle x="351" y="20" color="#ff8755" />
      <text x="385" y="40" fill="#ff8755" fontSize="16">
        1 flagged
      </text>
      {[85, 135, 185, 235].map((y) => (
        <path key={y} d={`M38 ${y}H482`} stroke="#394942" />
      ))}
      {data.map((h, i) => (
        <rect
          key={i}
          x={38 + i * 28}
          y={235 - h}
          width="20"
          height={h}
          rx="4"
          fill={h > 100 ? "#ff7944" : "#57ddb2"}
        />
      ))}
      <path d="M38 123H482" stroke="#ff8755" strokeDasharray="6 5" />
      <rect x="38" y="266" width="444" height="66" rx="12" fill="#223830" />
      <Icon x="56" y="286" width="25" height="25" color="#57ddb2" />
      <text x="96" y="306" fill="white" fontSize="17">
        {
          [
            "API validation",
            "Experiment storage",
            "Account isolation",
            "Sandbox capture",
          ][selected]
        }
      </text>
    </>
  );
}

export default function ProjectVisual({
  id,
  selected,
}: {
  id: string;
  selected: number;
}) {
  const network = id === "network-lab";
  const payment = id === "payment-risk";
  const title = payment
    ? "Sandbox activity"
    : network
      ? "Network topology"
      : "Dependency map";
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-2xl bg-[#16171c] text-white"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 font-mono text-xs">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-accent" />
          {title}
        </span>
        <span className="text-neutral-400">Example</span>
      </div>
      <div
        className="grid grow place-items-center py-2"
        style={{
          background:
            "radial-gradient(#ffffff16 1px, transparent 1px) center/16px 16px",
        }}
      >
        <svg viewBox="0 0 520 360" className="w-full max-w-[520px] font-mono">
          {payment ? (
            <Payment selected={selected} />
          ) : (
            <Diagram network={network} selected={selected} />
          )}
        </svg>
      </div>
    </div>
  );
}
