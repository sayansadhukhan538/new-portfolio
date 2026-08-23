import { personal, stats, typingRoles } from "../data/portfolioData";
import { useTypingEffect } from "../hooks/useTypingEffect";
import "./Hero.css";

/** Animated blinking cursor */
function Cursor() {
  return <span className="cursor" aria-hidden="true" />;
}

/** Stat box inside the hero card */
function StatBox({ num, label }) {
  return (
    <div className="stat-box">
      <span className="stat-num">{num}</span>
      <span className="stat-lbl">{label}</span>
    </div>
  );
}

/** Terminal-style code card */
function CodeCard() {
  return (
    <div className="hero-card">
      <div className="card-header">
        <div className="card-dot cd-r" />
        <div className="card-dot cd-y" />
        <div className="card-dot cd-g" />
        <span className="card-filename">developer-lock.json</span>
      </div>

      <div className="code-block">
        <CodeLine n="01">
          <span className="kw">const</span>{" "}
          <span className="fn">developer</span> {`= {`}
        </CodeLine>
        <CodeLine n="02">
          &nbsp;&nbsp;<span className="prop">name</span>
          {": "}
          <span className="str">"Sayan Sadhukhan"</span>,
        </CodeLine>
        <CodeLine n="03">
          &nbsp;&nbsp;<span className="prop">location</span>
          {": "}
          <span className="str">"Kolkata, IN"</span>,
        </CodeLine>
        <CodeLine n="04">
          &nbsp;&nbsp;<span className="prop">experience</span>
          {": "}
          <span className="val">"^2.04"</span>
          <span className="cm"> // years</span>,
        </CodeLine>
        <CodeLine n="05">
          &nbsp;&nbsp;<span className="prop">focus</span>
          {": ["}
        </CodeLine>
        <CodeLine n="06">
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="str">"React Native"</span>,
        </CodeLine>
        <CodeLine n="07">
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="str">"React.js"</span>,
        </CodeLine>
        <CodeLine n="08">
          &nbsp;&nbsp;&nbsp;&nbsp;
          <span className="str">"Front-end Development"</span>,
        </CodeLine>
        <CodeLine n="09">&nbsp;&nbsp;{"],"} </CodeLine>
        <CodeLine n="10">
          &nbsp;&nbsp;<span className="prop">openToWork</span>
          {": "}
          <span className="val">true</span>,
        </CodeLine>
        <CodeLine n="11">{"};"}</CodeLine>
      </div>

      <div className="hero-stats">
        {stats.map((s) => (
          <StatBox key={s.label} num={s.num} label={s.label} />
        ))}
      </div>
    </div>
  );
}

function CodeLine({ n, children }) {
  return (
    <div>
      <span className="code-ln">{String(n).padStart(2, "0")}</span>
      {children}
    </div>
  );
}

export default function Hero() {
  const role = useTypingEffect(typingRoles);

  return (
    <section id="hero" className="hero">
      <div className="hero-grid-bg" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      {/* LEFT */}
      <div className="hero-left">
        <div className="hero-eyebrow">Available for Opportunities</div>

        <h1 className="hero-name">
          <span className="first">{personal.name.first}</span>
          <span className="last">{personal.name.last}</span>
        </h1>

        <div className="hero-role">
          <em>{role}</em>
          <Cursor />
        </div>

        <div className="hero-desc-wrap">
          <p className="hero-desc">{personal.summary}</p>
        </div>

        <div className="hero-actions">
          <a href="#experience" className="btn-primary">
            View My Work
          </a>
          <a
            href="https://drive.google.com/file/d/1wHq9Hjq2e8PzTlkOEHNd78rHLAnYE2FV/view?usp=drive_link"
            className="btn-outline"
            target="_blank"
            rel="noreferrer"
          >
            DOWNLOAD CV
          </a>
        </div>
      </div>

      {/* RIGHT */}
      <div className="hero-right">
        <CodeCard />
      </div>
    </section>
  );
}
