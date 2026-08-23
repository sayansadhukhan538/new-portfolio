import { experience } from "../data/portfolioData";
import AppleIcon from "@mui/icons-material/Apple";
import AndroidIcon from "@mui/icons-material/Android";
import SectionHeader from "./SectionHeader";
import "./Experience.css";

function ProjectCard({ project }) {
  return (
    <div className="exp-project">
      <div className="proj-heading">
        <div className="proj-name">⬡ {project.name}</div>
        {project.storeLinks && (
          <div className="store-links">
            <a
              className="store-link store-link--google"
              href={project.storeLinks.googlePlay}
              target="_blank"
              rel="noreferrer"
              aria-label="Open DoorBell on Google Play"
              title="Google Play"
            >
              <AndroidIcon aria-hidden="true" />
            </a>
            {project.storeLinks.appStore && (
              <a
                className="store-link store-link--apple"
                href={project.storeLinks.appStore}
                target="_blank"
                rel="noreferrer"
                aria-label="Open DoorBell on the App Store"
                title="App Store"
              >
                <AppleIcon aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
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
          <div className="exp-company">
            ◈ {job.company} — {job.location}
          </div>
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
      <SectionHeader
        label="02. Work History"
        title="Professional **Experience**"
      />
      <div className="exp-container">
        {experience.map((job) => (
          <JobEntry key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}
