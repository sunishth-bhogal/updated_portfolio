// src/components/ProjectRails.jsx
// Projects: lead projects (visual, tagline, outcome) that expand in place
// for the problem and how it was built. Outcomes here only state what is
// verifiable from the project itself or the owner's own figures. Never add
// user counts that aren't real.
import React from "react";
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from "framer-motion";
import { LEAD_PROJECTS, ProjectVisual } from "./ProjectVisuals";

const EASE = [0.16, 1, 0.3, 1];

function LeadCard({ p, index, reduce }) {
  const [open, setOpen] = React.useState(false);
  const detailsId = `pj-details-${p.id}`;

  return (
    <motion.article
      layout={reduce ? false : "position"}
      className={`pjl${open ? " is-open" : ""}`}
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : index * 0.07, ease: EASE }}
      aria-labelledby={`pj-title-${p.id}`}
    >
      <motion.div layout={reduce ? false : "position"} className="pjl-visual">
        <ProjectVisual id={p.id} variant="map" />
      </motion.div>

      <motion.div layout={reduce ? false : "position"} className="pjl-body">
        <p className="pjl-kicker">{p.kind}</p>
        <h3 id={`pj-title-${p.id}`} className="pjl-title">
          {p.title}
        </h3>
        <p className="pjl-tagline">{p.tagline}</p>

        <p className="pjl-outcome">{p.outcome}</p>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              id={detailsId}
              key="details"
              className="pjl-details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
            >
              <dl className="pjl-facts">
                <div>
                  <dt>Problem</dt>
                  <dd>{p.problem}</dd>
                </div>
                <div>
                  <dt>What I built</dt>
                  <dd>{p.built}</dd>
                </div>
              </dl>
              <ul className="pjl-stack" aria-label="Tech stack">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="pjl-actions">
          <button
            type="button"
            className="pjl-toggle"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Less" : "How I built it"}
            <span className="pjl-toggle-icon" aria-hidden="true">
              {open ? "−" : "+"}
            </span>
          </button>
          {p.url ? (
            <a className="pjl-link" href={p.url} target="_blank" rel="noopener noreferrer">
              {p.urlLabel} <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          <a className="pjl-link pjl-link--quiet" href={p.repo} target="_blank" rel="noopener noreferrer">
            Code <span aria-hidden="true">↗</span>
          </a>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function ProjectRails() {
  const reduce = useReducedMotion();
  return (
    <div className="pj2">
      <div className="pj2-head">
        <div>
          <p className="pj2-eyebrow">Selected work</p>
          <h2 className="pj2-title">Projects</h2>
        </div>
        <p className="pj2-sub">
          Things I've built for student life, finance and sports.
        </p>
      </div>

      <LayoutGroup>
        <div className="pj2-lead">
          {LEAD_PROJECTS.map((p, i) => (
            <LeadCard key={p.id} p={p} index={i} reduce={reduce} />
          ))}
        </div>
      </LayoutGroup>
    </div>
  );
}
