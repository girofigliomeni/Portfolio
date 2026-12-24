import {
  BrickWall,
  Cable,
  Wifi,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

export default function Artwork({ id }: { id: string }) {
  return (
    <div className={"art " + id} aria-hidden="true">
      <svg
        viewBox="0 0 400 224"
        className="w-full transition-transform duration-500 group-hover:scale-105"
      >
        {id === "what-breaks" ? (
          <>
            <g stroke="#9884ff" fill="none" strokeWidth="1.6">
              <path d="M-20 45H55Q95 45 95 79T145 113H252C320 113 260 62 341 62H420M-10 186H58C134 186 66 113 145 113M252 113C315 113 256 187 345 187H420" />
            </g>
            {[
              [4, 26, "api.ts"],
              [18, 167, "App.tsx"],
              [278, 43, "auth.ts"],
              [279, 168, "utils.ts"],
              [135, 90, "index.ts"],
            ].map(([x, y, file], i) => (
              <g key={file} transform={`translate(${x} ${y})`}>
                <rect
                  width={i === 4 ? 130 : 103}
                  height={i === 4 ? 46 : 38}
                  rx="8"
                  stroke={i === 4 ? "#cbbaff" : "#656182"}
                  fill={i === 4 ? "#714ae2" : "#242337"}
                />
                <rect
                  x="12"
                  y={i === 4 ? 14 : 10}
                  width="18"
                  height="18"
                  rx="3"
                  fill="#3c8cf0"
                />
                <text x="16" y={i === 4 ? 27 : 23} fill="white" fontSize="10">
                  TS
                </text>
                <text
                  x="39"
                  y={i === 4 ? 28 : 24}
                  fill="white"
                  fontSize={i === 4 ? 16 : 12}
                >
                  {file}
                </text>
              </g>
            ))}
          </>
        ) : id === "network-lab" ? (
          <>
            <path
              d="M200 66V101M77 152V131Q77 114 94 114H306Q323 114 323 131V152M200 114V158"
              fill="none"
              stroke="#5497e2"
              strokeWidth="2"
            />
            {[
              [200, 55],
              [77, 166],
              [200, 166],
              [323, 166],
            ].map(([x, y], i) => {
              const Icon = [BrickWall, Wifi, Cable, Wifi][i];
              return (
                <g key={i} transform={`translate(${x - 30} ${y - 30})`}>
                  <rect width="60" height="62" rx="14" fill="#87aad4" />
                  <rect
                    width="60"
                    height="58"
                    rx="14"
                    fill={i ? "white" : "#196dda"}
                  />
                  <Icon
                    x="15"
                    y="14"
                    width="30"
                    height="30"
                    color={i ? "#196dda" : "white"}
                    strokeWidth="1.6"
                  />
                </g>
              );
            })}
            <circle cx="200" cy="114" r="5" fill="#1464c7" />
          </>
        ) : (
          <>
            <rect
              x="62"
              y="29"
              width="276"
              height="166"
              rx="14"
              fill="#102d2c"
              stroke="#37605b"
            />
            <text x="83" y="60" fill="#dffdf3" fontSize="13">
              Transaction Activity
            </text>
            <ShieldCheck x="290" y="43" color="#65edba" />
            {[86, 116, 146, 176].map((y) => (
              <path key={y} d={`M83 ${y}h233`} stroke="#28514a" />
            ))}
            {[18, 32, 24, 48, 40, 60, 29, 66, 88, 55, 39, 54, 73, 42, 30].map(
              (h, i) => (
                <rect
                  key={i}
                  x={83 + i * 15.8}
                  y={175 - h}
                  width="10"
                  height={h}
                  rx="2"
                  fill={i === 8 ? "#ff7549" : "#56dbac"}
                />
              ),
            )}
          </>
        )}
      </svg>
      <span className="absolute top-3 right-3 rounded-full bg-white p-2 text-black">
        <ArrowUpRight size={16} />
      </span>
    </div>
  );
}
