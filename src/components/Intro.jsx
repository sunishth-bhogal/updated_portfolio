// Intro.jsx
// The opening screen: name, current role, short bio, links and the hanging badge.
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import LanyardBadge from "./LanyardBadge";
import { Logo } from "./ExperienceTimeline";
import portrait from "./assets/Cross_arms.png";
import studySpotsLogo from "./assets/uwstudyspots-logo.png";

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sunishth-bhogal-39a162222/",
    bg: "#0A66C2",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z",
  },
  {
    label: "GitHub",
    href: "https://github.com/sunishth-bhogal",
    bg: "#111827",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    label: "X",
    href: "https://x.com/BhogalSunishth",
    bg: "#111827",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "Email",
    href: "mailto:sunishth.28@gmail.com",
    bg: "#2563EB",
    path: "M3 5h18a1 1 0 0 1 1 1v.6l-10 6.2L2 6.600V6a1 1 0 0 1 1-1zm-1 3.900 10 6.200 10-6.200V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z",
  },
];

const EASE = [0.16, 1, 0.3, 1];

export default function Intro({ onSeeProjects }) {
  const reduce = useReducedMotion();
  const rise = (delay) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <div className="intro">
      <motion.div className="intro-photo" {...rise(0.1)}>
        <img src={portrait} alt="Sunishth Bhogal" />
      </motion.div>

      <div className="intro-copy">
        <motion.span className="hero__badge" {...rise(0.16)}>
          <span className="hero__badge-dot" aria-hidden="true" />
          Software Engineer Intern @ TD Securities
        </motion.span>

        <motion.h1 className="intro-name" {...rise(0)}>
          Sunishth Bhogal
        </motion.h1>

        <motion.p className="intro-line" {...rise(0.08)}>
          I build things people <span>connect with</span>
        </motion.p>

        <motion.p className="intro-bio" {...rise(0.2)}>
          Creator of{" "}
          <a href="https://uwstudyspots.vercel.app/" target="_blank" rel="noopener noreferrer">
            <Logo src={studySpotsLogo} />
            UW Study Spots
          </a>
          , used by 200+ students a month
        </motion.p>

        <motion.div className="intro-actions" {...rise(0.28)}>
          <div className="intro-socials">
            {SOCIALS.map((s) => {
              const external = s.href.startsWith("http");
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  style={{ background: s.bg }}
                >
                  <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="intro-badge">
        <LanyardBadge />
      </div>

      <style>{`
        .intro{
          display: grid;
          /* third column: the badge hangs centred over the 372px cards below */
          --photo-h: clamp(236px, 37.7svh, 330px); /* the photo is always a 4:5 portrait */
          grid-template-columns: calc(var(--photo-h) * .8) minmax(0, 1fr) 270px;
          align-items: stretch; /* text spans the photo: pill at the top edge, buttons at the bottom */
          gap: clamp(24px, 3.2vw, 44px);
        }
        .intro-photo{ position: relative; overflow: hidden; align-self: start; width: 100%; aspect-ratio: 4 / 5; border-radius: 16px; }
        /* crops in from the full picture: head near the top, down to just below the arms */
        .intro-photo img{ position: absolute; display: block; width: 131.6%; max-width: none; height: auto; left: -19%; top: -13.6%; }
        .intro-copy{ display: flex; flex-direction: column; justify-content: space-between; }
        .intro-copy .hero__badge{ align-self: flex-start; }
        .intro-copy .hero__badge{ margin: 0 0 18px; }
        .intro .intro-name{
          margin: 0 0 0 -.03em; /* optical: the S starts level with the pill */
          font-size: clamp(42px, 5.3vw, 78px);
          font-weight: 900; line-height: 1; letter-spacing: -.03em;
          color: var(--text-1); text-wrap: balance;
        }
        .intro .intro-line{ margin: 14px 0 0; font-size: clamp(21px, 2vw, 28px); font-weight: 700; line-height: 1.25; letter-spacing: -.015em; color: var(--text-1); }
        .intro-line span{ color: var(--accent); white-space: nowrap; }
        .intro .intro-bio{ margin: 14px 0 0; max-width: 58ch; font-size: 16.5px; line-height: 1.6; color: var(--text-2); }
        .intro-bio a{ color: var(--accent); font-weight: 600; white-space: nowrap; text-decoration: none; transition: color .2s ease; }
        .intro-bio a:hover, .intro-bio a:focus-visible{ color: var(--text-1); text-decoration: none; }
        .intro-bio .xp4-logo{ width: 22px; height: 22px; margin: 0 5px 0 1px; vertical-align: -5px; }
        .intro-bio .xp4-logo img{ border-radius: 0; background: none; }
        .intro-actions{ display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; margin-top: 24px; }
        .intro .intro-actions{ margin-top: 0; padding-top: 24px; }
        .intro-actions .hero__projects-cta{ margin: 0; }
        .intro-socials{ display: flex; gap: 10px; }
        .intro-socials a{ display: grid; place-items: center; width: 44px; height: 44px; border-radius: 11px; color: #fff; transition: opacity .2s ease; }
        .intro-socials a:hover{ opacity: .8; }

        /* the badge hangs from the top of the page and ends level with the photo */
        .intro-badge{ position: relative; }
        .intro-badge .lanyard{ display: block; left: 84px; margin-left: -84px; top: calc(-1 * var(--intro-top) - 8px); bottom: 0; }
        .intro-badge .lanyard__pivot{ height: 100%; }
        .intro-badge .lanyard__strap{ flex: 1 1 0; min-height: 0; height: auto; }
        .intro-badge .lanyard__ring, .intro-badge .lanyard__card{ flex: none; }

        @media (max-width: 1080px){
          .intro{ grid-template-columns: 232px minmax(0, 1fr); }
          .intro-badge{ display: none; }
        }
        @media (max-width: 680px){
          .intro{ grid-template-columns: minmax(0, 1fr); }
          .intro-photo img{ inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 42%; }
        }
      `}</style>
    </div>
  );
}
