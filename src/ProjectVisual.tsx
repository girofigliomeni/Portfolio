import { useState } from "react";
import {
  ArrowDown,
  Check,
  FileCode2,
  Lock,
  Network,
  RotateCcw,
  Wifi,
} from "lucide-react";

const attempts = Array.from({ length: 6 });
const nodes = ["main.tsx", "App.tsx", "ProjectVisual.tsx"];

function ImportDemo() {
  const [missing, toggle] = useState(false);
  return (
    <>
      <div className="grid justify-items-center py-5 font-mono text-sm">
        {nodes.map((file, i) => (
          <div key={file} className="flex flex-col items-center">
            {i !== 0 && (
              <ArrowDown
                className={
                  i === 2 && missing ? "text-orange-400" : "text-neutral-500"
                }
                size={27}
              />
            )}
            <div
              className={`flex w-56 items-center gap-3 rounded-lg border px-4 py-3 ${missing && i > 0 ? "border-orange-400 bg-orange-400/10" : "border-white/20 bg-[#292b30]"}`}
            >
              <FileCode2 size={18} className="text-orange-400" />
              <span className={i === 2 && missing ? "line-through" : ""}>
                {file}
              </span>
            </div>
          </div>
        ))}
      </div>
      <p role="status">
        {missing
          ? "App.tsx has an unresolved import. main.tsx depends on it indirectly."
          : "This page imports the diagram through App.tsx. Try removing the file."}
      </p>
      <button onClick={() => toggle(!missing)}>
        {missing ? "Restore File" : "Remove ProjectVisual.tsx"}
      </button>
    </>
  );
}

function NetworkDemo() {
  const [admin, setAdmin] = useState(false);
  return (
    <>
      <div className="flex items-center justify-center gap-2 py-9 font-mono text-xs sm:gap-5">
        {[
          { Icon: Wifi, text: "Laptop" },
          { Icon: Network, text: admin ? "VLAN 60" : "VLAN 100" },
          { Icon: admin ? Check : Lock, text: admin ? "Switch" : "Firewall" },
        ].map(({ Icon, text }, i) => (
          <div key={i} className="contents">
            {i > 0 && (
              <span
                className={`h-px w-5 sm:w-10 ${admin ? "bg-emerald-300" : "bg-orange-400"}`}
              />
            )}
            <div className="grid justify-items-center gap-3">
              <span
                className={`grid size-14 place-items-center rounded-2xl border border-white/20 bg-white/5 sm:size-16 ${admin ? "text-emerald-300" : "text-orange-400"}`}
              >
                <Icon size={26} />
              </span>
              {text}
            </div>
          </div>
        ))}
      </div>
      <p role="status">
        {admin
          ? "Management Wi-Fi → HP 2920. I could reach the switch with the management cable unplugged."
          : "Regular Wi-Fi → FortiGate. My laptop got a lease, but the firewall’s admin interface was out of reach."}
      </p>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setAdmin(false)} aria-pressed={!admin}>
          Regular Wi-Fi
        </button>
        <button onClick={() => setAdmin(true)} aria-pressed={admin}>
          Management
        </button>
      </div>
    </>
  );
}

function PaymentDemo() {
  const [count, setCount] = useState(4);
  const flagged = count >= 5;
  return (
    <>
      <div className="mt-5 flex items-baseline justify-between font-mono text-sm">
        <span>{count} attempts / 5 min</span>
        <span className={flagged ? "text-orange-400" : "text-emerald-300"}>
          {flagged ? "Flagged" : "Below limit"}
        </span>
      </div>
      <div className="my-5 flex h-36 items-end gap-3 border-b border-white/20">
        {attempts.map((_, i) => (
          <div
            key={i}
            className={`flex flex-1 items-end justify-center rounded-t-md pb-2 font-mono text-xs transition-all ${i >= count ? "bg-white/5 text-neutral-400" : i >= 4 ? "bg-orange-400 text-black" : "bg-emerald-300 text-black"}`}
            style={{ height: i < count ? `${(i + 1) * 16}%` : "19%" }}
          >
            {i + 1}
          </div>
        ))}
      </div>
      <p role="status">
        {flagged
          ? "Five or more completed or failed attempts in 300 seconds trigger my velocity rule."
          : "The next attempt is a failed payment. Does it count toward the limit?"}
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          disabled={count === attempts.length}
          onClick={() => setCount(count + 1)}
        >
          Add Failed Attempt
        </button>
        <button onClick={() => setCount(4)}>
          <RotateCcw size={14} />
          Reset
        </button>
      </div>
    </>
  );
}

export default function ProjectVisual({ id }: { id: string }) {
  const network = id === "network-lab",
    payment = id === "payment-risk";
  return (
    <div className="demo flex min-w-0 flex-col justify-between gap-4 rounded-2xl bg-[#17181b] p-5 text-white sm:p-7">
      <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-xs text-neutral-300">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-accent" />
          {network
            ? "Lab results"
            : payment
              ? "Velocity rule"
              : "Portfolio imports"}
        </span>
        <span>{network ? "Replay" : "Simulation"}</span>
      </div>
      {network ? <NetworkDemo /> : payment ? <PaymentDemo /> : <ImportDemo />}
    </div>
  );
}
