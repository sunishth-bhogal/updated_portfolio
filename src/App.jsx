// src/App.jsx
import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";

import BackLink from "./components/BackLink";
import CustomCursor from "./components/CustomCursor";
import Intro from "./components/Intro";
import PeopleStrip from "./components/PeopleStrip";
import CurrentActivity from "./components/CurrentActivity";

import ExperienceTimeline from "./components/ExperienceTimeline";
import CreateShowcase from "./components/CreateShowcase";
import ProjectRails from "./components/ProjectRails";
import Contacts from "./components/Contacts";

import PhotoWall from "./components/PhotoWall";
import DeepThoughtsSection from "./components/DeepThoughtsSection";
import ScrollRestoration from "./components/ScrollRestoration";
import MilestoneSection from "./components/MilestonesSection";
import ResumePage from "./pages/ResumePage";
import Reveal from "./components/Reveal";
import { NavInteractionProvider } from "./context/NavInteractionContext";
import { Analytics } from "@vercel/analytics/react";

import "./styles.css";
import "./studio.css";
import "./dark.css";

/* ---------- Scroll to hash targets (keeps SPA smooth) ---------- */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!hash) return;

    const header = document.querySelector(".nav-header");
    const headerH = header ? header.getBoundingClientRect().height : 0;

    let tries = 0;
    const tryScroll = () => {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - headerH - 6;
        window.scrollTo({ top: y, behavior: "smooth" });
      } else if (tries++ < 12) {
        requestAnimationFrame(tryScroll);
      }
    };
    requestAnimationFrame(tryScroll);
  }, [pathname, hash]);

  return null;
}
/* ---------------------------------------------------------------- */

export default function App() {
  return (
    <NavInteractionProvider>
      <CustomCursor />
      <ScrollRestoration />
      <BackLink />
      <ScrollManager />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/photos" element={<PhotoWall />} />
        <Route path="/deep" element={<DeepThoughtsSection />} />
        <Route path="/growth" element={<MilestoneSection />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* the script only exists on Vercel, so skip it on localhost */}
      {process.env.NODE_ENV === "production" && <Analytics mode="production" />}
    </NavInteractionProvider>
  );
}

/* -------------------- HOME (now inline) -------------------- */
function HomePage() {
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.querySelector(".nav-header");
    const headerH = header ? header.getBoundingClientRect().height : 0;
    const y = el.getBoundingClientRect().top + window.pageYOffset - headerH - 6;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <>
      <div className="main-band">
        {/* First screen: intro + Now / Previously, sized to fit the window */}
        <div className="first-screen">
          <section id="home" className="section section-dark anchor-offset">
            <div className="section__container">
              <Intro onSeeProjects={() => scrollToId("projects")} />
            </div>
          </section>

          {/* Experience, with what I'm listening to and building beside it */}
          <section id="experiences" aria-label="Experience" className="section section-dark anchor-offset">
            <div className="section__container now-grid">
              <Reveal delay={0.35} amount={0}>
                <ExperienceTimeline />
              </Reveal>
              <Reveal className="now-side" delay={0.5} amount={0}>
                <CurrentActivity />
              </Reveal>
            </div>
          </section>
        </div>

        {/* Friends and teammates: glides sideways as the page scrolls */}
        <PeopleStrip />

        {/* Projects — full-width; ProjectRails renders its own header + grid */}
        <section id="projects" className="section section-dark anchor-offset">
          <ProjectRails />
        </section>

        {/* Create */}
        <section id="create" className="section section-dark anchor-offset">
          <div className="section__container">
            <Reveal as="h2" className="section__title" data-underline="true" y={16}>
              The Other Tabs
            </Reveal>
            <Reveal as="p" className="section__subtitle" y={12} delay={0.06}>
              Photos I take, thoughts I keep, stocks I follow, and things I'm working toward.
            </Reveal>
            <Reveal className="section__content" delay={0.12}>
              <CreateShowcase />
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section section-dark anchor-offset contact-sep">
          <div className="section__container">
            <Reveal className="section__content">
              <Contacts />
            </Reveal>
          </div>
        </section>
      </div>
    </>
  );
}
/* ---------------------------------------------------------- */

function NotFound() {
  return (
    <main className="section section-dark">
      <div className="section__container">
        <h2 className="section__title">Page not found</h2>
        <p>
          <Link to="/">Go back home</Link>
        </p>
      </div>
    </main>
  );
}