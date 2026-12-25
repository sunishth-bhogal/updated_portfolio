// StocksPanel.jsx
// "Stocks I'm watching": TradingView charts in the same card style as the rest of
// The Other Tabs (shares .tabs-tape / .tabs-label / .tabs-count with CreateShowcase).
// Questions, not picks: no ratings or buy/sell calls.
import React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const WATCHING = [
  { ticker: "NVDA", name: "NVIDIA", color: "#4D7C0F", rgb: "77,124,15", darkRgb: "163,214,92", question: "Can it keep growing this fast as its biggest customers design their own chips?" },
  { ticker: "MU", name: "Micron", color: "#2563EB", rgb: "37,99,235", darkRgb: "138,176,255", question: "Has AI changed the memory cycle, or just made this upswing longer?" },
  { ticker: "AMZN", name: "Amazon", color: "#C2570C", rgb: "194,87,12", darkRgb: "245,164,108", question: "Will AWS growth pay back what it's spending on AI?" },
  { ticker: "SOFI", name: "SoFi", color: "#0E7490", rgb: "14,116,144", darkRgb: "103,205,226", question: "Can fees overtake lending as the bigger part of the business?" },
];

const WIDGET_SRC =
  "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";

// Follows the system light/dark setting, including if it changes while the page is open.
const DARK_QUERY = "(prefers-color-scheme: dark)";
function usePrefersDark() {
  const [dark, setDark] = React.useState(() => window.matchMedia(DARK_QUERY).matches);
  React.useEffect(() => {
    const mq = window.matchMedia(DARK_QUERY);
    const onChange = () => setDark(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return dark;
}

function Chart({ stock, load, dark }) {
  const ref = React.useRef(null);

  React.useEffect(() => {
    const host = ref.current;
    if (!load || !host) return undefined;
    const rgb = dark ? stock.darkRgb : stock.rgb;
    host.innerHTML = '<div class="tradingview-widget-container__widget"></div>';
    const script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.async = true;
    script.textContent = JSON.stringify({
      symbol: `NASDAQ:${stock.ticker}`,
      width: "100%",
      height: "100%",
      locale: "en",
      dateRange: "3M",
      colorTheme: dark ? "dark" : "light",
      isTransparent: true,
      autosize: true,
      trendLineColor: `rgb(${rgb})`,
      underLineColor: `rgba(${rgb},0.18)`,
      underLineBottomColor: `rgba(${rgb},0)`,
    });
    host.appendChild(script);
    return () => {
      host.innerHTML = "";
    };
  }, [load, stock, dark]);

  // The widget rewrites its container's height, so a fixed-height wrapper holds the space.
  return (
    <div className="stk-chart">
      <div className="tradingview-widget-container" ref={ref} style={{ height: "100%" }} />
    </div>
  );
}

export default function StocksPanel() {
  const ref = React.useRef(null);
  const near = useInView(ref, { once: true, margin: "300px" }); // load charts only when close
  const reduce = useReducedMotion();
  const dark = usePrefersDark();

  return (
    <motion.div
      ref={ref}
      className="stk"
      role="region"
      aria-labelledby="stk-title"
      initial={{ opacity: 0, y: reduce ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="tabs-tape stk-tape" aria-hidden="true" />
      <div className="stk-head">
        <h3 id="stk-title" className="tabs-label">STOCKS I'M WATCHING</h3>
        <span className="tabs-count">past 3 months</span>
      </div>

      <div className="stk-grid">
        {WATCHING.map((s) => (
          <article key={s.ticker} className="stk-tile" style={{ "--c": s.color }}>
            <div className="stk-tile-head">
              <a
                href={`https://www.tradingview.com/symbols/NASDAQ-${s.ticker}/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.name} chart on TradingView`}
              >
                {s.name} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <Chart stock={s} load={near} dark={dark} />
            <p>{s.question}</p>
          </article>
        ))}
      </div>

      <p className="stk-note">
        Questions I'm following, not investment advice. Charts by{" "}
        <a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">
          TradingView
        </a>
        .
      </p>

      <style>{`
        .stk{
          grid-column: 1 / -1;
          box-sizing: border-box;
          position: relative; min-width: 0;
          margin-top: clamp(4px, 1vw, 12px);
          padding: 22px 20px 18px;
          border-radius: 10px;
          background: var(--panel);
          border: 1px solid var(--line);
          box-shadow: 0 4px 14px rgba(17,24,39,.05);
        }
        .stk .stk-tape{ background: rgba(37,99,235,.3); border-color: rgba(37,99,235,.25); }
        .stk-head{ display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
        .stk-head .tabs-label{ margin: 0; }

        .stk-grid{ display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 18px; }
        .stk-tile{ min-width: 0; padding: 0 20px; border-left: 1px solid var(--line); }
        .stk-tile:first-child{ padding-left: 0; border-left: 0; }
        .stk-tile:last-child{ padding-right: 0; }
        .stk-tile-head a{ font-size: 21px; font-weight: 800; letter-spacing: -.02em; color: var(--c); text-decoration: none; transition: color .2s ease; }
        .stk-tile-head a span{ font-size: 14px; opacity: 0; transition: opacity .2s ease; }
        .stk-tile-head a:hover, .stk-tile-head a:focus-visible{ color: var(--text-1); }
        .stk-tile-head a:hover span, .stk-tile-head a:focus-visible span{ opacity: 1; }
        .stk a:focus-visible{ outline: 3px solid var(--accent); outline-offset: 3px; border-radius: 6px; }
        .stk-chart{ height: 190px; margin: 4px -14px 10px; border-radius: 8px; overflow: hidden; }
        .stk .stk-tile p{ margin: 0; font-size: 14.5px; line-height: 1.5; color: var(--text-2); text-wrap: pretty; }
        .stk .stk-note{ margin: 20px 0 0; font-size: 12.5px; color: var(--text-2); }
        .stk .stk-note a{ color: var(--accent); }

        @media (max-width: 1000px) and (min-width: 561px){
          .stk-grid{ grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 28px; }
          .stk-tile:nth-child(odd){ padding-left: 0; border-left: 0; }
          .stk-tile:nth-child(even){ padding-right: 0; }
        }
        @media (max-width: 560px){
          /* swipeable row */
          .stk-grid{
            grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 84%;
            overflow-x: auto; scroll-snap-type: x mandatory;
            scrollbar-width: none;
          }
          .stk-grid::-webkit-scrollbar{ display: none; }
          .stk-tile{ scroll-snap-align: start; }
        }
        @media (prefers-reduced-motion: reduce){
          .stk-tile-head a, .stk-tile-head a span{ transition: none; }
        }
      `}</style>
    </motion.div>
  );
}
