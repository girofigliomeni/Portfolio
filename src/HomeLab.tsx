import { useState } from "react";
import { ArrowDownRight } from "lucide-react";

const devices = [
  [
    "FortiGate 100F",
    "I use the firewall to keep the management interface off my everyday Wi-Fi.",
  ],
  [
    "HP 2920",
    "Port 36 goes to my access point. The switch carries both wireless networks over one cable.",
  ],
  [
    "FortiAP 231G",
    "I swapped Wi-Fi networks on the same laptop and checked that it picked up a different DHCP lease.",
  ],
];

function Ports({
  count,
  x,
  y,
  connected,
}: {
  count: number;
  x: number;
  y: number;
  connected: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${i * 15 + Math.floor(i / 6) * 6} 0)`}>
          <rect
            width="14"
            height="13"
            rx="1"
            fill="#08090a"
            stroke="#888"
            strokeWidth=".6"
          />
          <path
            d="M3 3h8v5H9v2H5V8H3Z"
            fill={i === connected ? "#ff6328" : "#303235"}
          />
          <path d="M3 2h8" stroke="#dbaf76" strokeDasharray="1 1" />
          {i === connected && (
            <rect x="1" y="-3" width="5" height="2" fill="#9af38d" />
          )}
        </g>
      ))}
    </g>
  );
}

export default function HomeLab() {
  const [device, setDevice] = useState(1);
  return (
    <div className="diagram relative mx-auto w-full max-w-[580px]">
      <div className="relative flex items-center justify-between border-b border-black/20 pb-3">
        <h2 className="label">My Home Lab</h2>
        <span className="flex items-center gap-1 text-xs text-neutral-600">
          Select a device <ArrowDownRight size={15} />
        </span>
      </div>
      <svg viewBox="0 0 540 319" className="relative w-full" aria-hidden="true">
        <defs>
          <linearGradient id="face" x2="0%" y2="100%">
            <stop stopColor="#49494a" />
            <stop offset="1" stopColor="#171719" />
          </linearGradient>
          <linearGradient id="silver" x2="0%" y2="100%">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#d3d3d1" />
          </linearGradient>
          <filter id="shadow" x="-25%" y="-25%" width="150%" height="180%">
            <feDropShadow dx="0" dy="7" stdDeviation="6" floodOpacity=".19" />
          </filter>
        </defs>
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(29 ${i ? 128 : 33})`}>
            <g filter="url(#shadow)">
              <path
                d="M0 12 16 0H466L482 12Z"
                fill={i ? "#666769" : "#e5e5e0"}
              />
              <rect
                y="12"
                width="482"
                height="58"
                rx="4"
                fill={i ? "url(#face)" : "url(#silver)"}
                stroke={device === i ? "#ff521b" : "#888"}
                strokeWidth={device === i ? 2 : 1}
              />
            </g>
            {[9, 473].map((x) =>
              [23, 58].map((y) => (
                <circle
                  key={x + y}
                  cx={x}
                  cy={y}
                  r="3"
                  fill="#585858"
                  stroke="#999"
                />
              )),
            )}
            <text
              x="22"
              y="39"
              fontSize="13"
              fontWeight="700"
              fill={i ? "white" : "#222"}
            >
              {devices[i][0]}
            </text>
            {[0, 1, 2, 3, 4].map((n) => (
              <circle
                key={n}
                cx={25 + 9 * n}
                cy="50"
                r="2.2"
                fill={n < 2 ? "#71c853" : "#858581"}
              />
            ))}
            <Ports
              count={i ? 24 : 16}
              x={i ? 94 : 148}
              y={i ? 27 : 36}
              connected={i ? 1 : 0}
            />
            {i ? (
              <Ports count={24} x={94} y={44} connected={17} />
            ) : (
              <g fill="#282828">
                <rect x="419" y="35" width="18" height="15" />
                <rect x="441" y="35" width="18" height="15" />
              </g>
            )}
          </g>
        ))}
        <g filter="url(#shadow)">
          <rect
            x="154"
            y="245"
            width="232"
            height="51"
            rx="20"
            fill="url(#silver)"
            stroke={device === 2 ? "#ff521b" : "#bbb"}
            strokeWidth={device === 2 ? 2 : 1}
          />
          <rect
            x="155"
            y="239"
            width="230"
            height="49"
            rx="19"
            fill="#fafafa"
            stroke="#ccc"
          />
          <text x="181" y="270" fontSize="15" fontWeight="600">
            FortiAP 231G
          </text>
          <circle cx="353" cy="265" r="3" fill="#67bd4c" />
        </g>
        {[
          "M184 76C184 139 145 97 145 161",
          "M397 179C397 239 312 194 312 239",
        ].map((d) => (
          <g key={d} fill="none" strokeLinecap="round">
            <path d={d} stroke="#9d3511" strokeWidth="8" />
            <path d={d} stroke="#ff591c" strokeWidth="6" />
            <path d={d} stroke="#ffab72" strokeWidth="1.6" />
          </g>
        ))}
        {devices.map(([name], i) => (
          <rect
            key={name}
            className="cursor-pointer"
            x={i === 2 ? 150 : 25}
            y={[30, 125, 235][i]}
            width={i === 2 ? 240 : 490}
            height={i === 2 ? 66 : 76}
            fill="transparent"
            onClick={() => setDevice(i)}
          />
        ))}
      </svg>
      <div
        role="group"
        aria-label="Lab equipment"
        className="relative flex justify-between gap-1 border-b border-line"
      >
        {devices.map(([name], i) => (
          <button
            key={name}
            onClick={() => setDevice(i)}
            aria-pressed={i === device}
            className="border-b-2 border-transparent py-3 text-[11px] font-semibold text-neutral-500 hover:text-black aria-pressed:border-accent aria-pressed:text-black sm:text-sm"
          >
            {name}
          </button>
        ))}
      </div>
      <p
        aria-live="polite"
        className="relative mt-4 min-h-16 text-[15px] leading-relaxed text-neutral-700"
      >
        {devices[device][1]}
      </p>
    </div>
  );
}
