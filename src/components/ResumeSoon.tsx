import { motion } from "framer-motion";
import { ArrowLeft, Copy, FileClock } from "lucide-react";
import { Magnetic } from "./Magnetic";
import type { PageView } from "./Navbar";

type ResumeSoonProps = {
  onNavigate: (page: PageView) => void;
  onCopyEmail: () => void;
};

const checklist = [
  { label: "Projects & Architecture", status: "Ready" },
  { label: "Experience & Coursework", status: "Updating" },
  { label: "PDF Export & Formatting", status: "In progress" },
];

export function ResumeSoon({ onNavigate, onCopyEmail }: ResumeSoonProps) {
  return (
    <section className="section resume-soon-section">
      <div className="section-head">
        <span className="section-kicker">Resume</span>
      </div>

      <motion.div
        className="resume-soon-card"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="resume-soon-badge">
          <span className="resume-soon-dot" aria-hidden="true" />
          <span>Status · Dropping soon</span>
        </div>

        <h1 className="resume-soon-title">
          Resume is <span>dropping soon.</span>
        </h1>

        <p className="resume-soon-copy">
          I’m currently updating my resume with my latest projects and coursework.
          Check back shortly—or reach out directly if you need it sooner.
        </p>

        <div className="resume-soon-actions">
          <Magnetic strength={0.18}>
            <button
              type="button"
              className="btn-primary"
              onClick={onCopyEmail}
              data-cursor="Copy"
            >
              <Copy size={14} strokeWidth={1.8} />
              <span>Copy email</span>
            </button>
          </Magnetic>

          <Magnetic strength={0.18}>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onNavigate("work")}
              data-cursor="Work"
            >
              <FileClock size={14} strokeWidth={1.8} />
              <span>Browse work</span>
            </button>
          </Magnetic>

          <button
            type="button"
            className="resume-soon-back"
            onClick={() => onNavigate("overview")}
            data-cursor="Home"
          >
            <ArrowLeft size={13} strokeWidth={1.8} />
            <span>Back to overview</span>
          </button>
        </div>

        <div className="resume-soon-list" aria-label="Resume progress">
          {checklist.map((item) => (
            <div key={item.label} className="resume-soon-row">
              <span className="resume-soon-label">{item.label}</span>
              <span className="resume-soon-status">{item.status}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
