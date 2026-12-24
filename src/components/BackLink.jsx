// BackLink.jsx
// There's no navbar, so every page except home gets this one link back.
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function BackLink() {
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  if (pathname === "/") return null;

  return (
    <nav className="back-bar" aria-label="Back to main page">
      <a
        href="/"
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          // Came from the main page: go back to the same spot. Opened directly: go home.
          if (key !== "default") navigate(-1);
          else navigate("/");
        }}
      >
        <span aria-hidden="true">←</span> Back
      </a>
      <style>{`
        .back-bar{ position: fixed; top: 20px; left: clamp(16px, 3vw, 40px); z-index: 1001; }
        .back-bar a{
          display: inline-flex; align-items: center; gap: 8px;
          min-height: 44px; padding: 0 18px; box-sizing: border-box;
          border-radius: 999px; border: 1px solid var(--line);
          background: var(--panel); color: var(--text-1);
          font-size: 14.5px; font-weight: 700; text-decoration: none;
          box-shadow: 0 4px 14px rgba(17,24,39,.08);
          transition: border-color .2s ease, color .2s ease;
        }
        .back-bar a:hover{ color: var(--accent); border-color: rgba(37,99,235,.4); }
        .back-bar a:focus-visible{ outline: 3px solid var(--accent); outline-offset: 3px; }
      `}</style>
    </nav>
  );
}
