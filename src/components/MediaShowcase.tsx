import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects, type Project } from "../data/content";
import { Magnetic } from "./Magnetic";

type MediaShowcaseProps = {
  onSelectProject: (project: Project) => void;
};

function ShowcaseVisual({ project }: { project: Project }) {
  const [unfairFilter, setUnfairFilter] = useState<"all" | "verified">("all");

  if (project.mediaKind === "unfair") {
    const rows = [
      { company: "Atlassian", role: "SWE Intern", date: "Aug 18", verified: true },
      { company: "Razorpay", role: "Backend 2027", date: "Aug 24", verified: true },
      { company: "Stripe", role: "New Grad", date: "Sep 02", verified: false },
    ].filter((r) => (unfairFilter === "verified" ? r.verified : true));

    return (
      <div className="mock-surface">
        <div className="mock-toolbar">
          <span className="mock-title">PLACEMENT CALENDAR 2027</span>
          <div className="mock-pills">
            <button
              type="button"
              className={unfairFilter === "all" ? "is-on" : ""}
              onClick={() => setUnfairFilter("all")}
            >
              All
            </button>
            <button
              type="button"
              className={unfairFilter === "verified" ? "is-on" : ""}
              onClick={() => setUnfairFilter("verified")}
            >
              Verified
            </button>
          </div>
        </div>
        <div className="mock-table">
          {rows.map((row) => (
            <div className="mock-row" key={row.company}>
              <span className="mock-cell-strong">{row.company}</span>
              <span className="mock-cell-muted">{row.role}</span>
              <span className="mock-cell-mono">{row.date}</span>
              <span className={`mock-badge ${row.verified ? "is-ok" : ""}`}>
                {row.verified ? "Verified" : "Pending"}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.mediaKind === "voicenotes") {
    const bars = [30, 58, 84, 62, 92, 48, 76, 88, 52, 68, 40, 64];
    return (
      <div className="mock-surface">
        <div className="mock-toolbar">
          <span className="mock-title">LECTURE CAPTURE → NOTES</span>
          <span className="mock-badge is-ok">Structured</span>
        </div>
        <div className="mock-spark">
          {bars.map((val, i) => (
            <motion.span
              key={i}
              className="mock-spark-bar"
              initial={{ height: "16%" }}
              animate={{ height: `${val}%` }}
              transition={{ duration: 0.45, delay: i * 0.03 }}
            />
          ))}
        </div>
        <div className="mock-code">
          <span>## Key Takeaways — Distributed Consensus</span>
          <br />
          <span className="mock-cell-muted">
            • Leader election requires majority quorum (N/2 + 1)
          </span>
        </div>
      </div>
    );
  }

  if (project.mediaKind === "invo") {
    return (
      <div className="mock-surface">
        <div className="mock-toolbar">
          <span className="mock-title">INVO · GST LEDGER</span>
          <span className="mock-badge is-ok">CGST + SGST</span>
        </div>
        <div className="mock-table">
          <div className="mock-row">
            <span className="mock-cell-strong">INV-2026-014</span>
            <span className="mock-cell-muted">Northstar Labs</span>
            <span className="mock-cell-mono">₹1,41,600</span>
            <span className="mock-badge is-ok">Paid</span>
          </div>
          <div className="mock-row">
            <span className="mock-cell-strong">INV-2026-015</span>
            <span className="mock-cell-muted">Vanguard LLP</span>
            <span className="mock-cell-mono">₹84,960</span>
            <span className="mock-badge">Open</span>
          </div>
          <div className="mock-row">
            <span className="mock-cell-strong">INV-2026-016</span>
            <span className="mock-cell-muted">Kaveri Mobility</span>
            <span className="mock-cell-mono">₹59,000</span>
            <span className="mock-badge is-ok">Paid</span>
          </div>
        </div>
      </div>
    );
  }

  const days = [
    { day: "Mon", done: true },
    { day: "Tue", done: true },
    { day: "Wed", done: true },
    { day: "Thu", done: true },
    { day: "Fri", done: true },
    { day: "Sat", done: false },
    { day: "Sun", done: false },
  ];

  return (
    <div className="mock-surface">
      <div className="mock-toolbar">
        <span className="mock-title">STINT · DAILY RITUALS</span>
        <span className="mock-badge is-ok">86% momentum</span>
      </div>
      <div className="mock-table">
        <div className="mock-row">
          <span className="mock-cell-strong">Deep Work · 90m</span>
          <span className="mock-cell-muted">Morning</span>
          <span className="mock-cell-mono">5 / 7</span>
          <span className="mock-badge is-ok">Done</span>
        </div>
        <div className="mock-row">
          <span className="mock-cell-strong">Problem Solving</span>
          <span className="mock-cell-muted">Evening</span>
          <span className="mock-cell-mono">6 / 7</span>
          <span className="mock-badge is-ok">Done</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: "8px", justifyContent: "space-between" }}>
        {days.map((d) => (
          <div
            key={d.day}
            style={{
              flex: 1,
              textAlign: "center",
              padding: "6px 0",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: d.done ? "var(--accent-soft)" : "var(--surface-subtle)",
              fontFamily: "var(--mono)",
              fontSize: "11px",
              color: d.done ? "var(--accent)" : "var(--muted)",
            }}
          >
            {d.day}
          </div>
        ))}
      </div>
    </div>
  );
}

const AUTO_SWITCH_MS = 5500;

export function MediaShowcase({ onSelectProject }: MediaShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"mockup" | "live">("mockup");
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused || viewMode === "live" || projects.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % projects.length);
    }, AUTO_SWITCH_MS);
    return () => window.clearInterval(id);
  }, [paused, viewMode]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const activeProject = projects[activeIdx];

  const prev = () => setActiveIdx((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setActiveIdx((i) => (i + 1) % projects.length);

  return (
    <section className="section section-reveal">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Media Showcase</span>
          <h2>Featured builds</h2>
        </div>

        <div className="showcase-controls">
          <Magnetic strength={0.2}>
            <button
              type="button"
              className="icon-btn"
              onClick={prev}
              aria-label="Previous showcase item"
              data-cursor="Prev"
            >
              <ChevronLeft size={15} />
            </button>
          </Magnetic>
          <span className="showcase-counter">
            {String(activeIdx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <Magnetic strength={0.2}>
            <button
              type="button"
              className="icon-btn"
              onClick={next}
              aria-label="Next showcase item"
              data-cursor="Next"
            >
              <ChevronRight size={15} />
            </button>
          </Magnetic>
        </div>
      </div>

      <div
        ref={stageRef}
        className="showcase-stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <motion.div className="showcase-frame" style={{ y: frameY }}>
          <div className="showcase-chrome">
            <div className="chrome-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeProject.id}
                className="chrome-address"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4, filter: "blur(3px)" }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4, filter: "blur(3px)" }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeProject.mediaLabel}
              </motion.span>
            </AnimatePresence>
            <div className="chrome-right">
              {activeProject.liveUrl && (
                <div className="chrome-mode-toggle" role="group" aria-label="Preview mode">
                  <button
                    type="button"
                    className={viewMode === "mockup" ? "is-on" : ""}
                    onClick={() => setViewMode("mockup")}
                  >
                    UI
                  </button>
                  <button
                    type="button"
                    className={viewMode === "live" ? "is-on" : ""}
                    onClick={() => setViewMode("live")}
                  >
                    Live
                  </button>
                </div>
              )}
              <button
                type="button"
                className="chrome-inspect"
                onClick={() => onSelectProject(activeProject)}
                data-cursor="Inspect"
              >
                <span>Details</span>
                <ArrowUpRight size={12} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeProject.id}-${viewMode}`}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="showcase-body"
            >
              {viewMode === "live" && activeProject.liveUrl ? (
                <div className="showcase-live-wrap">
                  <iframe
                    src={activeProject.liveUrl}
                    title={`${activeProject.title} live preview`}
                    className="showcase-iframe"
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                </div>
              ) : (
                <ShowcaseVisual project={activeProject} />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div
          className="showcase-tabs"
          style={{ gridTemplateColumns: `repeat(${projects.length}, minmax(0, 1fr))` }}
          role="tablist"
          aria-label="Featured projects"
        >
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`showcase-tab ${idx === activeIdx ? "is-active" : ""}`}
              onClick={() => setActiveIdx(idx)}
              data-cursor="Switch"
            >
              {idx === activeIdx && (
                <motion.span
                  layoutId="showcase-tab-active"
                  className="showcase-tab-bg"
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 34 }
                  }
                />
              )}
              <span className="tab-index">{project.index}</span>
              <span className="tab-title">{project.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
