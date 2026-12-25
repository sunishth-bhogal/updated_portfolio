// src/components/LanyardBadge.jsx
// An interactive hanging ID badge. The strap, ring, and card all live inside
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

const IDLE_KEYFRAMES = [0, 4, -4, 3, -3, 0];
// Kept tiny on purpose — the badge should acknowledge the hovered nav link,
// not perform for it.
const HOVER_TILT = (index) => index * 0.7 - 1.5;

export default function LanyardBadge() {
  const reduceMotion = useReducedMotion();
  const rotate = useMotionValue(0);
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
      animate(rotate, 0, {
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
    const next = Math.max(-28, Math.min(28, -info.offset.x / 3));
    rotate.set(next);
  };

  const handlePanEnd = () => {
    animate(rotate, 0, {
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
          <span className="lanyard__strap-label">SUNISHTH BHOGAL · SUNISHTH BHOGAL ·</span>
        </div>
        <div className="lanyard__ring" />

        <motion.div
          className="lanyard__card"
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={
            flipped
              ? `Badge, back: off the clock, ${SCENES[current].label.toLowerCase()}. Flip to front.`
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
        .lanyard .lanyard__card{
          width: 168px; height: 176px; padding: 0;
          background: none; border: 0; box-shadow: none; border-radius: 16px;
          perspective: 900px; cursor: pointer; user-select: none; -webkit-user-select: none;
        }
        .lanyard__card:focus-visible{ outline: 3px solid var(--accent); outline-offset: 4px; }
        .lanyard__flip{ position: relative; width: 100%; height: 100%; transform-style: preserve-3d; }
        .lanyard__face{
          position: absolute; inset: 0; box-sizing: border-box; padding: 18px 16px;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          border-radius: 16px; color: #fff;
          background: linear-gradient(165deg, #20273a, #0f1420);
          box-shadow: 0 18px 34px rgba(15,20,32,.32);
          backface-visibility: hidden; -webkit-backface-visibility: hidden;
        }
        .lanyard__face .lanyard__sig{ width: auto; height: 66px; margin: -2px 0 9px; }
        .lanyard__face .lanyard__name{ font-size: 14.5px; }
        .lanyard__face .lanyard__title{ font-size: 9.5px; color: #A9B4CC; }
        .lanyard__hint{ margin-top: 11px; font-size: 11.5px; font-weight: 600; color: #8FB4FF; }
        .lanyard__face--back{ transform: rotateY(180deg); background: #14285F; }
      `}</style>
    </div>
  );
}
