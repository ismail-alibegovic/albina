/**
 * Flat, geometric fruit illustrations derived from the shapes and colours on
 * the proposed Albina packaging. Each piece is a standalone SVG so it can be
 * positioned and animated independently. Decorative: always aria-hidden.
 */
import type { SVGProps } from "react";
import type { FlavourKey } from "@/data/products";

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({ "aria-hidden": true as const, focusable: false as const, ...p });

export function OrangeSlice({ rind = "#FFF0CF", flesh = "#FFA51F", ...p }: P & { rind?: string; flesh?: string }) {
  const spokes = Array.from({ length: 10 }, (_, i) => (i * 360) / 10);
  return (
    <svg viewBox="0 0 200 200" {...base(p)}>
      <circle cx="100" cy="100" r="100" fill={rind} />
      <circle cx="100" cy="100" r="86" fill={flesh} />
      {spokes.map((a) => (
        <rect key={a} x="96.5" y="16" width="7" height="84" rx="3.5" fill={rind} transform={`rotate(${a} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="13" fill={rind} />
    </svg>
  );
}

export function OrangeWhole({ skin = "#F2690C", shade = "#E0520A", ...p }: P & { skin?: string; shade?: string }) {
  return (
    <svg viewBox="0 0 200 200" {...base(p)}>
      <circle cx="100" cy="100" r="100" fill={skin} />
      <path d="M100 0a100 100 0 0 0 0 200a70 100 0 0 1 0-200z" fill={shade} />
    </svg>
  );
}

export function Leaf({ color = "#1F6B2E", vein = "#2F8A3C", ...p }: P & { color?: string; vein?: string }) {
  return (
    <svg viewBox="0 0 220 120" {...base(p)}>
      <path d="M6 96C46 20 136-4 214 18c-26 70-104 112-208 78z" fill={color} />
      <path d="M6 96C70 64 140 38 214 18c-26 70-104 112-208 78z" fill={vein} />
    </svg>
  );
}

export function PeachHalf(p: P) {
  return (
    <svg viewBox="0 0 220 200" {...base(p)}>
      <path d="M118 4c60 0 102 44 102 98s-46 98-104 98C52 200 0 160 0 102 0 44 52 4 118 4z" fill="#E2343A" />
      <path d="M104 22c52 0 92 36 92 82s-40 82-92 82C52 186 14 150 14 104s38-82 90-82z" fill="#FFC21F" />
      <path d="M104 40c40 0 72 30 72 66s-32 64-72 64c-40 0-70-28-70-64s30-66 70-66z" fill="#FFAE13" />
      <path d="M100 52c26 10 44 34 40 62-4 26-26 44-48 42-22-2-34-22-30-46 4-28 18-48 38-58z" fill="#A3301C" />
      <path d="M86 74c10-4 22-2 30 6M76 96c14-6 32-4 44 6M74 118c14-4 30-2 42 8M82 138c10 0 20 4 26 10" stroke="#7A1C12" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function PineappleRing(p: P) {
  const n = 12;
  return (
    <svg viewBox="0 0 200 200" {...base(p)}>
      <circle cx="100" cy="100" r="100" fill="#F5B300" />
      <circle cx="100" cy="100" r="90" fill="#FFE15A" />
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d="M95 58 L105 58 L110 20 L90 20 Z" fill="#FFC61A" transform={`rotate(${(i * 360) / n} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="30" fill="#FFC61A" />
      <circle cx="100" cy="100" r="15" fill="#FFE15A" />
    </svg>
  );
}

export function PineappleWhole(p: P) {
  const diamonds: string[] = [];
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 5; c++) {
      const x = 40 + c * 30 + (r % 2 ? 15 : 0);
      const y = 150 + r * 24;
      diamonds.push(`M${x} ${y - 11}L${x + 13} ${y}L${x} ${y + 11}L${x - 13} ${y}Z`);
    }
  return (
    <svg viewBox="0 0 220 320" {...base(p)}>
      <path d="M110 120L60 20L100 100L110 0L120 100L160 20Z" fill="#1F6B2E" />
      <path d="M110 125L20 50L96 112ZM110 125L200 50L124 112Z" fill="#9BC83A" />
      <path d="M110 125L80 40L108 110ZM110 125L140 40L112 110Z" fill="#2F8A3C" />
      <ellipse cx="110" cy="220" rx="90" ry="100" fill="#F2A41A" />
      <clipPath id="pa-body">
        <ellipse cx="110" cy="220" rx="90" ry="100" />
      </clipPath>
      <g clipPath="url(#pa-body)">
        <path d={diamonds.join("")} fill="#D9701A" />
      </g>
    </svg>
  );
}

export function GrapeCluster({ a = "#8E2C8F", b = "#6E2378", c = "#D91E5B", ...p }: P & { a?: string; b?: string; c?: string }) {
  const g: [number, number, string][] = [
    [60, 70, a], [120, 66, c], [178, 74, b],
    [90, 122, b], [150, 124, a],
    [60, 178, c], [120, 180, a], [176, 176, c],
    [92, 232, a], [150, 234, b],
    [120, 286, c],
  ];
  return (
    <svg viewBox="0 0 240 330" {...base(p)}>
      {g.map(([x, y, f], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="40" fill={f} />
          <path d={`M${x - 22} ${y - 12}a26 26 0 0 1 18-18`} stroke="#FFFFFF" strokeOpacity=".4" strokeWidth="7" strokeLinecap="round" fill="none" />
        </g>
      ))}
    </svg>
  );
}

export function GrapeLeaf({ color = "#8CC63F", vein = "#6FAE2A", ...p }: P & { color?: string; vein?: string }) {
  return (
    <svg viewBox="0 0 200 180" {...base(p)}>
      <path
        d="M100 176L84 140 40 156 52 118 6 104 44 84 18 46 66 54 70 8 100 40 130 8 134 54 182 46 156 84 194 104 148 118 160 156 116 140Z"
        fill={color}
      />
      <path d="M100 176V60M100 120L50 80M100 120l50-40" stroke={vein} strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function PearHalf(p: P) {
  return (
    <svg viewBox="0 0 200 280" {...base(p)}>
      <path d="M104 38c4-16 10-28 18-36" stroke="#3B2A12" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M100 36c34 0 40 46 52 80 14 38 48 58 48 100 0 38-40 64-100 64S0 254 0 216c0-42 34-62 48-100 12-34 18-80 52-80z" fill="#8FB41F" />
      <path d="M112 70c22 10 26 40 36 62 12 28 36 48 36 80 0 30-30 50-72 50-30 0-48-12-48-34 30-6 58-34 58-84 0-30-12-54-10-74z" fill="#FFF0CF" />
      <path d="M122 178c-6 10-6 24 0 32 8-10 8-22 0-32zM146 178c6 10 6 24 0 32-8-10-8-22 0-32z" fill="#2A1A0E" />
    </svg>
  );
}

export function MangoCubes(p: P) {
  const cubes = [];
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 4; c++) {
      const x = 30 + c * 38 + r * 6;
      const y = 40 + r * 38 - c * 4;
      cubes.push(
        <g key={`${r}-${c}`}>
          <rect x={x} y={y} width="34" height="34" rx="4" fill={(r + c) % 2 ? "#FFD21F" : "#FFC61A"} />
          <path d={`M${x} ${y + 34}h34v-10l-8 10z`} fill="#F59E0B" />
        </g>,
      );
    }
  return (
    <svg viewBox="0 0 240 240" {...base(p)}>
      <path d="M120 6c70 0 114 50 114 114s-44 114-114 114S6 184 6 120 50 6 120 6z" fill="#E5371F" />
      <path d="M120 20c60 0 100 44 100 100s-40 100-100 100C60 220 20 176 20 120S60 20 120 20z" fill="#F7B21B" />
      {cubes}
    </svg>
  );
}

export function AppleHalf({ skin = "#8CC21C", ...p }: P & { skin?: string }) {
  return (
    <svg viewBox="0 0 220 210" {...base(p)}>
      <path d="M110 30c-4-12-4-22 4-30" stroke="#5A3410" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M110 34C150 14 214 22 218 96c4 70-46 112-108 112S-2 166 2 96C6 22 70 14 110 34z" fill={skin} />
      <path d="M110 48c34-16 90-8 94 50 4 58-40 96-94 96S12 156 16 98c4-58 60-66 94-50z" fill="#FFF0CF" />
      <path d="M96 100c-8 12-8 30 0 40 10-10 10-28 0-40zM126 100c8 12 8 30 0 40-10-10-10-28 0-40z" fill="#5A2A10" />
    </svg>
  );
}

export function Cherries(p: P) {
  return (
    <svg viewBox="0 0 240 240" {...base(p)}>
      <path d="M150 10c-20 40-50 90-80 130M150 10c0 50 10 100 40 140" stroke="#6FAE2A" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="70" cy="170" r="56" fill="#E3122D" />
      <circle cx="186" cy="176" r="50" fill="#C8102E" />
      <path d="M44 150a34 34 0 0 1 22-18M164 158a30 30 0 0 1 20-16" stroke="#FFF0CF" strokeWidth="9" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Blob({ variant = 0, ...p }: P & { variant?: 0 | 1 | 2 }) {
  const d = [
    "M318 38c74 38 104 136 74 222-30 88-120 152-214 134C84 376 10 300 4 206-2 112 66 22 158 6c56-10 108 6 160 32z",
    "M286 22c80 22 124 100 110 186-14 88-82 176-180 186C120 404 26 336 8 240-10 144 46 46 132 14c50-18 104-6 154 8z",
    "M340 92c46 70 40 172-22 238-62 66-168 86-238 40C10 324-10 220 30 136 70 52 160-6 236 6c42 6 80 40 104 86z",
  ][variant];
  return (
    <svg viewBox="0 0 400 400" {...base(p)}>
      <path d={d} fill="currentColor" />
    </svg>
  );
}

export function Bubble({ ring = false, ...p }: P & { ring?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" {...base(p)}>
      {ring ? <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="8" /> : <circle cx="50" cy="50" r="50" fill="currentColor" />}
    </svg>
  );
}

/** Map of illustration sets per flavour (primary, secondary, accent). */
export function FlavourArt({ flavour, piece, ...p }: P & { flavour: FlavourKey; piece: 0 | 1 | 2 }) {
  switch (flavour) {
    case "orange":
      return [<OrangeSlice key="a" {...p} />, <OrangeWhole key="b" {...p} />, <Leaf key="c" color="#0F5A2A" vein="#1F7A36" {...p} />][piece];
    case "peach":
      return [<PeachHalf key="a" {...p} />, <Leaf key="b" color="#3C9A2F" vein="#5BB83A" {...p} />, <Bubble key="c" color="#FFC21F" {...p} />][piece];
    case "pineapple":
      return [<PineappleRing key="a" {...p} />, <PineappleWhole key="b" {...p} />, <Leaf key="c" color="#1F6B2E" vein="#9BC83A" {...p} />][piece];
    case "red-grape":
      return [<GrapeCluster key="a" {...p} />, <GrapeLeaf key="b" {...p} />, <Bubble key="c" color="#D91E5B" {...p} />][piece];
    case "pear":
      return [<PearHalf key="a" {...p} />, <Leaf key="b" color="#0F5A2A" vein="#2F7A36" {...p} />, <Bubble key="c" color="#FFF0CF" {...p} />][piece];
    case "mango":
      return [<MangoCubes key="a" {...p} />, <Leaf key="b" color="#0F4A3A" vein="#1F6A52" {...p} />, <Bubble key="c" color="#E5371F" {...p} />][piece];
    case "apple":
      return [<AppleHalf key="a" {...p} />, <Leaf key="b" color="#1F6B2E" vein="#2F8A3C" {...p} />, <Bubble key="c" color="#FFF0CF" {...p} />][piece];
    case "sour-cherry-apple":
      return [<Cherries key="a" {...p} />, <AppleHalf key="b" skin="#E3122D" {...p} />, <Leaf key="c" color="#3C9A2F" vein="#6FC23A" {...p} />][piece];
    case "bitter-soda":
    default:
      return [<Bubble key="a" color="#FFF0CF" {...p} />, <Bubble key="b" color="#C9CCD2" {...p} />, <Bubble key="c" ring color="#C9CCD2" {...p} />][piece];
  }
}
