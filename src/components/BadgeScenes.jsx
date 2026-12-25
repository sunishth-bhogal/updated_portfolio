// BadgeScenes.jsx
// Two little animated scenes for the back of the hanging badge.
import React from "react";
import { useReducedMotion } from "framer-motion";

// Overhead press: the bar's height drives both arms, so elbows bend naturally.
const BAR_LOW = 74;
const BAR_HIGH = 41;
const SHOULDER = { x: 73, y: 88 };
const HAND_X = 62;
const BONE = 24.5; // upper arm and forearm length

function armPath(barY) {
  const dx = HAND_X - SHOULDER.x;
  const dy = barY - SHOULDER.y;
  const reach = Math.hypot(dx, dy);
  const out = Math.sqrt(Math.max(0, BONE * BONE - (reach / 2) ** 2));
  const ex = SHOULDER.x + dx / 2 + (dy / reach) * out;
  const ey = SHOULDER.y + dy / 2 - (dx / reach) * out;
  const side = (m) => `M${m(SHOULDER.x)} ${SHOULDER.y}L${m(ex)} ${ey}L${m(HAND_X)} ${barY}`;
  return side((x) => x) + side((x) => 168 - x);
}

// 2.6s rep: pause at the bottom, drive up, hold, lower under control.
function barHeight(ms) {
  const t = (ms % 2600) / 2600;
  const ease = (x) => x * x * (3 - 2 * x);
  let up = 0;
  if (t > 0.15 && t < 0.42) up = ease((t - 0.15) / 0.27);
  else if (t >= 0.42 && t < 0.58) up = 1;
  else if (t >= 0.58) up = 1 - ease((t - 0.58) / 0.42);
  return BAR_LOW - (BAR_LOW - BAR_HIGH) * up;
}

function Hiking() {
  return (
    <svg viewBox="0 0 168 176" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="bsSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF9E6B" />
          <stop offset=".62" stopColor="#FFE0B0" />
        </linearGradient>
      </defs>
      <rect width="168" height="140" fill="url(#bsSky)" />
      <circle cx="122" cy="44" r="17" fill="#FFF6DF" />
      <g className="bs-cloud" fill="#fff" opacity=".75">
        <rect x="18" y="30" width="38" height="8" rx="4" />
        <rect x="28" y="24" width="20" height="10" rx="5" />
      </g>
      <path d="M-6 118 34 62 62 96 100 46 176 122V150H-6Z" fill="#8DBFA6" />
      <path d="M100 46 88 62l8 6 6-5 7 7 7-6Z" fill="#fff" opacity=".9" />
      <path d="M34 62 25 75l7 4 5-4 6 4 1-4Z" fill="#fff" opacity=".9" />
      <path d="M-6 132 48 90 92 126 134 94 176 128V150H-6Z" fill="#3B7F60" />
      <path d="M-6 136Q60 118 176 128V180H-6Z" fill="#142923" />

      {/* hiker, walking right */}
      <g className="bs-hiker" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path className="bs-leg bs-leg-b" d="M80 105 78 115 74 126 79 126" stroke="#0A1433" strokeWidth="5" />
        <path className="bs-leg bs-leg-a" d="M80 105 83 115 80 126 85 126" stroke="#14214D" strokeWidth="5" />
        <rect x="65" y="82" width="13" height="19" rx="5" fill="#FF6B3D" />
        <path d="M81 84 80 104" stroke="#F6F4EF" strokeWidth="10" />
        <circle cx="84" cy="70" r="6.5" fill="#B9764F" />
        <path d="M77 69a7 7 0 0 1 13-3l4 1H78Z" fill="#14214D" stroke="#14214D" strokeWidth="1.5" />
        <g className="bs-arm">
          <path d="M82 86 87 95 95 93" stroke="#B9764F" strokeWidth="4.5" />
          <path d="M96 88 100 127" stroke="#0A1433" strokeWidth="2.2" />
        </g>
      </g>
    </svg>
  );
}

function Lifting({ playing }) {
  const bar = React.useRef(null);
  const arms = React.useRef(null);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    if (!playing || reduce) return undefined;
    let raf;
    let start;
    const step = (now) => {
      if (start === undefined) start = now;
      const y = barHeight(now - start);
      if (bar.current) bar.current.setAttribute("transform", `translate(0 ${y - BAR_LOW})`);
      if (arms.current) arms.current.setAttribute("d", armPath(y));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, reduce]);

  const plates = (x, dir) => (
    <>
      <rect x={x} y="55" width="8" height="38" rx="3" fill="#FF6B3D" />
      <rect x={x + dir * 9} y="61" width="7" height="26" rx="3" fill="#FFC24B" />
    </>
  );
  return (
    <svg viewBox="0 0 168 176" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="bsGym" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4E9C78" />
          <stop offset="1" stopColor="#226447" />
        </linearGradient>
      </defs>
      <rect width="168" height="140" fill="url(#bsGym)" />
      <circle cx="84" cy="74" r="54" fill="#fff" opacity=".12" />
      <rect y="126" width="168" height="54" fill="#142923" />

      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M78 104 71 116 71 127 65 127M90 104 97 116 97 127 103 127" stroke="#0A1433" strokeWidth="7.5" />
        <path ref={arms} d={armPath(BAR_LOW)} stroke="#B9764F" strokeWidth="6.5" />
        <path d="M76 85h16l-2 19h-12Z" fill="#F6F4EF" stroke="#F6F4EF" strokeWidth="8" />
        <circle cx="84" cy="66" r="8" fill="#B9764F" />
        <path d="M76 65a8 8 0 0 1 16 0c-4-3-12-3-16 0Z" fill="#14214D" />
        <path d="M78.5 69a5.5 5.5 0 0 0 11 0Z" fill="#14214D" />
      </g>
      <g ref={bar}>
        <rect x="22" y="72" width="124" height="4" rx="2" fill="#E8EDF7" />
        {plates(30, -1)}
        {plates(130, 1)}
        <circle cx="62" cy="74" r="4.5" fill="#B9764F" />
        <circle cx="106" cy="74" r="4.5" fill="#B9764F" />
      </g>
    </svg>
  );
}

export const SCENES = [
  { id: "hiking", label: "hiking", Scene: Hiking },
  { id: "lifting", label: "gymming", Scene: Lifting },
];

// `playing` pauses the animation while the back is out of sight.
export default function BadgeScene({ index, playing }) {
  const { label, Scene } = SCENES[index % SCENES.length];
  return (
    <div className={`bs${playing ? " is-playing" : ""}`}>
      <Scene playing={playing} />
      <div className="bs-caption">
        <span>Off the clock,</span>
        <strong>{label}</strong>
      </div>
      <div className="bs-foot">TD Securities · 2027</div>
      <style>{`
        /* the scene fills the top; its ground runs into the card colour behind the text */
        .bs{ position: absolute; inset: 0; border-radius: inherit; overflow: hidden; }
        .bs svg{ position: absolute; top: 0; left: 0; display: block; width: 100%; height: auto; aspect-ratio: 168 / 176; }
        .bs-caption{ position: absolute; left: 4px; right: 4px; bottom: 40px; display: flex; flex-direction: column; align-items: center; gap: 1px; line-height: 1.2; white-space: nowrap; color: #fff; }
        .bs-caption span{ font-size: 10px; color: rgba(244,244,244,.78); }
        .bs-caption strong{ font-size: 14px; font-weight: 800; letter-spacing: -.01em; }
        .bs-foot{ position: absolute; left: 14px; right: 14px; bottom: 12px; padding-top: 8px; border-top: 1px solid #35584A; text-align: center; white-space: nowrap; font-size: 8.5px; font-weight: 600; letter-spacing: .03em; color: #79C9A2; }

        .bs svg *{ animation-play-state: paused !important; }
        .bs.is-playing svg *{ animation-play-state: running !important; }
        .bs-leg{ transform-origin: 80px 105px; }
        .bs-leg-a{ animation: bs-leg .9s ease-in-out infinite alternate; }
        .bs-leg-b{ animation: bs-leg .9s ease-in-out infinite alternate-reverse; }
        @keyframes bs-leg{ from{ transform: rotate(-20deg); } to{ transform: rotate(20deg); } }
        .bs-hiker{ animation: bs-bob .45s ease-in-out infinite alternate; }
        @keyframes bs-bob{ to{ transform: translateY(-2px); } }
        .bs-arm{ transform-origin: 82px 86px; animation: bs-arm .9s ease-in-out infinite alternate; }
        @keyframes bs-arm{ from{ transform: rotate(7deg); } to{ transform: rotate(-9deg); } }
        .bs-cloud{ animation: bs-cloud 9s ease-in-out infinite alternate; }
        @keyframes bs-cloud{ to{ transform: translateX(34px); } }

        @media (prefers-reduced-motion: reduce){ .bs svg *{ animation: none !important; } }
      `}</style>
    </div>
  );
}
