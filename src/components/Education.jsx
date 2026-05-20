import { education } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Education.css';

function EduEntry({ entry, isLast }) {
  return (
    <div className={`exp-job reveal ${isLast ? 'exp-job--last' : ''}`}>
      <div className="exp-meta">
        <div>
          <div className="exp-title">{entry.degree}</div>
          <div className="exp-company">◈ {entry.school}</div>
        </div>
        <div className="exp-period">{entry.period}</div>
      </div>
      {entry.note && (
        <p className="edu-note">
          {entry.note.split('8.60').map((part, i, arr) =>
            i < arr.length - 1
              ? [part, <strong key={i} className="edu-gpa">8.60 / 10</strong>]
              : part
          )}
        </p>
      )}
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="section section--alt">
      <SectionHeader label="05. Academic Background" title="My **Education**" />
      <div className="exp-container">
        {education.map((entry, i) => (
          <EduEntry key={entry.id} entry={entry} isLast={i === education.length - 1} />
        ))}
      </div>
    </section>
  );
}
