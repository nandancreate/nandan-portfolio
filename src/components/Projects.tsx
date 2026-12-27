import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data/content";

type ProjectsProps = {
  onSelectProject: (project: Project) => void;
  title?: string;
  kicker?: string;
};

export function Projects({
  onSelectProject,
  title = "Selected projects",
  kicker = "Work",
}: ProjectsProps) {
  return (
    <section id="projects" className="section section-reveal">
      <div className="section-heading">
        <div>
          <span className="section-kicker">{kicker}</span>
          <h2>{title}</h2>
        </div>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <motion.button
            key={project.id}
            type="button"
            className="list-card"
            onClick={() => onSelectProject(project)}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            data-cursor="View"
          >
            <span className="project-index">{project.index}</span>

            <div className="project-main">
              <div className="project-title-row">
                <h3>{project.title}</h3>
                <span className="project-year">{project.year}</span>
              </div>
              <p>{project.tagline}</p>
              <div className="tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <span className="card-arrow">
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
