// src/components/ProjectVisuals.jsx
// Visuals for the lead projects, shared by the hero preview and the
// Projects section.
//
// Honesty rules:
// - UW Study Spots uses REAL screenshots of the live site (uwstudyspots.vercel.app).
// - Decision Brief uses REAL screenshots of its demo mode, whose holdings and
//   prices are made up. It says so on screen.
// - Draftfolio has no public deployment yet, so it gets an interface SKETCH
//   built from the repo's real design (ledger, invariants, explainer). It is
//   labelled as a sketch on screen and its figures are placeholders.
import React from "react";
import uwHome from "./assets/projects/uwss-home.jpg";
import uwMap from "./assets/projects/uwss-map.jpg";
import decisionBrief from "./assets/projects/decision-brief.jpg";

export const LEAD_PROJECTS = [
  {
    id: "uw-study-spots",
    title: "UW Study Spots",
    short: "Study Spots",
    kind: "Live product",
    tagline: "Find a good study spot before you waste the walk.",
    url: "https://uwstudyspots.vercel.app/",
    urlLabel: "Live site",
    repo: "https://github.com/sunishth-bhogal/uw-study-spots",
    problem:
      "Waterloo students walk across campus only to find their study spot is packed or loud.",
    built:
      "A campus map of study spaces with live busyness where data exists, plus quick student reports on quietness, seating and crowd levels. A scheduled job refreshes occupancy, and each spot keeps a history.",
    outcome: "Used by 200+ students a month at Waterloo.",
    stack: ["Next.js", "TypeScript", "Supabase", "Leaflet", "Recharts"],
  },
  {
    id: "decision-brief",
    title: "Decision Brief",
    short: "Decision Brief",
    kind: "Chrome extension",
    tagline: "What should I know before I decide on this stock?",
    url: null,
    urlLabel: null,
    repo: "https://github.com/sunishth-bhogal/Decision-Brief",
    problem:
      "A stock page tells you about the company. It doesn't tell you how a trade would change your own portfolio, what's new since you last looked, or why you bought in the first place.",
    built:
      "A side panel that reads your holdings from Wealthsimple or a CSV and shows how a buy or sell changes your position size and limits. It pulls revenue, profit and new filings from SEC EDGAR with links to the source, and puts your past notes beside the new data. Holdings and notes are stored in your browser.",
    outcome:
      "Shows how a trade changes your portfolio before you make it. Backed by 142 automated tests.",
    stack: ["JavaScript", "Chrome Extensions", "SEC EDGAR", "Chrome on-device AI", "Claude API"],
  },
  {
    id: "draftfolio",
    title: "Draftfolio",
    short: "Draftfolio",
    kind: "In development",
    tagline: "A ledger you can't lose or invent money in.",
    url: null,
    urlLabel: null,
    repo: "https://github.com/sunishth-bhogal/Draftfolio",
    problem:
      "A trading game is only fair if its books are exact: rounding errors, retried requests and edited history all quietly create or destroy money.",
    built:
      "A simulated sports market for virtual NBA player assets, traded with fake money. It runs on an append-only brokerage ledger with Decimal money, idempotent orders, and positions rebuilt from the log. Prices come from real box scores and every price movement gets a plain-language explanation.",
    outcome:
      "Every trade is recorded so the books always balance, checked across thousands of simulated trades.",
    stack: ["FastAPI", "Postgres", "Redis", "Next.js", "Hypothesis"],
  },
];

/* ---------- shared browser frame ---------- */
export function BrowserFrame({ address, note, children, className = "" }) {
  return (
    <div className={`pv-frame ${className}`}>
      <div className="pv-bar" aria-hidden="true">
        <span className="pv-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pv-address">{address}</span>
      </div>
      <div className="pv-screen">{children}</div>
      {note ? <p className="pv-note">{note}</p> : null}
    </div>
  );
}

/* ---------- UW Study Spots: real screenshots ---------- */
export function UWStudySpotsShot({ variant = "home" }) {
  const src = variant === "map" ? uwMap : uwHome;
  const alt =
    variant === "map"
      ? "Screenshot of UW Study Spots: a campus map with study spots marked across the University of Waterloo."
      : "Screenshot of the UW Study Spots home page: “Find a good study spot before you waste the walk,” with live campus stats.";
  return (
    <BrowserFrame address="uwstudyspots.vercel.app" note="Screenshot of the live site">
      <img className="pv-img" src={src} alt={alt} loading={variant === "home" ? "eager" : "lazy"} />
    </BrowserFrame>
  );
}

/* ---------- Decision Brief: real screenshots of its demo mode ---------- */
export function DecisionBriefShot() {
  return (
    <BrowserFrame
      address="decision brief · chrome extension"
      note="Demo mode with made-up holdings and prices"
    >
      <img
        className="pv-img"
        src={decisionBrief}
        alt="Two Decision Brief screens: a portfolio summary with a one-month chart, and a stock brief showing position size against a 10% limit."
        loading="lazy"
      />
    </BrowserFrame>
  );
}

/* ---------- Draftfolio: labelled interface sketch ---------- */
const LEDGER_ROWS = [
  { id: "tx_0412", type: "BUY", what: "Player asset A × 10" },
  { id: "tx_0413", type: "FEE", what: "Execution fee" },
  { id: "tx_0414", type: "SELL", what: "Player asset B × 4" },
];
const INVARIANTS = [
  "cash + market value = equity",
  "replay(log) == live state",
  "same order id twice → no-op",
  "cash never goes negative",
];

export function DraftfolioSketch() {
  return (
    <BrowserFrame
      address="draftfolio · local build"
      note="Design sketch with placeholder values"
      className="pv-frame--sketch"
    >
      <div className="dfs">
        <div className="dfs-top">
          <div>
            <p className="dfs-label">Player asset A</p>
            <p className="dfs-price">
              <span className="dfs-skel dfs-skel--lg" aria-hidden="true" />
              <span className="dfs-chip">priced from box scores</span>
            </p>
          </div>
          <span className="dfs-btn" aria-hidden="true">Trade</span>
        </div>

        <svg className="dfs-chart" viewBox="0 0 320 90" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="dfsArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="rgba(37,99,235,.22)" />
              <stop offset="1" stopColor="rgba(37,99,235,0)" />
            </linearGradient>
          </defs>
          <path d="M0 70 L40 62 L80 66 L120 48 L160 52 L200 34 L240 40 L280 22 L320 26 L320 90 L0 90 Z" fill="url(#dfsArea)" />
          <path d="M0 70 L40 62 L80 66 L120 48 L160 52 L200 34 L240 40 L280 22 L320 26" fill="none" stroke="#2563EB" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="dfs-grid">
          <div className="dfs-card">
            <p className="dfs-card-title">Why did it move?</p>
            <ul className="dfs-why">
              <li><span className="dfs-skel" aria-hidden="true" /> Minutes played</li>
              <li><span className="dfs-skel" aria-hidden="true" /> Recent form</li>
              <li><span className="dfs-skel" aria-hidden="true" /> Availability</li>
            </ul>
          </div>
          <div className="dfs-card">
            <p className="dfs-card-title">Append-only ledger</p>
            <ul className="dfs-ledger">
              {LEDGER_ROWS.map((r) => (
                <li key={r.id}>
                  <code>{r.id}</code>
                  <span className={`dfs-type dfs-type--${r.type.toLowerCase()}`}>{r.type}</span>
                  <span className="dfs-what">{r.what}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="dfs-invariants" aria-label="Ledger invariants checked by property-based tests">
          {INVARIANTS.map((inv) => (
            <li key={inv}>
              <span aria-hidden="true">✓</span> <code>{inv}</code>
            </li>
          ))}
        </ul>
      </div>
    </BrowserFrame>
  );
}

export function ProjectVisual({ id, variant }) {
  if (id === "uw-study-spots") return <UWStudySpotsShot variant={variant} />;
  if (id === "decision-brief") return <DecisionBriefShot />;
  if (id === "draftfolio") return <DraftfolioSketch />;
  return null;
}
