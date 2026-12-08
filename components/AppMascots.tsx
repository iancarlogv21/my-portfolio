// components/AppMascots.tsx
// Each app's own logo, animated the way it moves in the app itself.
// Drawn as inline SVG; motion is CSS only (see globals.css) and stops for reduced motion.
"use client";

import type { ProjectItem } from "@/data/projects";
import { PawiMascot } from "./DeviceShowcase";

/** Api's bee: bobs and flaps its wings (from the Api app). */
function ApiBee({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`bee-hover ${className}`}>
      <g className="bee-wings">
        <ellipse cx="30" cy="20" rx="9" ry="13" transform="rotate(-20 30 20)" fill="#e8f4ff" stroke="#3b2a14" strokeWidth="2" opacity="0.95" />
        <ellipse cx="41" cy="21" rx="8" ry="11" transform="rotate(18 41 21)" fill="#e8f4ff" stroke="#3b2a14" strokeWidth="2" opacity="0.95" />
      </g>
      <defs>
        <clipPath id="mascot-bee-body">
          <ellipse cx="36" cy="38" rx="18" ry="14" />
        </clipPath>
      </defs>
      <path d="M53 38 61 35 59 41z" fill="#3b2a14" />
      <ellipse cx="36" cy="38" rx="18" ry="14" fill="#f5b301" />
      <g clipPath="url(#mascot-bee-body)" fill="#3b2a14">
        <rect x="31" y="20" width="5" height="36" />
        <rect x="41" y="20" width="5" height="36" />
      </g>
      <ellipse cx="36" cy="38" rx="18" ry="14" fill="none" stroke="#3b2a14" strokeWidth="2.5" />
      <path d="M13 26q-3-8-8-9M19 25q1-8 5-11" fill="none" stroke="#3b2a14" strokeWidth="2" strokeLinecap="round" />
      <circle cx="5" cy="17" r="2" fill="#3b2a14" />
      <circle cx="24" cy="14" r="2" fill="#3b2a14" />
      <circle cx="17" cy="36" r="10" fill="#3b2a14" />
      <circle cx="13.5" cy="34" r="3" fill="#fff" />
      <circle cx="13" cy="34.5" r="1.5" fill="#3b2a14" />
      <path d="M11 40q3 3 7 1" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="21.5" cy="39" r="2" fill="#f59eb4" opacity="0.8" />
    </svg>
  );
}

/* Tali the beagle, happy state (from the Tali app): bobs, wiggles its ears, blinks, pants. */
const T = {
  charcoal: "#2E2724",
  earDark: "#8E5530",
  tanDeep: "#B8743F",
  white: "#FFF9F1",
  muzzleShade: "#F1E4D3",
  nose: "#231D1B",
  tongue: "#EF7F86",
  tongueDeep: "#D9616B",
  blush: "#F29A8E",
  leaf: "#4E9A5B",
  leafDeep: "#3B7D47",
};
const HEAD =
  "M120 56 C 152 56, 172 78, 172 108 C 172 122, 168 132, 162 142 C 160 168, 142 184, 120 184 C 98 184, 80 168, 78 142 C 72 132, 68 122, 68 108 C 68 78, 88 56, 120 56 Z";
const EAR_L = "M84 72 C 58 74, 42 112, 46 152 C 48 174, 66 182, 76 168 C 86 150, 90 120, 92 92 C 93 80, 90 72, 84 72 Z";
const EAR_L_INNER = "M80 86 C 64 92, 56 120, 58 148 C 60 160, 68 164, 72 156 C 78 140, 82 116, 84 96 Z";
/** Mirror an absolute-coordinate path across x = 120. */
function mirror(d: string) {
  let isX = true;
  return d.replace(/-?\d+(\.\d+)?|[A-Za-z]/g, (tok) => {
    if (/[A-Za-z]/.test(tok)) {
      isX = true;
      return tok;
    }
    const out = isX ? String(240 - Number(tok)) : tok;
    isX = !isX;
    return out;
  });
}
const R = 110;
const CIRC = 2 * Math.PI * R;

function TaliBeagle({ className = "" }: { className?: string }) {
  const stroke = { stroke: T.charcoal, strokeWidth: 2.8, fill: "none", strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 240 240" aria-hidden="true" className={`overflow-visible ${className}`}>
      <defs>
        <radialGradient id="mascot-tali-face" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#E5AC78" />
          <stop offset="100%" stopColor="#D99B66" />
        </radialGradient>
        <clipPath id="mascot-tali-head">
          <path d={HEAD} />
        </clipPath>
      </defs>
      {/* Focus ring, as on the app icon */}
      <circle cx="120" cy="120" r={R} fill="none" stroke="#F1E6D8" strokeWidth="9" />
      <circle
        className="tali-ring"
        cx="120"
        cy="120"
        r={R}
        fill="none"
        stroke="#E05A47"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={CIRC}
        transform="rotate(-90 120 120)"
      />
      <g className="tali-bob" style={{ transformOrigin: "120px 140px" }}>
        <g className="tali-ear-l" style={{ transformOrigin: "82px 80px" }}>
          <path d={EAR_L} fill={T.earDark} />
          <path d={EAR_L_INNER} fill={T.tanDeep} opacity="0.55" />
        </g>
        <g className="tali-ear-r" style={{ transformOrigin: "158px 80px" }}>
          <path d={mirror(EAR_L)} fill={T.earDark} />
          <path d={mirror(EAR_L_INNER)} fill={T.tanDeep} opacity="0.55" />
        </g>
        <path d={HEAD} fill="url(#mascot-tali-face)" />
        <g clipPath="url(#mascot-tali-head)">
          <path d="M60 104 C 58 60, 182 60, 180 104 C 168 88, 146 80, 128 88 L 120 96 L 112 88 C 94 80, 72 88, 60 104 Z" fill={T.charcoal} />
          <path d="M115 62 C 117 56, 123 56, 125 62 L 131 122 C 128 126, 112 126, 109 122 Z" fill={T.white} />
          <ellipse cx="120" cy="150" rx="38" ry="31" fill={T.white} />
          <ellipse cx="120" cy="166" rx="30" ry="14" fill={T.muzzleShade} opacity="0.7" />
        </g>
        <g opacity={0.45}>
          <ellipse cx="80" cy="140" rx="9" ry="5.5" fill={T.blush} />
          <ellipse cx="160" cy="140" rx="9" ry="5.5" fill={T.blush} />
        </g>
        <g className="tali-blink" style={{ transformOrigin: "120px 113px" }}>
          <ellipse cx="97" cy="113" rx="6.5" ry="7.5" fill={T.charcoal} />
          <ellipse cx="143" cy="113" rx="6.5" ry="7.5" fill={T.charcoal} />
          <circle cx="99.5" cy="110" r="2.4" fill="#fff" />
          <circle cx="145.5" cy="110" r="2.4" fill="#fff" />
        </g>
        <path d="M106 136 C 106 127, 134 127, 134 136 C 134 144, 125 149, 120 149 C 115 149, 106 144, 106 136 Z" fill={T.nose} />
        <ellipse cx="114" cy="133" rx="4" ry="2.2" fill="#fff" opacity="0.35" />
        <path d="M120 149 L 120 156" {...stroke} />
        <path d="M120 156 C 114 166, 103 165, 100 157" {...stroke} />
        <path d="M120 156 C 126 166, 137 165, 140 157" {...stroke} />
        <g className="tali-tongue" style={{ transformOrigin: "120px 160px" }}>
          <path d="M111 160 C 111 179, 129 179, 129 160 C 124 163, 116 163, 111 160 Z" fill={T.tongue} />
          <path d="M120 163 L 120 172" stroke={T.tongueDeep} strokeWidth="1.8" strokeLinecap="round" />
        </g>
        <g transform="translate(120 58)">
          <path d="M0 0 C 0 -8, 3 -14, 8 -18" stroke={T.leafDeep} strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path
            d="M0 2 L -5 -4 L -14 -2 L -8 4 L -12 11 L -3 8 L 0 14 L 3 8 L 12 11 L 8 4 L 14 -2 L 5 -4 Z"
            fill={T.leaf}
            stroke={T.leafDeep}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}

/** Afterglow's snowflake: turns slowly while its glow breathes. */
function AfterglowFlake({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="mascot-glow">
          <stop offset="0" stopColor="#efaa94" stopOpacity=".7" />
          <stop offset="1" stopColor="#efaa94" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="glow-breathe" cx="256" cy="256" r="230" fill="url(#mascot-glow)" />
      <g className="flake-turn">
        <path
          d="M256 256L256.0 76.0M256.0 150.0L319.6 113.6M256.0 150.0L192.4 113.6M256 256L411.9 166.0M347.8 203.0L411.2 239.9M347.8 203.0L347.6 129.7M256 256L411.9 346.0M347.8 309.0L347.6 382.3M347.8 309.0L411.2 272.1M256 256L256.0 436.0M256.0 362.0L192.4 398.4M256.0 362.0L319.6 398.4M256 256L100.1 346.0M164.2 309.0L100.8 272.1M164.2 309.0L164.4 382.3M256 256L100.1 166.0M164.2 203.0L164.4 129.7M164.2 203.0L100.8 239.9"
          fill="none"
          stroke="#fff"
          strokeWidth="30"
          strokeLinecap="round"
        />
      </g>
      <circle cx="256" cy="256" r="30" fill="#efaa94" />
    </svg>
  );
}

/**
 * The app's icon tile with its mascot moving inside.
 * Apps without an animated mascot get their still icon, which floats gently.
 */
export default function AnimatedAppIcon({ project, className = "" }: { project: ProjectItem; className?: string }) {
  const tile = `relative flex shrink-0 items-center justify-center overflow-hidden ring-1 ring-black/5 ${className}`;
  switch (project.id) {
    case "api":
      return (
        <span className={`${tile} bg-[#fff7e0]`}>
          <svg viewBox="0 0 512 512" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <polygon points="146,63.5 366,63.5 476,256 366,448.5 146,448.5 36,256" fill="#f5b301" opacity="0.35" />
          </svg>
          <ApiBee className="relative h-[80%] w-[80%]" />
        </span>
      );
    case "tali":
      return (
        <span className={`${tile} bg-[#FBF6EF]`}>
          <TaliBeagle className="h-[86%] w-[86%]" />
        </span>
      );
    case "pawi":
      return (
        <span className={`${tile} bg-white`}>
          <PawiMascot className="h-[82%] w-[82%]" />
        </span>
      );
    case "afterglow":
      return (
        <span className={`${tile} bg-[#0d0d0f]`}>
          <AfterglowFlake className="h-full w-full" />
        </span>
      );
    case "terra":
      return (
        <span className={`${tile} bg-[#050b1a]`}>
          {/* The Earth turns slowly */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.icon} alt="" width={96} height={96} className="earth-turn h-full w-full" />
        </span>
      );
    default:
      return project.icon ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.icon} alt="" width={96} height={96} className={`tech-float shrink-0 ring-1 ring-black/5 ${className}`} />
      ) : (
        <span
          aria-hidden="true"
          className={`tech-float flex shrink-0 items-center justify-center bg-zinc-900 font-mono text-2xl text-white dark:bg-zinc-100 dark:text-zinc-900 ${className}`}
        >
          {project.title.charAt(0)}
        </span>
      );
  }
}
