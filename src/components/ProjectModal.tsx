import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "../data/content";
import { Magnetic } from "./Magnetic";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="modal-head">
              <span className="project-index">
                {project.index} · {project.year}
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={onClose}
                aria-label="Close project details"
                data-cursor="Close"
              >
                <X size={15} />
              </button>
            </div>

            <h3>{project.title}</h3>
            <p className="modal-desc">{project.description}</p>

            <div className="modal-section">
              <small className="block-label">Highlights</small>
              <ul className="modal-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <small className="block-label">Stack</small>
              <div className="tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="modal-actions">
              {project.liveUrl && (
                <Magnetic strength={0.18}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-pill"
                    data-cursor="Live ↗"
                  >
                    <span>Visit Live</span>
                    <ArrowUpRight size={14} />
                  </a>
                </Magnetic>
              )}
              {project.repoUrl && (
                <Magnetic strength={0.18}>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary-pill"
                    data-cursor="Code ↗"
                  >
                    <span>Source</span>
                    <ArrowUpRight size={14} />
                  </a>
                </Magnetic>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
