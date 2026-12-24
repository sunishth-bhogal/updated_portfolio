// src/components/ExperienceTimeline.jsx
// "Now" / "Previously" lines. Company names link to their sites; rows with
// highlights get a + button that expands them.
import React from "react";
import stealthLogo from "./assets/stealthlogo.jpg";
import remaxLogo from "./assets/remaxlogo.png";
import TDLogo from "./assets/TD.jpg";
import ShipdLogo from "./assets/shipd.jpeg";
import TDSLogo from "./assets/Tdsecurities.jpeg";
import uw from "./assets/uw_logo.jpg";
import wlu from "./assets/wlu.jpeg";


const EXPERIENCES = [
  {
    id: "tds",
    group: "Now",
    company: "TD Securities",
    url: "https://www.tdsecurities.com/ca/en",
    role: "Software Engineer Intern",
    team: "Transparency Trader",
    location: null,
    dates: "Jan 2027 - April 2027",
    logo: TDSLogo,
    color: "#0F8A3C",
    highlights: [],
  },
  {
    id: "td",
    group: "Previously",
    company: "TD Bank",
    url: "https://www.td.com/ca/en/personal-banking",
    role: "Software Engineer Intern",
    location: "Toronto, Canada",
    dates: "Sep 2026 – Dec 2026",
    logo: TDLogo,
    color: "#0F8A3C",
    highlights: [
      ],
  },
  {
    id: "shipd",
    group: "Now",
    company: "Shipd",
    url: "https://shipd.ai/",
    role: "Ambassador",
    location: "Remote",
    dates: "Jul 2026 – Present",
    logo: ShipdLogo,
    color: "#9A5B00",
    highlights: [],
  },
  {
    id: "school",
    group: "Now",
    company: "Waterloo & Laurier",
    links: [
      { name: "Waterloo", url: "https://uwaterloo.ca", logo: uw },
      { name: "Laurier", url: "https://wlu.ca", logo: wlu },
    ],
    role: "Math + BBA Student",
    location: null,
    dates: "Class of 2028",
    logo: null,
    color: "#7A5C00",
    highlights: [],
  },
  {
    id: "stealth",
    group: "Previously",
    company: "Stealth Startup",
    role: "AI Software Engineer Intern",
    location: "Toronto, Canada",
    dates: "Jan – Aug 2025",
    logo: stealthLogo,
    color: "#6C5CE7",
    highlights: [
      ],
  },
  {
    id: "remax",
    group: "Previously",
    company: "RE/MAX Real Estate Centre",
    url: "https://global.remax.com/en/offices/canada/mississauga/remax-real-estate-centre-inc/1038735",
    role: "Software Engineer Intern",
    location: "Mississauga, Canada",
    dates: "May – Aug 2023",
    logo: remaxLogo,
    color: "#003DA5",
    highlights: [
      ],
  },
];

const GROUPS = ["Now", "Previously"];

// On hover or focus, a linked company's logo swaps to an arrow (see .xp4-logo).
function Logo({ src }) {
  if (!src) return null;
  return (
    <span className="xp4-logo" aria-hidden="true">
      <img src={src} alt="" />
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 20 20 4M9 4h11v11" />
      </svg>
    </span>
  );
}

// A row links to one site (`url` + `logo`) or several (`links`, each with its own logo).
function CompanyName({ e }) {
  const links = e.links || (e.url ? [{ name: e.company, url: e.url, logo: e.logo }] : null);
  if (!links) return <><Logo src={e.logo} />{e.company}</>;
  return links.map((l, i) => (
    <React.Fragment key={l.url}>
      {i > 0 && " & "}
      <a href={l.url} target="_blank" rel="noopener noreferrer">
        <Logo src={l.logo} />
        {l.name}
      </a>
    </React.Fragment>
  ));
}

export default function ExperienceTimeline() {
  const [openId, setOpenId] = React.useState(null);

  return (
    <div className="xp4">
      {GROUPS.map((group) => (
        <div key={group} className="xp4-group">
          <h3 className="xp4-label">{group}</h3>
          <ul className="xp4-list">
            {EXPERIENCES.filter((e) => e.group === group).map((e) => {
              const expandable = e.highlights.length > 0;
              const isOpen = expandable && openId === e.id;
              const detailsId = `xp4-details-${e.id}`;
              return (
                <li key={e.id} style={{ "--brand": e.color }}>
                  <div className="xp4-row">
                    <span className="xp4-arrow" aria-hidden="true">↳</span>
                    <span className="xp4-text">
                      {e.role} at{" "}
                      <span className="xp4-company">
                        <CompanyName e={e} />
                      </span>{" "}
                      <span className="xp4-meta">
                        {[e.team, e.location?.split(",")[0], e.dates].filter(Boolean).join(" · ")}
                      </span>
                      {expandable && (
                        <button
                          type="button"
                          className="xp4-icon"
                          aria-label={`Details for ${e.company}`}
                          aria-expanded={isOpen}
                          aria-controls={detailsId}
                          onClick={() => setOpenId(isOpen ? null : e.id)}
                        >
                          {isOpen ? "−" : "+"}
                        </button>
                      )}
                    </span>
                  </div>
                  {expandable && (
                    <ul id={detailsId} className="xp4-highlights" hidden={!isOpen}>
                      {e.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <style>{`
        .xp4{ display: grid; gap: 34px; }
        .xp4-label{
          margin: 0 0 12px;
          font-size: 14px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase;
          color: var(--text-1);
        }
        .xp4-list{ list-style: none; margin: 0; padding: 0; }
        .xp4-row{
          display: flex; align-items: baseline; gap: 12px;
          width: 100%; padding: 8px 0;
          border: 0; background: none;
          font: inherit; font-size: 18px; line-height: 1.5; text-align: left;
          color: var(--text-2);
        }
        .xp4-company a{ color: inherit; text-decoration: none; transition: color .2s ease; }
        .xp4-company a:hover, .xp4-company a:focus-visible{ color: var(--text-1); text-decoration: none; }
        .xp4-company a:focus-visible, .xp4-icon:focus-visible{ outline: 3px solid var(--accent); outline-offset: 2px; border-radius: 6px; }
        .xp4-arrow{ flex: none; color: var(--text-3); }
        .xp4-company{ font-weight: 600; color: var(--brand); white-space: nowrap; }
        .xp4-logo{
          position: relative; display: inline-block;
          width: 24px; height: 24px; margin: 0 7px 0 3px; vertical-align: -6px;
        }
        .xp4-logo img, .xp4-logo svg{
          position: absolute; inset: 0; width: 100%; height: 100%;
          transition: opacity .2s ease, transform .2s ease;
        }
        .xp4-logo img{ border-radius: 6px; object-fit: contain; background: #fff; }
        .xp4-logo svg{ opacity: 0; transform: translate(-5px, 5px); }
        a:hover > .xp4-logo img, a:focus-visible > .xp4-logo img{ opacity: 0; }
        a:hover > .xp4-logo svg, a:focus-visible > .xp4-logo svg{ opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce){
          .xp4-company a, .xp4-logo img, .xp4-logo svg{ transition: none; }
        }
        .xp4-meta{ margin-left: 6px; font-size: 13.5px; }
        .xp4-icon{ margin-left: 6px; padding: 0 8px; border: 0; background: none; font: inherit; color: var(--text-2); cursor: pointer; }
        .xp4-highlights{ list-style: disc; margin: 2px 0 12px; padding: 0 0 0 48px; font-size: 15.5px; line-height: 1.6; color: var(--text-2); }
        .xp4-highlights li + li{ margin-top: 5px; }
        .xp4-highlights li::marker{ color: var(--brand); }
        @media (max-width: 640px){
          .xp4-row{ font-size: 16px; }
          .xp4-company{ white-space: normal; }
          .xp4-meta{ margin-left: 0; }
          
        }
      `}</style>
    </div>
  );
}
