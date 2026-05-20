import { skillGroups, aiTools } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Skills.css';

function SkillGroup({ group }) {
  return (
    <div className="skill-group reveal">
      <div className="skill-group-title">◎ {group.title}</div>
      <div className="skill-pills">
        {group.skills.map((s) => (
          <span key={s} className="skill-pill">{s}</span>
        ))}
      </div>
    </div>
  );
}

function AiBanner() {
  return (
    <div className="ai-banner reveal">
      <div className="ai-banner-title">✦ AI Dev Tools</div>
      <div className="ai-tools">
        {aiTools.map((t) => (
          <span key={t} className="ai-tool">{t}</span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader label="04. Technical Stack" title="Skills &amp; **Tools**" />
      <div className="skills-wrapper">
        <div className="skills-grid">
          {skillGroups.map((g) => (
            <SkillGroup key={g.id} group={g} />
          ))}
        </div>
        <AiBanner />
      </div>
    </section>
  );
}
