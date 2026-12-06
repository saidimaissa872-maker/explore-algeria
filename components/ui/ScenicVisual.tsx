import type { ReactElement } from "react";
import { hashString, seededRandom } from "@/lib/utils";
import type { VisualVariant } from "@/types";

type Palette = {
  skyTop: string;
  skyBottom: string;
  sun: string;
  layers: [string, string, string, string];
};

const palettes: Record<VisualVariant, Palette> = {
  sea: {
    skyTop: "#FCE6C4",
    skyBottom: "#F0B077",
    sun: "#F8D488",
    layers: ["#4C9A90", "#2E7D74", "#1B554F", "#123D32"]
  },
  coast: {
    skyTop: "#CDE6E4",
    skyBottom: "#F4E2C6",
    sun: "#F1C777",
    layers: ["#4C9188", "#2E7D74", "#1C554E", "#0D2E27"]
  },
  mountain: {
    skyTop: "#DCE8E6",
    skyBottom: "#F4EADB",
    sun: "#E9C77E",
    layers: ["#7AA494", "#4F8474", "#2E6252", "#123D32"]
  },
  desert: {
    skyTop: "#FCE3B8",
    skyBottom: "#F0B36B",
    sun: "#F8D77F",
    layers: ["#E7C07A", "#D2A45A", "#B07F3E", "#7E5528"]
  },
  city: {
    skyTop: "#E3EAE5",
    skyBottom: "#F4E7D2",
    sun: "#E7C27B",
    layers: ["#93A79C", "#64796E", "#35544A", "#123D32"]
  },
  heritage: {
    skyTop: "#F4E3C4",
    skyBottom: "#E9C99A",
    sun: "#DEAF64",
    layers: ["#D4B079", "#B4864B", "#865F32", "#4E3720"]
  },
  nature: {
    skyTop: "#DDEBE0",
    skyBottom: "#F1EADB",
    sun: "#E3C37E",
    layers: ["#8FB99A", "#5E9274", "#3B6B52", "#123D32"]
  }
};

export type ScenicVisualProps = {
  variant: VisualVariant;
  seed: string;
  className?: string;
  label?: string;
  instance?: string;
};

export default function ScenicVisual({
  variant,
  seed,
  className,
  label,
  instance = "0"
}: ScenicVisualProps) {
  const palette = palettes[variant] ?? palettes.city;
  const base = hashString(`${variant}-${seed}-${instance}`);
  const rand = seededRandom(base + 17);
  const uid = `${variant}${base}`.replace(/[^a-zA-Z0-9]/g, "");

  const sunX = 220 + rand() * 760;
  const sunY = 120 + rand() * 90;
  const sunR = 46 + rand() * 26;

  return (
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.skyTop} />
          <stop offset="100%" stopColor={palette.skyBottom} />
        </linearGradient>
        <linearGradient id={`ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.layers[1]} />
          <stop offset="100%" stopColor={palette.layers[3]} />
        </linearGradient>
        <radialGradient id={`sunGlow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.sun} stopOpacity="0.9" />
          <stop offset="60%" stopColor={palette.sun} stopOpacity="0.18" />
          <stop offset="100%" stopColor={palette.sun} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`shade-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="55%" stopColor="#081F1A" stopOpacity="0" />
          <stop offset="100%" stopColor="#081F1A" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      <rect width="1200" height="700" fill={`url(#sky-${uid})`} />
      <circle cx={sunX} cy={sunY} r={sunR * 3.4} fill={`url(#sunGlow-${uid})`} />
      <circle cx={sunX} cy={sunY} r={sunR} fill={palette.sun} opacity="0.95" />

      {renderScene(variant, palette, uid, rand)}

      <rect width="1200" height="700" fill={`url(#shade-${uid})`} />
    </svg>
  );
}

function renderScene(
  variant: VisualVariant,
  palette: Palette,
  uid: string,
  rand: () => number
) {
  switch (variant) {
    case "desert":
      return <DesertScene palette={palette} rand={rand} />;
    case "mountain":
      return <MountainScene palette={palette} rand={rand} />;
    case "sea":
      return <SeaScene palette={palette} rand={rand} />;
    case "coast":
      return <CoastScene palette={palette} rand={rand} uid={uid} />;
    case "city":
      return <CityScene palette={palette} rand={rand} />;
    case "heritage":
      return <HeritageScene palette={palette} rand={rand} />;
    case "nature":
      return <NatureScene palette={palette} rand={rand} />;
    default:
      return null;
  }
}

function DesertScene({ palette, rand }: { palette: Palette; rand: () => number }) {
  const dunes = [0, 1, 2, 3].map((index) => {
    const y = 340 + index * 82 + rand() * 24;
    const a = 150 + rand() * 220;
    return (
      <path
        key={index}
        d={`M0 ${y} C ${300 + a} ${y - 90 - rand() * 60}, ${
          760 + a
        } ${y + 70}, 1200 ${y - 30 + rand() * 40} L1200 700 L0 700 Z`}
        fill={palette.layers[index]}
        opacity={0.96}
      />
    );
  });
  return (
    <g>
      {dunes}
      <g opacity="0.35" fill={palette.layers[3]}>
        <path d="M880 470 q18 -70 26 0 q-13 16 -26 0Z" />
        <path d="M900 470 q14 -54 22 0 q-11 12 -22 0Z" />
        <path d="M915 470 q10 -40 18 0 q-9 10 -18 0Z" />
      </g>
    </g>
  );
}

function MountainScene({ palette, rand }: { palette: Palette; rand: () => number }) {
  const layers = [0, 1, 2, 3].map((index) => {
    const baseY = 380 + index * 70;
    const points: string[] = [`0,700`, `0,${baseY}`];
    for (let x = 0; x <= 1200; x += 150) {
      const peak = baseY - 90 - rand() * 150 + index * 18;
      points.push(`${x + 75},${Math.max(200, peak)}`);
      points.push(`${x + 150},${baseY + rand() * 20}`);
    }
    points.push(`1200,700`);
    return (
      <polygon
        key={index}
        points={points.join(" ")}
        fill={palette.layers[index]}
        opacity={0.97}
      />
    );
  });
  return <g>{layers}</g>;
}

function SeaScene({ palette, rand }: { palette: Palette; rand: () => number }) {
  const waves: ReactElement[] = [];
  for (let i = 0; i < 8; i += 1) {
    const y = 380 + i * 38;
    waves.push(
      <path
        key={i}
        d={`M0 ${y} Q 100 ${y - 10 - rand() * 8}, 200 ${y} T 400 ${y} T 600 ${y} T 800 ${y} T 1000 ${y} T 1200 ${y}`}
        stroke="#FFFFFF"
        strokeOpacity={0.12 + i * 0.015}
        strokeWidth={2 + rand() * 2}
        fill="none"
      />
    );
  }
  return (
    <g>
      <rect y="360" width="1200" height="340" fill={palette.layers[1]} />
      <rect y="470" width="1200" height="230" fill={palette.layers[2]} opacity="0.8" />
      <rect y="580" width="1200" height="120" fill={palette.layers[3]} opacity="0.85" />
      {waves}
      <path
        d="M0 350 C 220 300, 360 360, 520 340 C 700 318, 820 360, 980 342 C 1080 330, 1140 344, 1200 338 L1200 700 L0 700 Z"
        fill={palette.layers[0]}
        opacity="0.55"
      />
    </g>
  );
}

function CoastScene({
  palette,
  rand,
  uid
}: {
  palette: Palette;
  rand: () => number;
  uid: string;
}) {
  return (
    <g>
      <rect y="400" width="1200" height="300" fill={`url(#ground-${uid})`} />
      <path
        d={`M0 520 C 260 ${470 + rand() * 20}, 520 ${560 - rand() * 30}, 780 ${
          520 + rand() * 20
        } C 980 492, 1100 540, 1200 510 L1200 700 L0 700 Z`}
        fill={palette.layers[3]}
        opacity="0.9"
      />
      <path
        d={`M0 470 C 240 430, 460 500, 700 470 C 900 444, 1060 486, 1200 460 L1200 560 C 1040 590, 900 540, 700 570 C 460 606, 240 536, 0 576 Z`}
        fill={palette.layers[2]}
        opacity="0.75"
      />
      <path
        d="M940 400 l40 0 l18 -70 l16 0 l22 70 l34 0 l-6 30 l-118 0 Z"
        fill={palette.layers[3]}
        opacity="0.5"
      />
    </g>
  );
}

function CityScene({ palette, rand }: { palette: Palette; rand: () => number }) {
  const buildings: ReactElement[] = [];
  let x = 40;
  let index = 0;
  while (x < 1180) {
    const width = 42 + rand() * 70;
    const height = 120 + rand() * 230;
    const top = 520 - height;
    buildings.push(
      <g key={index}>
        <rect x={x} y={top} width={width} height={height} fill={palette.layers[3]} opacity={0.92} />
        {Array.from({ length: Math.floor(height / 46) }).map((_, row) =>
          Array.from({ length: Math.max(1, Math.floor(width / 26)) }).map((__, col) => (
            <rect
              key={`${row}-${col}`}
              x={x + 10 + col * 24}
              y={top + 16 + row * 38}
              width="8"
              height="12"
              fill={palette.sun}
              opacity={rand() > 0.45 ? 0.75 : 0.15}
            />
          ))
        )}
      </g>
    );
    x += width + 16;
    index += 1;
  }
  return (
    <g>
      <rect y="520" width="1200" height="180" fill={palette.layers[3]} />
      <g opacity="0.55">
        {buildings.map((b, i) => (
          <g key={i} transform={`translate(0 ${i % 3 === 0 ? 26 : 0})`}>
            {b}
          </g>
        ))}
      </g>
      <path d="M560 300 q0 -130 90 -130 q90 0 90 130 Z" fill={palette.layers[3]} opacity="0.85" />
      <rect x="638" y="150" width="14" height="60" fill={palette.layers[3]} opacity="0.85" />
    </g>
  );
}

function HeritageScene({ palette, rand }: { palette: Palette; rand: () => number }) {
  const columns = Array.from({ length: 6 }).map((_, i) => (
    <rect
      key={i}
      x={230 + i * 130}
      y={330 + rand() * 20}
      width="34"
      height="240"
      fill={palette.layers[3]}
      opacity="0.9"
    />
  ));
  return (
    <g>
      <rect y="540" width="1200" height="160" fill={palette.layers[3]} opacity="0.95" />
      <rect x="180" y="300" width="820" height="34" fill={palette.layers[2]} opacity="0.95" />
      <g>{columns}</g>
      <path
        d="M520 320 q80 -150 160 0 Z"
        fill={palette.layers[2]}
        opacity="0.9"
      />
      <rect x="596" y="170" width="14" height="60" fill={palette.layers[2]} opacity="0.9" />
      <path
        d="M180 300 q0 -60 40 -60 q40 0 40 60 Z M920 300 q0 -60 40 -60 q40 0 40 60 Z"
        fill={palette.layers[3]}
        opacity="0.85"
      />
      <g opacity="0.5" fill={palette.layers[2]}>
        <rect x="470" y="360" width="260" height="18" />
        <rect x="470" y="410" width="260" height="18" />
      </g>
    </g>
  );
}

function NatureScene({ palette, rand }: { palette: Palette; rand: () => number }) {
  const hills = [0, 1, 2].map((index) => {
    const y = 420 + index * 70;
    return (
      <path
        key={index}
        d={`M0 ${y} C 200 ${y - 80 - rand() * 50}, 420 ${y + 50}, 640 ${y - 20} C 860 ${y - 90}, 1040 ${y + 40}, 1200 ${y - 10} L1200 700 L0 700 Z`}
        fill={palette.layers[index]}
        opacity={0.95}
      />
    );
  });
  const trees = Array.from({ length: 9 }).map((_, i) => {
    const tx = 90 + i * 130 + rand() * 40;
    const ty = 520 + rand() * 70;
    const scale = 0.7 + rand() * 0.6;
    return (
      <g key={i} transform={`translate(${tx} ${ty}) scale(${scale})`} opacity="0.85">
        <rect x="-5" y="0" width="10" height="40" fill={palette.layers[3]} />
        <polygon points="0,-80 34,10 -34,10" fill={palette.layers[3]} />
        <polygon points="0,-50 28,28 -28,28" fill={palette.layers[3]} opacity="0.85" />
      </g>
    );
  });
  return (
    <g>
      {hills}
      {trees}
    </g>
  );
}
