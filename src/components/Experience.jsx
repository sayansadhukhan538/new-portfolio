import { experience } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Experience.css';

function ProjectCard({ project }) {
  return (
    <div className="exp-project">
      <div className="proj-name">⬡ {project.name}</div>
      <ul>
        {project.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function JobEntry({ job }) {
  return (
    <div className="exp-job reveal">
      <div className="exp-meta">
        <div>
          <div className="exp-title">{job.title}</div>
          <div className="exp-company">◈ {job.company} — {job.location}</div>
        </div>
        <div className="exp-period">{job.period}</div>
      </div>
      <div className="exp-projects">
        {job.projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeader label="02. Work History" title="Professional **Experience**" />
      <div className="exp-container">
        {experience.map((job) => (
          <JobEntry key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}
