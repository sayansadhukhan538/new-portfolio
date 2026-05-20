import { personal } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";
import "./Contact.css";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import GitHubIcon from "@mui/icons-material/GitHub";

const contactItems = [
  {
    icon: <EmailIcon />,
    label: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: <PhoneIcon />,
    label: personal.phone,
    href: `tel:${personal.phone.replace(/\s/g, "")}`,
  },
  {
    icon: <LinkedInIcon />,
    label: "LinkedIn Profile",
    href: personal.linkedin,
    target: "_blank",
  },
  {
    icon: <GitHubIcon />,
    label: "GitHub Profile",
    href: personal.github,
    target: "_blank",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="contact-glow" />
      <div className="contact-inner">
        <SectionHeader
          label="06. Let's Connect"
          title="Get In **Touch**"
          center
        />

        <p className="contact-sub">
          I'm currently open to new opportunities — full-time roles, freelance
          projects, and interesting collaborations. Feel free to reach out!
        </p>

        <div className="contact-links">
          {contactItems.map((item, i) => (
            <>
              <a
                key={item.label}
                href={item.href}
                className="contact-item"
                target={item.target}
                rel={item.target ? "noopener noreferrer" : undefined}
              >
                <span className="contact-icon">{item.icon}</span>
                {item.label}
              </a>
              {i < contactItems.length - 1 && (
                <div key={`div-${i}`} className="contact-divider" />
              )}
            </>
          ))}
        </div>
      </div>
    </section>
  );
}
