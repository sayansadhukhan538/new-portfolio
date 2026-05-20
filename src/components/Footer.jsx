import { personal } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>
        © {year} <span className="footer-name">{personal.name.first} {personal.name.last}</span>.
        Designed &amp; Built with precision.
      </p>
      <p className="footer-location">{personal.location}</p>
    </footer>
  );
}
