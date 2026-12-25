// src/components/LanyardBadge.jsx
// An interactive hanging ID badge. The strap, clip, and card all live inside
// one `.lanyard__pivot` wrapper that rotates around its top edge — so
// dragging the card swings the *whole* assembly together, like a real
// lanyard pinned at a single point, rather than just the card in isolation.
// Rotation is driven entirely by framer-motion (idle sway via an imperative
// `animate()` loop, drag via `onPan`) so nothing here ever fights a CSS
// `transform` the way some other pieces of this hero learned the hard way.
// Clicking the card (rather than dragging it) flips it over.

import React from "react";
import { motion, useMotionValue, animate, useReducedMotion } from "framer-motion";
import BadgeScene, { SCENES } from "./BadgeScenes";
import SignatureLogo from "./SignatureLogo";
import { useNavInteraction } from "../context/NavInteractionContext";

// Rests at a slight angle, like a real card, and sways a little around it.
const REST = -2.5;
const IDLE_KEYFRAMES = [REST, 0.5, -4.5, -0.5, -3.5, REST];
// Kept tiny on purpose — the badge should acknowledge the hovered nav link,
// not perform for it.
const HOVER_TILT = (index) => index * 0.7 - 1.5;

// Brushed-metal swivel clip: a crimp on the strap, a swivel post, and a clasp through the card's slot.
function Clip() {
  return (
    <svg className="lanyard__clip" viewBox="0 0 30 38" width="30" height="38" aria-hidden="true">
      <defs>
        <linearGradient id="lyMetal" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#8D9693" />
          <stop offset=".22" stopColor="#E3E8E6" />
          <stop offset=".45" stopColor="#B4BCB9" />
          <stop offset=".7" stopColor="#D5DBD9" />
          <stop offset="1" stopColor="#7E8784" />
        </linearGradient>
      </defs>
      <rect x="2" y="0" width="26" height="10" rx="2" fill="url(#lyMetal)" />
      <path d="M3.5 2.6h23M3.5 5h23M3.5 7.4h23" stroke="#5E6764" strokeOpacity=".28" strokeWidth=".6" />
      <rect x="12" y="10" width="6" height="4" fill="#7E8784" />
      <rect x="9.6" y="14.6" width="10.8" height="21.8" rx="3" fill="none" stroke="url(#lyMetal)" strokeWidth="3.2" />
      <path d="M12.6 14.6h5" stroke="#F4F7F6" strokeOpacity=".7" strokeWidth=".8" />
    </svg>
  );
}

export default function LanyardBadge() {
  const reduceMotion = useReducedMotion();
  const rotate = useMotionValue(REST);
  const idleControls = React.useRef(null);
  const [flipped, setFlipped] = React.useState(false);
  const [scene, setScene] = React.useState(-1); // next scene each time it's flipped over
  const flip = () => {
    if (!flipped) setScene((n) => (n + 1) % SCENES.length);
    setFlipped(!flipped);
  };
  const current = Math.max(scene, 0);
  const dragged = React.useRef(false);
  const { hoverIndex, swing } = useNavInteraction();

  const startIdle = React.useCallback(() => {
    if (reduceMotion) return;
    idleControls.current = animate(rotate, IDLE_KEYFRAMES, {
      duration: 4.6,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
    });
  }, [reduceMotion, rotate]);

  React.useEffect(() => {
    startIdle();
    return () => idleControls.current && idleControls.current.stop();
  }, [startIdle]);

  // The nav's currently-hovered link (if any) gently tilts the badge toward
  // it; leaving the nav lets it fall back to its idle sway.
  React.useEffect(() => {
    if (reduceMotion) return;
    if (hoverIndex == null) {
      animate(rotate, REST, {
        type: "spring",
        stiffness: 180,
        damping: 14,
        onComplete: startIdle,
      });
      return;
    }
    if (idleControls.current) {
      idleControls.current.stop();
      idleControls.current = null;
    }
    animate(rotate, HOVER_TILT(hoverIndex), { type: "spring", stiffness: 180, damping: 14 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoverIndex, reduceMotion]);

  // A click swings the badge through the hovered link's direction before
  // settling — a small physical "acknowledgment" of the navigation.
  React.useEffect(() => {
    if (!swing || reduceMotion) return;
    if (idleControls.current) {
      idleControls.current.stop();
      idleControls.current = null;
    }
    const base = HOVER_TILT(swing.index);
    const overshoot = base + (base >= 0 ? 14 : -14);
    animate(rotate, [rotate.get(), overshoot, base], {
      duration: 0.6,
      times: [0, 0.4, 1],
      ease: ["easeOut", "easeInOut"],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swing, reduceMotion]);

  const handlePan = (_e, info) => {
    if (Math.hypot(info.offset.x, info.offset.y) > 6) dragged.current = true;
    if (idleControls.current) idleControls.current.stop();
    // Negated: CSS `rotate` is clockwise-positive in a Y-down coordinate
    // system, so a positive rotation on a top-pinned pivot swings a hanging
    // element LEFT, not right — this flips it back to matching the drag.
    const next = Math.max(-28, Math.min(28, REST - info.offset.x / 3));
    rotate.set(next);
  };

  const handlePanEnd = () => {
    animate(rotate, REST, {
      type: "spring",
      stiffness: 260,
      damping: 9,
      onComplete: startIdle,
    });
  };

  return (
    <div className="lanyard">
      <motion.div className="lanyard__pivot" style={{ rotate }}>
        <div className="lanyard__strap" aria-hidden="true">
          <span className="lanyard__strap-label">SUNISHTH BHOGAL</span>
        </div>
        <Clip />

        <motion.div
          className="lanyard__card"
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={
            flipped
              ? `Badge, back: off the clock, ${SCENES[current].label.toLowerCase()}. TD Securities, 2027. Flip to front.`
              : "Badge: Sunishth Bhogal, Software Engineer. Flip to see the back."
          }
          onPointerDown={() => {
            dragged.current = false;
          }}
          onClick={() => {
            if (!dragged.current) flip();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              flip();
            }
          }}
          onPan={reduceMotion ? undefined : handlePan}
          onPanEnd={reduceMotion ? undefined : handlePanEnd}
        >
          <motion.div
            className="lanyard__flip"
            initial={false}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 15 }}
          >
            <div className="lanyard__face">
              <SignatureLogo className="lanyard__sig" />
              <div className="lanyard__name">Sunishth Bhogal</div>
              <div className="lanyard__title">SOFTWARE ENGINEER</div>
              <div className="lanyard__hint">flip me ↻</div>
            </div>
            <div className="lanyard__face lanyard__face--back">
              <BadgeScene index={current} playing={flipped} />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <style>{`
        /* An access card on a forest-green lanyard: 2:3, its own palette in light and dark. */
        .lanyard{ --card: #142923; --card-edge: #35584A; --card-accent: #79C9A2; --strap: #226447; }

        .lanyard .lanyard__strap{ width: 22px; border-radius: 2px; background: linear-gradient(90deg, #1C543B, var(--strap) 25%, var(--strap) 75%, #1C543B); box-shadow: none; }
        .lanyard .lanyard__strap-label{ font-size: 8px; letter-spacing: .14em; color: rgba(244,244,244,.6); }
        @media (max-height: 860px){ .lanyard .lanyard__strap-label{ display: none; } } /* strap is too short for it */
        .lanyard .lanyard__clip{ position: relative; z-index: 2; flex: none; display: block; margin-top: -4px; pointer-events: none; }

        .lanyard .lanyard__card{
          width: 122px; height: 183px; margin-top: -19px; padding: 0;
          background: none; border: 0; box-shadow: none; border-radius: 11px;
          perspective: 900px; cursor: pointer; user-select: none; -webkit-user-select: none;
        }
        .lanyard__card:focus-visible{ outline: 3px solid var(--accent); outline-offset: 4px; }
        .lanyard__flip{ position: relative; width: 100%; height: 100%; transform-style: preserve-3d; }
        .lanyard__face{
          position: absolute; inset: 0; box-sizing: border-box; padding: 42px 6px 14px; white-space: nowrap;
          display: flex; flex-direction: column; align-items: center;
          border-radius: 11px; color: #F4F4F4; background: var(--card);
          box-shadow: 0 6px 16px rgba(10,22,18,.2);
          backface-visibility: hidden; -webkit-backface-visibility: hidden;
        }
        .lanyard__face::before{ /* fine edge */
          content: ""; position: absolute; inset: 0; z-index: 2; border: 1px solid var(--card-edge); border-radius: inherit; pointer-events: none;
        }
        .lanyard__face::after{ /* slot the clasp goes through */
          content: ""; position: absolute; z-index: 2; top: 9px; left: 50%; width: 30px; height: 7px; margin-left: -15px;
          border-radius: 4px; background: #0A1512; box-shadow: 0 0 0 1px var(--card-edge);
        }
        .lanyard .lanyard__sig{ --sig-accent: var(--card-accent); width: auto; height: 52px; margin: 0 0 13px; }
        .lanyard__face .lanyard__name{ font-size: 12.5px; color: #F4F4F4; }
        .lanyard__face .lanyard__title{ font-size: 8px; color: rgba(244,244,244,.66); }
        .lanyard__hint{ margin-top: auto; font-size: 11px; font-weight: 600; color: var(--card-accent); }
        .lanyard__face--back{ transform: rotateY(180deg); }
      `}</style>
    </div>
  );
}
