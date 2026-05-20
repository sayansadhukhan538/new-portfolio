import { projects } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Projects.css';

function ProjectCard({ project }) {
  return (
    <div className="project-card reveal">
      <div className="project-num">Project — {project.num}</div>
      <div className="project-name">{project.name}</div>
      <p className="project-desc">{project.desc}</p>
      <div className="project-tags">
        {project.tags.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
        {project.highlight && (
          <span className="tag tag--orange">{project.highlight}</span>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section section--alt">
      <SectionHeader label="03. Personal Work" title="Featured **Projects**" />
      <div className="projects-grid">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
