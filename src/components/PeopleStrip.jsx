// PeopleStrip.jsx
// A row of photo prints that glides sideways as you scroll the page. It's a normal
// scrollable row underneath: once someone swipes or scrolls it themselves, they're in charge.
import React from "react";
import { useReducedMotion } from "framer-motion";
import mongo from "./assets/people/mongo.jpg";
import booth from "./assets/people/booth.jpg";
import cursor from "./assets/people/cursor.jpg";
import pool from "./assets/people/pool.jpg";
import wed from "./assets/people/wed.jpg";
import team from "./assets/people/team.jpg";
import cookout from "./assets/people/cookout.jpg";
import suit from "./assets/people/suit.jpg";
import chatbase from "./assets/people/chatbase.jpg";

const PHOTOS = [
  { src: mongo, caption: "MongoDB hackathon", alt: "Sunishth and friends at a MongoDB hackathon in Toronto", tilt: -2, tape: "234,140,44" },
  { src: booth, caption: "TD Holiday Social", alt: "Seven friends crammed into a photo booth with a gold backdrop", tilt: 1.5 },
  { src: cursor, caption: "Cursor Hackathon", alt: "Sunishth and three friends joking around by a Cursor banner", tilt: -1.2, tape: "37,99,235" },
  { src: pool, caption: "Pool at TD Terrace", alt: "Two people playing pool in front of windows over the water", tilt: 2 },
  { src: wed, caption: "Day 1s", alt: "Sunishth and friends dressed up in suits at a wedding", tilt: -1.6, tape: "22,163,74" },
  { src: team, caption: "Locked in?", alt: "Sunishth and three teammates working on laptops at TD", tilt: 1.2 },
  { src: cookout, caption: "Crew", alt: "A big group of friends eating outside at night", tilt: -2, tape: "124,92,240" },
  { src: suit, caption: "With Raymond Chun - TD CEO", alt: "Sunishth in a navy suit with another guest at a TD event", tilt: 1.6 },
  { src: chatbase, caption: "Chatbase social", alt: "A big group selfie beside the padel courts at a Chatbase social", tilt: -1.5, tape: "37,99,235" },
];

export default function PeopleStrip() {
  const row = React.useRef(null);
  const handedOver = React.useRef(false);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const el = row.current;
    if (!el || reduce) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (handedOver.current) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Holds on the first photo until the row is properly in view, and reaches the
      // last one while the row is still on screen.
      const p = (vh * 0.75 - r.top) / (vh * 0.85);
      el.scrollLeft = Math.min(1, Math.max(0, p)) * (el.scrollWidth - el.clientWidth);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const handOver = () => {
      handedOver.current = true;
    };
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) handOver();
    };
    // On touch, only a sideways swipe takes over; scrolling past doesn't.
    let start = null;
    const onTouchStart = (e) => {
      start = [e.touches[0].clientX, e.touches[0].clientY];
    };
    const onTouchMove = (e) => {
      if (!start) return;
      const dx = Math.abs(e.touches[0].clientX - start[0]);
      const dy = Math.abs(e.touches[0].clientY - start[1]);
      if (dx > 8 && dx > dy) handOver();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("keydown", handOver);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("keydown", handOver);
    };
  }, [reduce]);

  return (
    <div className="ppl">
      <div className="ppl-head">
        <h2>Good company</h2>
        <p>Friends, teammates and a few hackathons.</p>
      </div>

      <div className="ppl-row" ref={row} tabIndex={0} role="region" aria-label="Photos with friends and teammates">
        {PHOTOS.map((p) => (
          <figure key={p.caption} className="ppl-print" style={{ "--tilt": `${p.tilt}deg` }}>
            {p.tape && <span className="ppl-tape" style={{ background: `rgba(${p.tape},.38)` }} aria-hidden="true" />}
            <img src={p.src} alt={p.alt} height="280" decoding="async" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      <style>{`
        .ppl{ --edge: max(var(--studio-pad), calc((100% - var(--studio-max)) / 2)); margin: 0 0 clamp(64px, 7vw, 96px); }
        .ppl-head{ display: flex; align-items: baseline; justify-content: space-between; gap: 8px 24px; flex-wrap: wrap; padding-inline: var(--edge); }
        .ppl-head h2{ margin: 0; font-size: clamp(30px, 3.2vw, 44px); font-weight: 800; line-height: 1.05; letter-spacing: -.03em; color: var(--text-1); }
        .ppl-head p{ margin: 0; line-height: 1.5; color: var(--text-2); }
        .ppl-row{
          display: flex; align-items: flex-start; gap: 26px;
          padding: 34px var(--edge) 40px;
          overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain;
          scrollbar-width: none;
        }
        .ppl-row::-webkit-scrollbar{ display: none; }
        .ppl-row:focus-visible{ outline: 3px solid var(--accent); outline-offset: -6px; border-radius: 12px; }
        .ppl-print{
          position: relative; flex: none; margin: 0; padding: 10px 10px 0;
          background: #fff; border-radius: 5px;
          box-shadow: 0 10px 24px rgba(17,24,39,.14), 0 0 0 1px rgba(17,24,39,.05);
          transform: rotate(var(--tilt));
          transition: transform .35s cubic-bezier(.16,1,.3,1), box-shadow .35s ease;
        }
        .ppl-print:hover{ transform: translateY(-6px); box-shadow: 0 20px 38px rgba(17,24,39,.2), 0 0 0 1px rgba(17,24,39,.05); }
        .ppl-print img{ display: block; height: 280px; width: auto; max-width: none; border-radius: 2px; }
        .ppl-print figcaption{ padding: 11px 4px 13px; font-size: 14.5px; font-weight: 600; color: var(--text-1); }
        .ppl-tape{ position: absolute; z-index: 1; top: -9px; left: 50%; width: 58px; height: 18px; margin-left: -29px; transform: rotate(-3deg); }
        @media (max-width: 680px){
          .ppl-row{ gap: 18px; padding-block: 28px 34px; }
          .ppl-print img{ height: 232px; }
        }
        @media (prefers-reduced-motion: reduce){ .ppl-print{ transition: none; } .ppl-print:hover{ transform: rotate(var(--tilt)); } }
      `}</style>
    </div>
  );
}
